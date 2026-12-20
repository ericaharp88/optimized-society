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
      newsletter_subscribers: {
        Row: {
          consented: boolean
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          consented?: boolean
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          consented?: boolean
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      optimized_peptides: {
        Row: {
          aliases: string[]
          category: string
          created_at: string
          description: string
          id: string
          is_sample: boolean
          name: string
          slug: string
          typical_dose_mcg: number
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_sample?: boolean
          name: string
          slug: string
          typical_dose_mcg?: number
        }
        Update: {
          aliases?: string[]
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_sample?: boolean
          name?: string
          slug?: string
          typical_dose_mcg?: number
        }
        Relationships: []
      }
      optimized_prices: {
        Row: {
          available: boolean
          display_label: string
          form: string
          id: string
          is_sample: boolean
          last_scraped: string | null
          last_status: string
          peptide_id: string
          price_usd: number
          product_url: string
          scrape_selector: string
          size_mg: number
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          display_label?: string
          form?: string
          id?: string
          is_sample?: boolean
          last_scraped?: string | null
          last_status?: string
          peptide_id: string
          price_usd?: number
          product_url?: string
          scrape_selector?: string
          size_mg: number
          updated_at?: string
          vendor_id: string
        }
        Update: {
          available?: boolean
          display_label?: string
          form?: string
          id?: string
          is_sample?: boolean
          last_scraped?: string | null
          last_status?: string
          peptide_id?: string
          price_usd?: number
          product_url?: string
          scrape_selector?: string
          size_mg?: number
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "optimized_prices_peptide_id_fkey"
            columns: ["peptide_id"]
            isOneToOne: false
            referencedRelation: "optimized_peptides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "optimized_prices_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "optimized_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      optimized_promotions: {
        Row: {
          active: boolean
          created_at: string
          description: string
          discount_percent: number
          end_date: string | null
          id: string
          promo_code: string
          start_date: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string
          discount_percent: number
          end_date?: string | null
          id?: string
          promo_code?: string
          start_date?: string | null
          vendor_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string
          discount_percent?: number
          end_date?: string | null
          id?: string
          promo_code?: string
          start_date?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "optimized_promotions_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "optimized_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      optimized_resources: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_sample: boolean
          sort_order: number
          summary: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content?: string
          created_at?: string
          id?: string
          is_sample?: boolean
          sort_order?: number
          summary?: string
          title: string
          url?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_sample?: boolean
          sort_order?: number
          summary?: string
          title?: string
          url?: string
        }
        Relationships: []
      }
      optimized_vendors: {
        Row: {
          affiliate_url: string
          comparison_enabled: boolean
          created_at: string
          description: string
          discount_code: string
          featured: boolean
          id: string
          is_sample: boolean
          logo_url: string
          name: string
          nickname_notes: string
          promo_badge: string
          rating: number
          slug: string
          sort_order: number
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          affiliate_url: string
          comparison_enabled?: boolean
          created_at?: string
          description?: string
          discount_code?: string
          featured?: boolean
          id?: string
          is_sample?: boolean
          logo_url?: string
          name: string
          nickname_notes?: string
          promo_badge?: string
          rating?: number
          slug: string
          sort_order?: number
          tags?: string[]
        }
        Update: {
          affiliate_url?: string
          comparison_enabled?: boolean
          created_at?: string
          description?: string
          discount_code?: string
          featured?: boolean
          id?: string
          is_sample?: boolean
          logo_url?: string
          name?: string
          nickname_notes?: string
          promo_badge?: string
          rating?: number
          slug?: string
          sort_order?: number
          tags?: string[]
        }
        Relationships: []
      }
      peptides: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          is_sample: boolean
          name: string
          slug: string
          typical_dose_mcg: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_sample?: boolean
          name: string
          slug: string
          typical_dose_mcg?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_sample?: boolean
          name?: string
          slug?: string
          typical_dose_mcg?: number
        }
        Relationships: []
      }
      prices: {
        Row: {
          id: string
          is_sample: boolean
          last_scraped: string | null
          last_status: string
          peptide_id: string
          price_usd: number
          product_url: string
          scrape_selector: string
          size_mg: number
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_sample?: boolean
          last_scraped?: string | null
          last_status?: string
          peptide_id: string
          price_usd?: number
          product_url?: string
          scrape_selector?: string
          size_mg: number
          updated_at?: string
          vendor_id: string
        }
        Update: {
          id?: string
          is_sample?: boolean
          last_scraped?: string | null
          last_status?: string
          peptide_id?: string
          price_usd?: number
          product_url?: string
          scrape_selector?: string
          size_mg?: number
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prices_peptide_id_fkey"
            columns: ["peptide_id"]
            isOneToOne: false
            referencedRelation: "peptides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prices_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      resources: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_sample: boolean
          summary: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content?: string
          created_at?: string
          id?: string
          is_sample?: boolean
          summary?: string
          title: string
          url?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_sample?: boolean
          summary?: string
          title?: string
          url?: string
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
      vendors: {
        Row: {
          affiliate_url: string
          created_at: string
          description: string
          featured: boolean
          id: string
          is_sample: boolean
          logo_url: string
          name: string
          rating: number
          slug: string
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          affiliate_url: string
          created_at?: string
          description?: string
          featured?: boolean
          id?: string
          is_sample?: boolean
          logo_url?: string
          name: string
          rating?: number
          slug: string
          tags?: string[]
        }
        Update: {
          affiliate_url?: string
          created_at?: string
          description?: string
          featured?: boolean
          id?: string
          is_sample?: boolean
          logo_url?: string
          name?: string
          rating?: number
          slug?: string
          tags?: string[]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      catalog_comparison: {
        Args: { page_number?: number; search_text?: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      optimized_comparison: {
        Args: { page_number?: number; search_text?: string }
        Returns: Json
      }
      optimized_price_tool: {
        Args: {
          exact_match?: boolean
          form_text?: string
          page_number?: number
          search_text?: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
