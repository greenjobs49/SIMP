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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      ads: {
        Row: {
          active: boolean
          id: string
          image: string | null
          legacy_id: string | null
          link: string | null
          placement: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          id?: string
          image?: string | null
          legacy_id?: string | null
          link?: string | null
          placement?: string | null
          title?: string | null
        }
        Update: {
          active?: boolean
          id?: string
          image?: string | null
          legacy_id?: string | null
          link?: string | null
          placement?: string | null
          title?: string | null
        }
        Relationships: []
      }
      content: {
        Row: {
          categories: NonNullable<Json>
          created_at: string
          elementor_data: string | null
          excerpt: string | null
          featured_image: string | null
          html: string | null
          id: string
          legacy_id: string | null
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          title: string
          type: string
          updated_at: string
          wp_id: number | null
        }
        ComputedFields: never
        Insert: {
          categories?: NonNullable<Json>
          created_at?: string
          elementor_data?: string | null
          excerpt?: string | null
          featured_image?: string | null
          html?: string | null
          id?: string
          legacy_id?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          title: string
          type?: string
          updated_at?: string
          wp_id?: number | null
        }
        Update: {
          categories?: NonNullable<Json>
          created_at?: string
          elementor_data?: string | null
          excerpt?: string | null
          featured_image?: string | null
          html?: string | null
          id?: string
          legacy_id?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          title?: string
          type?: string
          updated_at?: string
          wp_id?: number | null
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          created_at: string
          email: string
          handled: boolean
          id: string
          legacy_id: string | null
          message: string
          name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          handled?: boolean
          id?: string
          legacy_id?: string | null
          message: string
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          handled?: boolean
          id?: string
          legacy_id?: string | null
          message?: string
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      legacy_users: {
        Row: {
          auth_user_id: string | null
          claimed_at: string | null
          created_at: string
          email: string
          id: string
          legacy_id: string | null
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          claimed_at?: string | null
          created_at?: string
          email: string
          id?: string
          legacy_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          auth_user_id?: string | null
          claimed_at?: string | null
          created_at?: string
          email?: string
          id?: string
          legacy_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number | null
          created_at: string
          id: string
          item: string | null
          legacy_id: string | null
          order_id: string | null
          payment_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          id?: string
          item?: string | null
          legacy_id?: string | null
          order_id?: string | null
          payment_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          id?: string
          item?: string | null
          legacy_id?: string | null
          order_id?: string | null
          payment_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      redirects: {
        Row: {
          code: number
          from_path: string
          id: string
          legacy_id: string | null
          to_path: string
        }
        ComputedFields: never
        Insert: {
          code?: number
          from_path: string
          id?: string
          legacy_id?: string | null
          to_path: string
        }
        Update: {
          code?: number
          from_path?: string
          id?: string
          legacy_id?: string | null
          to_path?: string
        }
        Relationships: []
      }
      settings: {
        Row: {
          key: string
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          key: string
          value?: Json | null
        }
        Update: {
          key?: string
          value?: Json | null
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          consent_at: string
          email: string
          id: string
          legacy_id: string | null
        }
        ComputedFields: never
        Insert: {
          consent_at?: string
          email: string
          id?: string
          legacy_id?: string | null
        }
        Update: {
          consent_at?: string
          email?: string
          id?: string
          legacy_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      post_categories: {
        Args: Record<PropertyKey, never>
        Returns: {
          count: number
          name: string
          slug: string
        }[]
      }
    }
    Enums: {
      app_role: "superadmin" | "editor"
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
      app_role: ["superadmin", "editor"],
    },
  },
} as const
