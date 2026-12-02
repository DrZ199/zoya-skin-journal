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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      article_reviews: {
        Row: {
          article_id: string
          created_at: string
          decision: Database["public"]["Enums"]["review_decision"]
          id: string
          notes: string
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          decision: Database["public"]["Enums"]["review_decision"]
          id?: string
          notes?: string
          reviewer_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          decision?: Database["public"]["Enums"]["review_decision"]
          id?: string
          notes?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_reviews_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          author_credentials: string
          author_name: string
          body_markdown: string
          cover_image: string
          created_at: string
          created_by: string | null
          excerpt: string
          id: string
          published_at: string | null
          read_minutes: number
          reviewed_at: string | null
          reviewed_by: string | null
          slug: string
          source_references: string[]
          status: Database["public"]["Enums"]["article_status"]
          submitted_at: string | null
          title: string
          topic: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          author_credentials?: string
          author_name?: string
          body_markdown?: string
          cover_image?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          id?: string
          published_at?: string | null
          read_minutes?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug: string
          source_references?: string[]
          status?: Database["public"]["Enums"]["article_status"]
          submitted_at?: string | null
          title: string
          topic?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          author_credentials?: string
          author_name?: string
          body_markdown?: string
          cover_image?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          id?: string
          published_at?: string | null
          read_minutes?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug?: string
          source_references?: string[]
          status?: Database["public"]["Enums"]["article_status"]
          submitted_at?: string | null
          title?: string
          topic?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      consultation_requests: {
        Row: {
          consultation_type: string
          contact_email: string
          contact_name: string
          contact_phone: string
          created_at: string
          id: string
          note: string
          preferred_date: string
          preferred_time_window: string
          status: Database["public"]["Enums"]["consultation_status"]
        }
        ComputedFields: never
        Insert: {
          consultation_type: string
          contact_email: string
          contact_name: string
          contact_phone?: string
          created_at?: string
          id?: string
          note?: string
          preferred_date: string
          preferred_time_window: string
          status?: Database["public"]["Enums"]["consultation_status"]
        }
        Update: {
          consultation_type?: string
          contact_email?: string
          contact_name?: string
          contact_phone?: string
          created_at?: string
          id?: string
          note?: string
          preferred_date?: string
          preferred_time_window?: string
          status?: Database["public"]["Enums"]["consultation_status"]
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      review_article: {
        Args: {
          p_article_id: string
          p_decision: Database["public"]["Enums"]["review_decision"]
          p_notes?: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "reviewer"
      article_status:
        | "draft"
        | "in_review"
        | "changes_requested"
        | "approved"
        | "published"
        | "archived"
      consultation_status:
        | "requested"
        | "reviewing"
        | "scheduled"
        | "completed"
        | "cancelled"
      review_decision: "approved" | "changes_requested"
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
      app_role: ["admin", "reviewer"],
      article_status: [
        "draft",
        "in_review",
        "changes_requested",
        "approved",
        "published",
        "archived",
      ],
      consultation_status: [
        "requested",
        "reviewing",
        "scheduled",
        "completed",
        "cancelled",
      ],
      review_decision: ["approved", "changes_requested"],
    },
  },
} as const
