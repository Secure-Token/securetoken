export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      api_keys: {
        Row: {
          created_at: string
          id: string
          key_hash: string
          last_used_at: string | null
          name: string
          org_id: string
          prefix: string
          revoked_at: string | null
          rpm_limit: number | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          key_hash: string
          last_used_at?: string | null
          name: string
          org_id: string
          prefix: string
          revoked_at?: string | null
          rpm_limit?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          key_hash?: string
          last_used_at?: string | null
          name?: string
          org_id?: string
          prefix?: string
          revoked_at?: string | null
          rpm_limit?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          actor_user_id: string | null
          api_key_id: string | null
          created_at: string
          detail: Json
          event_type: string
          hash: string | null
          id: number
          org_id: string | null
          prev_hash: string | null
          request_id: string | null
        }
        Insert: {
          actor_user_id?: string | null
          api_key_id?: string | null
          created_at?: string
          detail?: Json
          event_type: string
          hash?: string | null
          id?: number
          org_id?: string | null
          prev_hash?: string | null
          request_id?: string | null
        }
        Update: {
          actor_user_id?: string | null
          api_key_id?: string | null
          created_at?: string
          detail?: Json
          event_type?: string
          hash?: string | null
          id?: number
          org_id?: string | null
          prev_hash?: string | null
          request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_usage: {
        Row: {
          day: string
          org_id: string
          requests: number
          tokens: number
          user_id: string
        }
        Insert: {
          day: string
          org_id: string
          requests?: number
          tokens?: number
          user_id: string
        }
        Update: {
          day?: string
          org_id?: string
          requests?: number
          tokens?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_usage_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      model_servers: {
        Row: {
          api_key_secret_name: string | null
          base_url: string
          created_at: string
          enabled: boolean
          id: string
          kind: string
          name: string
          org_id: string
          priority: number
        }
        Insert: {
          api_key_secret_name?: string | null
          base_url: string
          created_at?: string
          enabled?: boolean
          id?: string
          kind?: string
          name: string
          org_id: string
          priority?: number
        }
        Update: {
          api_key_secret_name?: string | null
          base_url?: string
          created_at?: string
          enabled?: boolean
          id?: string
          kind?: string
          name?: string
          org_id?: string
          priority?: number
        }
        Relationships: [
          {
            foreignKeyName: "model_servers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      models: {
        Row: {
          alias: string
          context_window: number
          created_at: string
          enabled: boolean
          id: string
          org_id: string
          server_id: string
          tags: string[]
          upstream_model: string
        }
        Insert: {
          alias: string
          context_window?: number
          created_at?: string
          enabled?: boolean
          id?: string
          org_id: string
          server_id: string
          tags?: string[]
          upstream_model: string
        }
        Update: {
          alias?: string
          context_window?: number
          created_at?: string
          enabled?: boolean
          id?: string
          org_id?: string
          server_id?: string
          tags?: string[]
          upstream_model?: string
        }
        Relationships: [
          {
            foreignKeyName: "models_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "models_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "model_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      org_members: {
        Row: {
          created_at: string
          org_id: string
          role: Database["public"]["Enums"]["org_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          org_id: string
          role?: Database["public"]["Enums"]["org_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          org_id?: string
          role?: Database["public"]["Enums"]["org_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          daily_token_budget: number
          id: string
          name: string
          rpm_limit: number
          user_daily_token_budget: number
          user_rpm_limit: number
        }
        Insert: {
          created_at?: string
          daily_token_budget?: number
          id?: string
          name: string
          rpm_limit?: number
          user_daily_token_budget?: number
          user_rpm_limit?: number
        }
        Update: {
          created_at?: string
          daily_token_budget?: number
          id?: string
          name?: string
          rpm_limit?: number
          user_daily_token_budget?: number
          user_rpm_limit?: number
        }
        Relationships: []
      }
      rate_counters: {
        Row: {
          count: number
          scope: string
          window_start: string
        }
        Insert: {
          count?: number
          scope: string
          window_start: string
        }
        Update: {
          count?: number
          scope?: string
          window_start?: string
        }
        Relationships: []
      }
      requests: {
        Row: {
          api_key_id: string | null
          completed_at: string | null
          created_at: string
          endpoint: string
          error: string | null
          http_status: number | null
          id: string
          input_tokens: number
          latency_ms: number | null
          model_alias: string | null
          org_id: string
          output_tokens: number
          requested_model: string | null
          server_id: string | null
          session_id: string
          status: string
          stream: boolean
          total_tokens: number
          upstream_model: string | null
          usage_estimated: boolean
          user_id: string
        }
        Insert: {
          api_key_id?: string | null
          completed_at?: string | null
          created_at?: string
          endpoint: string
          error?: string | null
          http_status?: number | null
          id?: string
          input_tokens?: number
          latency_ms?: number | null
          model_alias?: string | null
          org_id: string
          output_tokens?: number
          requested_model?: string | null
          server_id?: string | null
          session_id: string
          status?: string
          stream?: boolean
          total_tokens?: number
          upstream_model?: string | null
          usage_estimated?: boolean
          user_id: string
        }
        Update: {
          api_key_id?: string | null
          completed_at?: string | null
          created_at?: string
          endpoint?: string
          error?: string | null
          http_status?: number | null
          id?: string
          input_tokens?: number
          latency_ms?: number | null
          model_alias?: string | null
          org_id?: string
          output_tokens?: number
          requested_model?: string | null
          server_id?: string | null
          session_id?: string
          status?: string
          stream?: boolean
          total_tokens?: number
          upstream_model?: string | null
          usage_estimated?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "requests_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requests_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "model_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          balance: number
          org_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          org_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          org_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      ensure_workspace: { Args: never; Returns: string }
      finalize_request: {
        Args: {
          _error: string
          _est: boolean
          _http: number
          _id: string
          _in: number
          _latency: number
          _out: number
          _status: string
        }
        Returns: undefined
      }
      hit_rate: { Args: { _limit: number; _scope: string }; Returns: number }
      is_org_admin: { Args: { _org: string; _uid: string }; Returns: boolean }
      is_org_member: { Args: { _org: string; _uid: string }; Returns: boolean }
      verify_audit_chain: {
        Args: never
        Returns: {
          checked: number
          first_broken_id: number
        }[]
      }
    }
    Enums: {
      org_role: "owner" | "admin" | "member"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      org_role: ["owner", "admin", "member"],
    },
  },
} as const
