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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      advances: {
        Row: {
          advance_date: string
          amount: number
          created_at: string
          created_by: string
          employee_user_id: string
          id: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advance_date: string
          amount: number
          created_at?: string
          created_by: string
          employee_user_id: string
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          advance_date?: string
          amount?: number
          created_at?: string
          created_by?: string
          employee_user_id?: string
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      employee_salaries: {
        Row: {
          created_at: string
          created_by: string
          effective_from: string
          effective_to: string | null
          employee_user_id: string
          id: string
          monthly_salary: number
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          effective_from: string
          effective_to?: string | null
          employee_user_id: string
          id?: string
          monthly_salary: number
          notes?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          effective_from?: string
          effective_to?: string | null
          employee_user_id?: string
          id?: string
          monthly_salary?: number
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      expense_payment_records: {
        Row: {
          bank_reference: string | null
          created_at: string
          created_by: string
          expense_id: string
          id: string
          initiated_at: string
          notes: string | null
          paid_at: string | null
          payee_user_id: string | null
          recipient_upi_id: string
          status: Database["public"]["Enums"]["expense_payment_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_reference?: string | null
          created_at?: string
          created_by: string
          expense_id: string
          id?: string
          initiated_at?: string
          notes?: string | null
          paid_at?: string | null
          payee_user_id?: string | null
          recipient_upi_id: string
          status?: Database["public"]["Enums"]["expense_payment_status"]
          updated_at?: string
        }
        Update: {
          bank_reference?: string | null
          created_at?: string
          created_by?: string
          expense_id?: string
          id?: string
          initiated_at?: string
          notes?: string | null
          paid_at?: string | null
          payee_user_id?: string | null
          recipient_upi_id?: string
          status?: Database["public"]["Enums"]["expense_payment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_payment_records_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_payment_records_payee_user_id_fkey"
            columns: ["payee_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          category: Database["public"]["Enums"]["expense_category"]
          created_at: string
          created_by: string
          description: string
          expense_date: string
          id: string
          payment_type: string
          receipt_url: string | null
          status: Database["public"]["Enums"]["expense_status"]
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          category: Database["public"]["Enums"]["expense_category"]
          created_at?: string
          created_by: string
          description: string
          expense_date: string
          id?: string
          payment_type?: string
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["expense_status"]
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          category?: Database["public"]["Enums"]["expense_category"]
          created_at?: string
          created_by?: string
          description?: string
          expense_date?: string
          id?: string
          payment_type?: string
          receipt_url?: string | null
          status?: Database["public"]["Enums"]["expense_status"]
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          task_id: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          task_id?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          task_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          base_salary: number
          bonuses: number | null
          created_at: string
          created_by: string
          deductions: number | null
          employee_user_id: string
          id: string
          net_pay: number | null
          notes: string | null
          pay_period_end: string
          pay_period_start: string
          payment_date: string | null
          status: Database["public"]["Enums"]["payroll_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          base_salary: number
          bonuses?: number | null
          created_at?: string
          created_by: string
          deductions?: number | null
          employee_user_id: string
          id?: string
          net_pay?: never
          notes?: string | null
          pay_period_end: string
          pay_period_start: string
          payment_date?: string | null
          status?: Database["public"]["Enums"]["payroll_status"]
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          base_salary?: number
          bonuses?: number | null
          created_at?: string
          created_by?: string
          deductions?: number | null
          employee_user_id?: string
          id?: string
          net_pay?: never
          notes?: string | null
          pay_period_end?: string
          pay_period_start?: string
          payment_date?: string | null
          status?: Database["public"]["Enums"]["payroll_status"]
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      task_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          task_id: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id?: string
          task_id: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          id?: string
          task_id?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_history: {
        Row: {
          action_type: string
          changed_at: string
          changed_by: string
          created_at: string
          field_name: string | null
          id: string
          new_value: string | null
          old_value: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          changed_at?: string
          changed_by: string
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          task_id: string
        }
        Update: {
          action_type?: string
          changed_at?: string
          changed_by?: string
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "task_history_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          amount: number | null
          assigned_to: string | null
          call_date: string
          call_description: string
          commission_percentage: number
          created_at: string
          created_by: string
          customer_address: string | null
          customer_name: string
          id: string
          remarks: string | null
          sales_person: string | null
          scs_id: string
          scs_remarks: string | null
          status: Database["public"]["Enums"]["task_status"]
          updated_at: string
          vendor_call_id: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          assigned_to?: string | null
          call_date: string
          call_description: string
          commission_percentage?: number
          created_at?: string
          created_by: string
          customer_address?: string | null
          customer_name: string
          id?: string
          remarks?: string | null
          sales_person?: string | null
          scs_id?: string
          scs_remarks?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          updated_at?: string
          vendor_call_id: string
          vendor_id?: string | null
        }
        Update: {
          amount?: number | null
          assigned_to?: string | null
          call_date?: string
          call_description?: string
          commission_percentage?: number
          created_at?: string
          created_by?: string
          customer_address?: string | null
          customer_name?: string
          id?: string
          remarks?: string | null
          sales_person?: string | null
          scs_id?: string
          scs_remarks?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          updated_at?: string
          vendor_call_id?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "tasks_sales_person_fkey"
            columns: ["sales_person"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "tasks_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      user_payment_details: {
        Row: {
          created_at: string
          updated_at: string
          upi_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          updated_at?: string
          upi_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          updated_at?: string
          upi_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_payment_details_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicle_income: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          description: string | null
          id: string
          income_date: string
          source: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          income_date?: string
          source?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          income_date?: string
          source?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_income_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_service_expenses: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          description: string | null
          garage_name: string | null
          id: string
          invoice_number: string | null
          odometer_reading: number | null
          service_date: string
          service_type: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          created_by: string
          description?: string | null
          garage_name?: string | null
          id?: string
          invoice_number?: string | null
          odometer_reading?: number | null
          service_date?: string
          service_type?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          description?: string | null
          garage_name?: string | null
          id?: string
          invoice_number?: string | null
          odometer_reading?: number | null
          service_date?: string
          service_type?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_service_expenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          created_at: string
          created_by: string
          fitness_expiry: string | null
          id: string
          insurance_expiry: string | null
          maintenance_cost: number | null
          make_model: string | null
          next_service_due: string | null
          notes: string | null
          owner_name: string | null
          permit_expiry: string | null
          puc_expiry: string | null
          registration_number: string
          road_tax_expiry: string | null
          updated_at: string
          vehicle_type: Database["public"]["Enums"]["vehicle_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          fitness_expiry?: string | null
          id?: string
          insurance_expiry?: string | null
          maintenance_cost?: number | null
          make_model?: string | null
          next_service_due?: string | null
          notes?: string | null
          owner_name?: string | null
          permit_expiry?: string | null
          puc_expiry?: string | null
          registration_number: string
          road_tax_expiry?: string | null
          updated_at?: string
          vehicle_type?: Database["public"]["Enums"]["vehicle_type"]
        }
        Update: {
          created_at?: string
          created_by?: string
          fitness_expiry?: string | null
          id?: string
          insurance_expiry?: string | null
          maintenance_cost?: number | null
          make_model?: string | null
          next_service_due?: string | null
          notes?: string | null
          owner_name?: string | null
          permit_expiry?: string | null
          puc_expiry?: string | null
          registration_number?: string
          road_tax_expiry?: string | null
          updated_at?: string
          vehicle_type?: Database["public"]["Enums"]["vehicle_type"]
        }
        Relationships: []
      }
      vendors: {
        Row: {
          call_report_template_link: string | null
          contact_info: string | null
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          call_report_template_link?: string | null
          contact_info?: string | null
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          call_report_template_link?: string | null
          contact_info?: string | null
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_scs_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_user_roles: {
        Args: { _user_id: string }
        Returns: {
          role: Database["public"]["Enums"]["app_role"]
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "Admin" | "Member" | "Coordinator"
      expense_category: "travel" | "petrol" | "office_expense" | "other"
      expense_payment_status: "initiated" | "paid" | "failed" | "cancelled"
      expense_status: "pending" | "approved" | "rejected" | "paid"
      payroll_status: "draft" | "approved" | "paid"
      task_status:
        | "unassigned"
        | "assigned"
        | "on_hold"
        | "closed"
        | "settled"
        | "repeat"
      vehicle_type: "two_wheeler" | "four_wheeler"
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
      app_role: ["Admin", "Member", "Coordinator"],
      expense_category: ["travel", "petrol", "office_expense", "other"],
      expense_payment_status: ["initiated", "paid", "failed", "cancelled"],
      expense_status: ["pending", "approved", "rejected", "paid"],
      payroll_status: ["draft", "approved", "paid"],
      task_status: [
        "unassigned",
        "assigned",
        "on_hold",
        "closed",
        "settled",
        "repeat",
      ],
      vehicle_type: ["two_wheeler", "four_wheeler"],
    },
  },
} as const
