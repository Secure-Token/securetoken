import { describe, expect, it } from "vitest";
import { AnthropicStreamWriter, SSEParser, anthropicToOpenAI, extractUsage, inferTaskTags, redactSecrets } from "./translate";

describe("gateway translate", () => {
  it("parses split SSE frames", () => {
    const p = new SSEParser();
    expect(p.push('data: {"a":1}\n')).toEqual([]);
    expect(p.push('\ndata: {"b"')).toEqual(['{"a":1}']);
    expect(p.push(':2}\n\ndata: [DONE]\n\n')).toEqual(['{"b":2}', "[DONE]"]);
  });
  it("extracts usage from openai and ollama", () => {
    expect(extractUsage({ usage: { prompt_tokens: 5, completion_tokens: 7 } })).toEqual({ input: 5, output: 7 });
    expect(extractUsage({ prompt_eval_count: 3, eval_count: 4 })).toEqual({ input: 3, output: 4 });
    expect(extractUsage({ choices: [] })).toBeNull();
  });
  it("redacts secrets", () => {
    const r = redactSecrets([{ role: "user", content: "key AKIAABCDEFGHIJKLMNOP and password=hunter2222" }]);
    expect(r.findings).toContain("aws_access_key");
    expect(String(r.messages[0]!.content)).not.toContain("AKIA");
  });
  it("translates anthropic request", () => {
    const o = anthropicToOpenAI({ model: "auto", system: "be nice", max_tokens: 10, messages: [{ role: "user", content: [{ type: "text", text: "hi" }] }] });
    expect(o.messages).toEqual([{ role: "system", content: "be nice" }, { role: "user", content: "hi" }]);
  });
  it("emits anthropic stream events", () => {
    const w = new AnthropicStreamWriter("m", "msg_1");
    const s = w.chunk({ choices: [{ delta: { content: "hey" } }] }, 3) + w.finish({ input: 3, output: 1 });
    expect(s).toContain("message_start");
    expect(s).toContain("text_delta");
    expect(s).toContain("message_stop");
  });
  it("infers code tag", () => {
    expect(inferTaskTags([{ role: "user", content: "fix this bug in my typescript" }])).toContain("code");
  });
});
