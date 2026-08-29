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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          created_at: string
          id: string
          job_id: string
          message: string | null
          quoted_price: number | null
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          worker_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          message?: string | null
          quoted_price?: number | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          worker_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          message?: string | null
          quoted_price?: number | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      completion_proofs: {
        Row: {
          created_at: string
          id: string
          job_id: string
          notes: string | null
          photos: string[]
          worker_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          notes?: string | null
          photos?: string[]
          worker_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          notes?: string | null
          photos?: string[]
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "completion_proofs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          asap: boolean
          assigned_worker_id: string | null
          budget: number | null
          completed_at: string | null
          created_at: string
          description: string
          employer_id: string
          id: string
          latitude: number | null
          location_text: string | null
          longitude: number | null
          open_price: boolean
          payment_type: string
          photos: string[]
          preferred_at: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["job_status"]
          title: string
          trade: Database["public"]["Enums"]["trade_kind"]
          updated_at: string
        }
        Insert: {
          asap?: boolean
          assigned_worker_id?: string | null
          budget?: number | null
          completed_at?: string | null
          created_at?: string
          description: string
          employer_id: string
          id?: string
          latitude?: number | null
          location_text?: string | null
          longitude?: number | null
          open_price?: boolean
          payment_type?: string
          photos?: string[]
          preferred_at?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          title: string
          trade: Database["public"]["Enums"]["trade_kind"]
          updated_at?: string
        }
        Update: {
          asap?: boolean
          assigned_worker_id?: string | null
          budget?: number | null
          completed_at?: string | null
          created_at?: string
          description?: string
          employer_id?: string
          id?: string
          latitude?: number | null
          location_text?: string | null
          longitude?: number | null
          open_price?: boolean
          payment_type?: string
          photos?: string[]
          preferred_at?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          title?: string
          trade?: Database["public"]["Enums"]["trade_kind"]
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          link: string | null
          read: boolean
          title: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          job_id: string
          method: string
          paid_at: string | null
          payee_id: string
          payer_id: string
          status: Database["public"]["Enums"]["payment_status"]
          txn_ref: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          job_id: string
          method?: string
          paid_at?: string | null
          payee_id: string
          payer_id: string
          status?: Database["public"]["Enums"]["payment_status"]
          txn_ref?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          job_id?: string
          method?: string
          paid_at?: string | null
          payee_id?: string
          payer_id?: string
          status?: Database["public"]["Enums"]["payment_status"]
          txn_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active_role: Database["public"]["Enums"]["app_role"]
          address: string | null
          address_label: string | null
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          house_no: string | null
          id: string
          landmark: string | null
          latitude: number | null
          longitude: number | null
          onboarding_complete: boolean
          phone: string | null
          updated_at: string
        }
        Insert: {
          active_role?: Database["public"]["Enums"]["app_role"]
          address?: string | null
          address_label?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          house_no?: string | null
          id: string
          landmark?: string | null
          latitude?: number | null
          longitude?: number | null
          onboarding_complete?: boolean
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active_role?: Database["public"]["Enums"]["app_role"]
          address?: string | null
          address_label?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          house_no?: string | null
          id?: string
          landmark?: string | null
          latitude?: number | null
          longitude?: number | null
          onboarding_complete?: boolean
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          direction: Database["public"]["Enums"]["review_direction"]
          from_user: string
          id: string
          job_id: string
          rating: number
          tags: string[]
          to_user: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          direction: Database["public"]["Enums"]["review_direction"]
          from_user: string
          id?: string
          job_id: string
          rating: number
          tags?: string[]
          to_user: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          direction?: Database["public"]["Enums"]["review_direction"]
          from_user?: string
          id?: string
          job_id?: string
          rating?: number
          tags?: string[]
          to_user?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      worker_profiles: {
        Row: {
          active: boolean
          avg_rating: number
          bio: string | null
          created_at: string
          experience_band: string | null
          radius_km: number
          total_jobs: number
          trades: Database["public"]["Enums"]["trade_kind"][]
          updated_at: string
          upi_id: string | null
          user_id: string
          verified: boolean
          working_days: string[] | null
          working_hours_end: string | null
          working_hours_start: string | null
        }
        Insert: {
          active?: boolean
          avg_rating?: number
          bio?: string | null
          created_at?: string
          experience_band?: string | null
          radius_km?: number
          total_jobs?: number
          trades?: Database["public"]["Enums"]["trade_kind"][]
          updated_at?: string
          upi_id?: string | null
          user_id: string
          verified?: boolean
          working_days?: string[] | null
          working_hours_end?: string | null
          working_hours_start?: string | null
        }
        Update: {
          active?: boolean
          avg_rating?: number
          bio?: string | null
          created_at?: string
          experience_band?: string | null
          radius_km?: number
          total_jobs?: number
          trades?: Database["public"]["Enums"]["trade_kind"][]
          updated_at?: string
          upi_id?: string | null
          user_id?: string
          verified?: boolean
          working_days?: string[] | null
          working_hours_end?: string | null
          working_hours_start?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_application: { Args: { _app_id: string }; Returns: undefined }
      apply_to_job: {
        Args: { _job_id: string; _message?: string; _quoted_price?: number }
        Returns: string
      }
      get_job_contact: {
        Args: { _job_id: string }
        Returns: {
          address: string
          email: string
          full_name: string
          house_no: string
          id: string
          landmark: string
          phone: string
        }[]
      }
      get_public_profiles: {
        Args: { _ids: string[] }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reject_application: { Args: { _app_id: string }; Returns: undefined }
    }
    Enums: {
      app_role: "employer" | "worker" | "admin"
      application_status: "pending" | "accepted" | "rejected" | "withdrawn"
      job_status:
        | "open"
        | "assigned"
        | "in_progress"
        | "awaiting_verification"
        | "completed"
        | "cancelled"
        | "disputed"
      payment_status: "pending" | "succeeded" | "failed"
      review_direction: "employer_to_worker" | "worker_to_employer"
      trade_kind:
        | "electrician"
        | "plumber"
        | "carpenter"
        | "painter"
        | "mason"
        | "welder"
        | "other"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["employer", "worker", "admin"],
      application_status: ["pending", "accepted", "rejected", "withdrawn"],
      job_status: [
        "open",
        "assigned",
        "in_progress",
        "awaiting_verification",
        "completed",
        "cancelled",
        "disputed",
      ],
      payment_status: ["pending", "succeeded", "failed"],
      review_direction: ["employer_to_worker", "worker_to_employer"],
      trade_kind: [
        "electrician",
        "plumber",
        "carpenter",
        "painter",
        "mason",
        "welder",
        "other",
      ],
    },
  },
} as const
