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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action_type: string
          admin_id: string
          created_at: string
          description: string
          id: string
          ip_address: unknown
          new_values: Json | null
          old_values: Json | null
          target_details: Json | null
          target_id: string | null
          target_type: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          admin_id: string
          created_at?: string
          description: string
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          target_details?: Json | null
          target_id?: string | null
          target_type: string
          user_agent?: string | null
        }
        Update: {
          action_type?: string
          admin_id?: string
          created_at?: string
          description?: string
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          target_details?: Json | null
          target_id?: string | null
          target_type?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_settings: {
        Row: {
          abn: string | null
          business_address: string | null
          business_email: string
          business_name: string
          business_phone: string
          business_website: string | null
          created_at: string
          id: string
          logo_url: string | null
          registration_number: string | null
          tax_number: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          business_address?: string | null
          business_email?: string
          business_name?: string
          business_phone?: string
          business_website?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          registration_number?: string | null
          tax_number?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          abn?: string | null
          business_address?: string | null
          business_email?: string
          business_name?: string
          business_phone?: string
          business_website?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          registration_number?: string | null
          tax_number?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contacts: {
        Row: {
          contact_role: string | null
          created_at: string
          customer_id: string
          email: string | null
          first_name: string
          id: string
          is_active: boolean
          is_primary_contact: boolean
          last_name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_role?: string | null
          created_at?: string
          customer_id: string
          email?: string | null
          first_name: string
          id?: string
          is_active?: boolean
          is_primary_contact?: boolean
          last_name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          contact_role?: string | null
          created_at?: string
          customer_id?: string
          email?: string | null
          first_name?: string
          id?: string
          is_active?: boolean
          is_primary_contact?: boolean
          last_name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_credits: {
        Row: {
          amount: number
          created_at: string
          created_from_return_id: string | null
          customer_id: string
          description: string | null
          expires_at: string | null
          id: string
          source_order_id: string | null
          status: string
          updated_at: string
          used_in_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_from_return_id?: string | null
          customer_id: string
          description?: string | null
          expires_at?: string | null
          id?: string
          source_order_id?: string | null
          status?: string
          updated_at?: string
          used_in_order_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_from_return_id?: string | null
          customer_id?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          source_order_id?: string | null
          status?: string
          updated_at?: string
          used_in_order_id?: string | null
        }
        Relationships: []
      }
      customer_payment_methods: {
        Row: {
          card_brand: string
          card_exp_month: number
          card_exp_year: number
          card_last_four: string
          created_at: string
          customer_id: string
          id: string
          is_active: boolean
          is_default: boolean
          stripe_customer_id: string
          stripe_payment_method_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_brand: string
          card_exp_month: number
          card_exp_year: number
          card_last_four: string
          created_at?: string
          customer_id: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          stripe_customer_id: string
          stripe_payment_method_id: string
          updated_at?: string
        }
        Update: {
          card_brand?: string
          card_exp_month?: number
          card_exp_year?: number
          card_last_four?: string
          created_at?: string
          customer_id?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          stripe_customer_id?: string
          stripe_payment_method_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_payment_methods_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_pricing_tiers: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          customer_id: string
          id: string
          is_active: boolean
          pricing_tier_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          customer_id: string
          id?: string
          is_active?: boolean
          pricing_tier_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          customer_id?: string
          id?: string
          is_active?: boolean
          pricing_tier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_pricing_tiers_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_pricing_tiers_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "pricing_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_stores: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          custom_message: string | null
          customer_id: string
          display_name: string
          id: string
          is_active: boolean | null
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          custom_message?: string | null
          customer_id: string
          display_name: string
          id?: string
          is_active?: boolean | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          custom_message?: string | null
          customer_id?: string
          display_name?: string
          id?: string
          is_active?: boolean | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_stores_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          account_number: string | null
          auth_user_id: string | null
          billing_preferences: Json | null
          business_details: Json | null
          business_name: string | null
          company_name: string | null
          contact_role: string | null
          created_at: string
          customer_type: Database["public"]["Enums"]["customer_type"]
          email: string | null
          entity_type: Database["public"]["Enums"]["entity_type"] | null
          first_name: string | null
          full_address: string | null
          id: string
          is_active: boolean
          last_name: string | null
          last_portal_login: string | null
          phone: string | null
          pin_created_at: string | null
          pin_enabled: boolean | null
          pin_expires_at: string | null
          pin_failed_attempts: number | null
          pin_locked_until: string | null
          portal_access_enabled: boolean | null
          portal_access_pin: string | null
          sms_notifications_enabled: boolean
          sms_opt_out_date: string | null
          stop_credit: boolean
          store_enabled: boolean | null
          store_settings: Json | null
          store_slug: string | null
          stripe_customer_id: string | null
          suburb_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          auth_user_id?: string | null
          billing_preferences?: Json | null
          business_details?: Json | null
          business_name?: string | null
          company_name?: string | null
          contact_role?: string | null
          created_at?: string
          customer_type: Database["public"]["Enums"]["customer_type"]
          email?: string | null
          entity_type?: Database["public"]["Enums"]["entity_type"] | null
          first_name?: string | null
          full_address?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          last_portal_login?: string | null
          phone?: string | null
          pin_created_at?: string | null
          pin_enabled?: boolean | null
          pin_expires_at?: string | null
          pin_failed_attempts?: number | null
          pin_locked_until?: string | null
          portal_access_enabled?: boolean | null
          portal_access_pin?: string | null
          sms_notifications_enabled?: boolean
          sms_opt_out_date?: string | null
          stop_credit?: boolean
          store_enabled?: boolean | null
          store_settings?: Json | null
          store_slug?: string | null
          stripe_customer_id?: string | null
          suburb_id?: string | null
          updated_at?: string
        }
        Update: {
          account_number?: string | null
          auth_user_id?: string | null
          billing_preferences?: Json | null
          business_details?: Json | null
          business_name?: string | null
          company_name?: string | null
          contact_role?: string | null
          created_at?: string
          customer_type?: Database["public"]["Enums"]["customer_type"]
          email?: string | null
          entity_type?: Database["public"]["Enums"]["entity_type"] | null
          first_name?: string | null
          full_address?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          last_portal_login?: string | null
          phone?: string | null
          pin_created_at?: string | null
          pin_enabled?: boolean | null
          pin_expires_at?: string | null
          pin_failed_attempts?: number | null
          pin_locked_until?: string | null
          portal_access_enabled?: boolean | null
          portal_access_pin?: string | null
          sms_notifications_enabled?: boolean
          sms_opt_out_date?: string | null
          stop_credit?: boolean
          store_enabled?: boolean | null
          store_settings?: Json | null
          store_slug?: string | null
          stripe_customer_id?: string | null
          suburb_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_suburb_id_fkey"
            columns: ["suburb_id"]
            isOneToOne: false
            referencedRelation: "suburbs"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_photos: {
        Row: {
          driver_id: string
          id: string
          order_id: string
          photo_type: string | null
          photo_url: string
          uploaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          driver_id: string
          id?: string
          order_id: string
          photo_type?: string | null
          photo_url: string
          uploaded_at?: string | null
        }
        Update: {
          driver_id?: string
          id?: string
          order_id?: string
          photo_type?: string | null
          photo_url?: string
          uploaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_photos_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_photos_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_routes: {
        Row: {
          actual_distance: number | null
          actual_duration: number | null
          created_at: string
          driver_id: string
          estimated_distance: number | null
          estimated_duration: number | null
          id: string
          order_id: string
          route_data: NonNullable<Json>
          status: string | null
          updated_at: string
          waypoints: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          actual_distance?: number | null
          actual_duration?: number | null
          created_at?: string
          driver_id: string
          estimated_distance?: number | null
          estimated_duration?: number | null
          id?: string
          order_id: string
          route_data: NonNullable<Json>
          status?: string | null
          updated_at?: string
          waypoints: NonNullable<Json>
        }
        Update: {
          actual_distance?: number | null
          actual_duration?: number | null
          created_at?: string
          driver_id?: string
          estimated_distance?: number | null
          estimated_duration?: number | null
          id?: string
          order_id?: string
          route_data?: NonNullable<Json>
          status?: string | null
          updated_at?: string
          waypoints?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "delivery_routes_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_routes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_status_updates: {
        Row: {
          accuracy: number | null
          created_at: string | null
          driver_id: string
          gps_coordinates: Json | null
          heading: number | null
          id: string
          location: Json | null
          new_status: Database["public"]["Enums"]["order_status"]
          notes: string | null
          old_status: Database["public"]["Enums"]["order_status"] | null
          order_id: string
          speed: number | null
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string | null
          driver_id: string
          gps_coordinates?: Json | null
          heading?: number | null
          id?: string
          location?: Json | null
          new_status: Database["public"]["Enums"]["order_status"]
          notes?: string | null
          old_status?: Database["public"]["Enums"]["order_status"] | null
          order_id: string
          speed?: number | null
        }
        Update: {
          accuracy?: number | null
          created_at?: string | null
          driver_id?: string
          gps_coordinates?: Json | null
          heading?: number | null
          id?: string
          location?: Json | null
          new_status?: Database["public"]["Enums"]["order_status"]
          notes?: string | null
          old_status?: Database["public"]["Enums"]["order_status"] | null
          order_id?: string
          speed?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_status_updates_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_status_updates_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_locations: {
        Row: {
          accuracy: number | null
          created_at: string
          driver_id: string
          heading: number | null
          id: string
          latitude: number
          longitude: number
          order_id: string | null
          speed: number | null
          timestamp: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string
          driver_id: string
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          order_id?: string | null
          speed?: number | null
          timestamp?: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string
          driver_id?: string
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          order_id?: string | null
          speed?: number | null
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_locations_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          created_at: string
          email_type: string
          error_message: string | null
          external_id: string | null
          id: string
          recipient_email: string
          sent_at: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_type: string
          error_message?: string | null
          external_id?: string | null
          id?: string
          recipient_email: string
          sent_at?: string
          status?: string
          subject: string
        }
        Update: {
          created_at?: string
          email_type?: string
          error_message?: string | null
          external_id?: string | null
          id?: string
          recipient_email?: string
          sent_at?: string
          status?: string
          subject?: string
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          admin_email: string | null
          connection_status: string
          created_at: string
          email_provider: string
          id: string
          last_tested_at: string | null
          reply_to_email: string | null
          resend_api_key: string | null
          sender_email: string
          sender_name: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          admin_email?: string | null
          connection_status?: string
          created_at?: string
          email_provider?: string
          id?: string
          last_tested_at?: string | null
          reply_to_email?: string | null
          resend_api_key?: string | null
          sender_email?: string
          sender_name?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          admin_email?: string | null
          connection_status?: string
          created_at?: string
          email_provider?: string
          id?: string
          last_tested_at?: string | null
          reply_to_email?: string | null
          resend_api_key?: string | null
          sender_email?: string
          sender_name?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      google_sheets_settings: {
        Row: {
          active_monthly_tab: string | null
          connection_status: string
          created_at: string
          google_access_token: string | null
          google_refresh_token: string | null
          google_token_expires_at: string | null
          id: string
          last_synced_at: string | null
          service_account_email: string | null
          sheet_name: string
          spreadsheet_id: string | null
          sync_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_monthly_tab?: string | null
          connection_status?: string
          created_at?: string
          google_access_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          last_synced_at?: string | null
          service_account_email?: string | null
          sheet_name?: string
          spreadsheet_id?: string | null
          sync_enabled?: boolean
          updated_at?: string
        }
        Update: {
          active_monthly_tab?: string | null
          connection_status?: string
          created_at?: string
          google_access_token?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          last_synced_at?: string | null
          service_account_email?: string | null
          sheet_name?: string
          spreadsheet_id?: string | null
          sync_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          customer_email: string
          due_date: string
          id: string
          invoice_number: string
          order_id: string
          paid_at: string | null
          payment_url: string | null
          status: string | null
          stripe_payment_intent_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          customer_email: string
          due_date: string
          id?: string
          invoice_number: string
          order_id: string
          paid_at?: string | null
          payment_url?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          customer_email?: string
          due_date?: string
          id?: string
          invoice_number?: string
          order_id?: string
          paid_at?: string | null
          payment_url?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      myob_settings: {
        Row: {
          access_token: string | null
          client_id: string | null
          client_secret: string | null
          company_file_id: string | null
          company_file_password: string | null
          company_file_username: string | null
          connection_status: string
          created_at: string
          default_account_number: string
          id: string
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          company_file_id?: string | null
          company_file_password?: string | null
          company_file_username?: string | null
          connection_status?: string
          created_at?: string
          default_account_number?: string
          id?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          company_file_id?: string | null
          company_file_password?: string | null
          company_file_username?: string | null
          connection_status?: string
          created_at?: string
          default_account_number?: string
          id?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string | null
          price_adjustment: number | null
          product_id: string | null
          quantity: number
          total_price: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id?: string | null
          price_adjustment?: number | null
          product_id?: string | null
          quantity: number
          total_price: number
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string | null
          price_adjustment?: number | null
          product_id?: string | null
          quantity?: number
          total_price?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_returns: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          order_id: string
          processed_at: string | null
          processed_by: string | null
          return_date: string
          return_notes: string | null
          return_reason: string | null
          returned_items: NonNullable<Json>
          status: string
          total_items_returned: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          order_id: string
          processed_at?: string | null
          processed_by?: string | null
          return_date?: string
          return_notes?: string | null
          return_reason?: string | null
          returned_items?: NonNullable<Json>
          status?: string
          total_items_returned?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          order_id?: string
          processed_at?: string | null
          processed_by?: string | null
          return_date?: string
          return_notes?: string | null
          return_reason?: string | null
          returned_items?: NonNullable<Json>
          status?: string
          total_items_returned?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_returns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_returns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_returns_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      order_sms_webhooks: {
        Row: {
          assignment_status: string
          company_name: string | null
          contact_person: string | null
          contact_phone: string | null
          created_at: string
          customer_name: string
          delivery_address: string
          delivery_date: string | null
          delivery_notes: string | null
          delivery_time: string | null
          driver_email: string | null
          driver_name: string | null
          driver_phone: string | null
          id: string
          order_id: string
          order_notes: string | null
          order_number: string
          products_formatted: string
          status: Database["public"]["Enums"]["order_status"]
          truck_registration: string | null
          truck_type: string | null
          updated_at: string
          webhook_response: string | null
          webhook_sent: boolean
          webhook_sent_at: string | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_status?: string
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_name: string
          delivery_address: string
          delivery_date?: string | null
          delivery_notes?: string | null
          delivery_time?: string | null
          driver_email?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          order_id: string
          order_notes?: string | null
          order_number: string
          products_formatted: string
          status?: Database["public"]["Enums"]["order_status"]
          truck_registration?: string | null
          truck_type?: string | null
          updated_at?: string
          webhook_response?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
          webhook_url?: string | null
        }
        Update: {
          assignment_status?: string
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_name?: string
          delivery_address?: string
          delivery_date?: string | null
          delivery_notes?: string | null
          delivery_time?: string | null
          driver_email?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          order_id?: string
          order_notes?: string | null
          order_number?: string
          products_formatted?: string
          status?: Database["public"]["Enums"]["order_status"]
          truck_registration?: string | null
          truck_type?: string | null
          updated_at?: string
          webhook_response?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          adjustments: number | null
          admin_id: string | null
          contact_email: string | null
          contact_id: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string | null
          customer_address: string
          customer_id: string | null
          customer_name: string
          customer_phone: string | null
          deleted_at: string | null
          deleted_by: string | null
          delivery_address: string
          delivery_date: string | null
          delivery_fee: number | null
          delivery_method: Database["public"]["Enums"]["delivery_method"] | null
          delivery_notes: string | null
          delivery_suburb_id: string | null
          delivery_time: string | null
          driver_id: string | null
          driver_name: string | null
          end_customer_email: string | null
          end_customer_name: string | null
          end_customer_phone: string | null
          fuel_surcharge: number | null
          id: string
          is_split_order: boolean | null
          master_order_id: string | null
          myob_invoice_number: string | null
          order_notes: string | null
          order_number: string
          payment_date: string | null
          payment_method: string | null
          payment_status: string | null
          payment_type: string | null
          pickup_contact_name: string | null
          pickup_contact_phone: string | null
          pickup_date: string | null
          pickup_instructions: string | null
          pickup_location_address: string | null
          pickup_location_name: string | null
          pickup_time: string | null
          placed_via: string | null
          products: NonNullable<Json>
          products_formatted: string | null
          purchase_order: string | null
          same_as_billing: boolean | null
          special_instructions: string | null
          split_number: number | null
          status: Database["public"]["Enums"]["order_status"]
          storefront_customer_id: string | null
          subtotal: number | null
          total_amount: number
          truck_id: string | null
          truck_registration: string | null
          truck_type: Database["public"]["Enums"]["truck_type"] | null
          truck_type_display: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          adjustments?: number | null
          admin_id?: string | null
          contact_email?: string | null
          contact_id?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          customer_address: string
          customer_id?: string | null
          customer_name: string
          customer_phone?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          delivery_address: string
          delivery_date?: string | null
          delivery_fee?: number | null
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          delivery_notes?: string | null
          delivery_suburb_id?: string | null
          delivery_time?: string | null
          driver_id?: string | null
          driver_name?: string | null
          end_customer_email?: string | null
          end_customer_name?: string | null
          end_customer_phone?: string | null
          fuel_surcharge?: number | null
          id?: string
          is_split_order?: boolean | null
          master_order_id?: string | null
          myob_invoice_number?: string | null
          order_notes?: string | null
          order_number: string
          payment_date?: string | null
          payment_method?: string | null
          payment_status?: string | null
          payment_type?: string | null
          pickup_contact_name?: string | null
          pickup_contact_phone?: string | null
          pickup_date?: string | null
          pickup_instructions?: string | null
          pickup_location_address?: string | null
          pickup_location_name?: string | null
          pickup_time?: string | null
          placed_via?: string | null
          products: NonNullable<Json>
          products_formatted?: string | null
          purchase_order?: string | null
          same_as_billing?: boolean | null
          special_instructions?: string | null
          split_number?: number | null
          status?: Database["public"]["Enums"]["order_status"]
          storefront_customer_id?: string | null
          subtotal?: number | null
          total_amount: number
          truck_id?: string | null
          truck_registration?: string | null
          truck_type?: Database["public"]["Enums"]["truck_type"] | null
          truck_type_display?: string | null
          updated_at?: string | null
        }
        Update: {
          adjustments?: number | null
          admin_id?: string | null
          contact_email?: string | null
          contact_id?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          customer_address?: string
          customer_id?: string | null
          customer_name?: string
          customer_phone?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          delivery_address?: string
          delivery_date?: string | null
          delivery_fee?: number | null
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          delivery_notes?: string | null
          delivery_suburb_id?: string | null
          delivery_time?: string | null
          driver_id?: string | null
          driver_name?: string | null
          end_customer_email?: string | null
          end_customer_name?: string | null
          end_customer_phone?: string | null
          fuel_surcharge?: number | null
          id?: string
          is_split_order?: boolean | null
          master_order_id?: string | null
          myob_invoice_number?: string | null
          order_notes?: string | null
          order_number?: string
          payment_date?: string | null
          payment_method?: string | null
          payment_status?: string | null
          payment_type?: string | null
          pickup_contact_name?: string | null
          pickup_contact_phone?: string | null
          pickup_date?: string | null
          pickup_instructions?: string | null
          pickup_location_address?: string | null
          pickup_location_name?: string | null
          pickup_time?: string | null
          placed_via?: string | null
          products?: NonNullable<Json>
          products_formatted?: string | null
          purchase_order?: string | null
          same_as_billing?: boolean | null
          special_instructions?: string | null
          split_number?: number | null
          status?: Database["public"]["Enums"]["order_status"]
          storefront_customer_id?: string | null
          subtotal?: number | null
          total_amount?: number
          truck_id?: string | null
          truck_registration?: string | null
          truck_type?: Database["public"]["Enums"]["truck_type"] | null
          truck_type_display?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_delivery_suburb_id_fkey"
            columns: ["delivery_suburb_id"]
            isOneToOne: false
            referencedRelation: "suburbs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_master_order_id_fkey"
            columns: ["master_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_storefront_customer_id_fkey"
            columns: ["storefront_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_settings: {
        Row: {
          created_at: string
          currency: string
          default_delivery_fee: number
          delivery_markup_type: string
          delivery_markup_value: number
          fuel_surcharge: number
          gst_enabled: boolean
          gst_label: string
          gst_rate: number
          id: string
          include_gst_in_prices: boolean
          service_charge_rate: number
          stripe_connection_status: string
          stripe_last_tested_at: string | null
          stripe_live_publishable_key: string | null
          stripe_live_secret_key: string | null
          stripe_mode: string
          stripe_test_publishable_key: string | null
          stripe_test_secret_key: string | null
          stripe_webhook_secret: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          default_delivery_fee?: number
          delivery_markup_type?: string
          delivery_markup_value?: number
          fuel_surcharge?: number
          gst_enabled?: boolean
          gst_label?: string
          gst_rate?: number
          id?: string
          include_gst_in_prices?: boolean
          service_charge_rate?: number
          stripe_connection_status?: string
          stripe_last_tested_at?: string | null
          stripe_live_publishable_key?: string | null
          stripe_live_secret_key?: string | null
          stripe_mode?: string
          stripe_test_publishable_key?: string | null
          stripe_test_secret_key?: string | null
          stripe_webhook_secret?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          default_delivery_fee?: number
          delivery_markup_type?: string
          delivery_markup_value?: number
          fuel_surcharge?: number
          gst_enabled?: boolean
          gst_label?: string
          gst_rate?: number
          id?: string
          include_gst_in_prices?: boolean
          service_charge_rate?: number
          stripe_connection_status?: string
          stripe_last_tested_at?: string | null
          stripe_live_publishable_key?: string | null
          stripe_live_secret_key?: string | null
          stripe_mode?: string
          stripe_test_publishable_key?: string | null
          stripe_test_secret_key?: string | null
          stripe_webhook_secret?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      payment_type_repair_backup: {
        Row: {
          batch_tag: string
          created_at: string
          id: string
          new_payment_type: string
          old_payment_type: string | null
          order_id: string
          payment_method: string | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          batch_tag?: string
          created_at?: string
          id?: string
          new_payment_type: string
          old_payment_type?: string | null
          order_id: string
          payment_method?: string | null
          reason: string
        }
        Update: {
          batch_tag?: string
          created_at?: string
          id?: string
          new_payment_type?: string
          old_payment_type?: string | null
          order_id?: string
          payment_method?: string | null
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_type_repair_backup_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_login_attempts: {
        Row: {
          attempt_type: string
          created_at: string | null
          customer_id: string | null
          email: string
          failure_reason: string | null
          id: string
          ip_address: unknown
          success: boolean | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_type: string
          created_at?: string | null
          customer_id?: string | null
          email: string
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          success?: boolean | null
          user_agent?: string | null
        }
        Update: {
          attempt_type?: string
          created_at?: string | null
          customer_id?: string | null
          email?: string
          failure_reason?: string | null
          id?: string
          ip_address?: unknown
          success?: boolean | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_login_attempts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_pin_webhooks: {
        Row: {
          company_name: string | null
          created_at: string
          customer_email: string
          customer_id: string
          customer_name: string
          id: string
          is_regeneration: boolean
          pin_code: string
          pin_expires_at: string | null
          updated_at: string
          webhook_response: string | null
          webhook_sent: boolean
          webhook_sent_at: string | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          created_at?: string
          customer_email: string
          customer_id: string
          customer_name: string
          id?: string
          is_regeneration?: boolean
          pin_code: string
          pin_expires_at?: string | null
          updated_at?: string
          webhook_response?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
          webhook_url?: string | null
        }
        Update: {
          company_name?: string | null
          created_at?: string
          customer_email?: string
          customer_id?: string
          customer_name?: string
          id?: string
          is_regeneration?: boolean
          pin_code?: string
          pin_expires_at?: string | null
          updated_at?: string
          webhook_response?: string | null
          webhook_sent?: boolean
          webhook_sent_at?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      pricing_tiers: {
        Row: {
          created_at: string
          description: string | null
          discount_percentage: number | null
          display_name: string
          id: string
          is_active: boolean
          is_default: boolean
          is_markup: boolean | null
          name: string
          percentage_adjustment: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          discount_percentage?: number | null
          display_name: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          is_markup?: boolean | null
          name: string
          percentage_adjustment?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          discount_percentage?: number | null
          display_name?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          is_markup?: boolean | null
          name?: string
          percentage_adjustment?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      product_attribute_values: {
        Row: {
          attribute_id: string
          created_at: string
          display_value: string
          hex_color: string | null
          id: string
          is_active: boolean
          sort_order: number
          value: string
        }
        ComputedFields: never
        Insert: {
          attribute_id: string
          created_at?: string
          display_value: string
          hex_color?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          value: string
        }
        Update: {
          attribute_id?: string
          created_at?: string
          display_value?: string
          hex_color?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_attribute_values_attribute_id_fkey"
            columns: ["attribute_id"]
            isOneToOne: false
            referencedRelation: "product_attributes"
            referencedColumns: ["id"]
          },
        ]
      }
      product_attributes: {
        Row: {
          attribute_type: Database["public"]["Enums"]["attribute_type"]
          created_at: string
          display_name: string
          id: string
          is_active: boolean
          is_required: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attribute_type?: Database["public"]["Enums"]["attribute_type"]
          created_at?: string
          display_name: string
          id?: string
          is_active?: boolean
          is_required?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          attribute_type?: Database["public"]["Enums"]["attribute_type"]
          created_at?: string
          display_name?: string
          id?: string
          is_active?: boolean
          is_required?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          allows_fractional_quantities: boolean
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          parent_category_id: string | null
        }
        ComputedFields: never
        Insert: {
          allows_fractional_quantities?: boolean
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          parent_category_id?: string | null
        }
        Update: {
          allows_fractional_quantities?: boolean
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          parent_category_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      product_pricing: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          max_quantity: number | null
          min_quantity: number | null
          price: number
          pricing_tier_id: string
          product_id: string | null
          updated_at: string
          valid_from: string | null
          valid_to: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          max_quantity?: number | null
          min_quantity?: number | null
          price: number
          pricing_tier_id: string
          product_id?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          variant_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          max_quantity?: number | null
          min_quantity?: number | null
          price?: number
          pricing_tier_id?: string
          product_id?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_pricing_pricing_tier_id_fkey"
            columns: ["pricing_tier_id"]
            isOneToOne: false
            referencedRelation: "pricing_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_pricing_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_pricing_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_pricing_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["variant_id"]
          },
          {
            foreignKeyName: "product_pricing_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_special_items: {
        Row: {
          category_id: string | null
          created_at: string
          id: string
          product_id: string | null
          special_id: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          id?: string
          product_id?: string | null
          special_id: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          id?: string
          product_id?: string | null
          special_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_special_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_special_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_special_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_special_items_special_id_fkey"
            columns: ["special_id"]
            isOneToOne: false
            referencedRelation: "product_specials"
            referencedColumns: ["id"]
          },
        ]
      }
      product_specials: {
        Row: {
          created_at: string
          created_by: string | null
          current_uses: number | null
          customer_tiers: string[] | null
          description: string | null
          discount_type: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          end_date: string
          id: string
          is_active: boolean
          maximum_uses: number | null
          minimum_quantity: number | null
          name: string
          promotional_code: string | null
          special_type: Database["public"]["Enums"]["special_type"]
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          current_uses?: number | null
          customer_tiers?: string[] | null
          description?: string | null
          discount_type?: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          end_date: string
          id?: string
          is_active?: boolean
          maximum_uses?: number | null
          minimum_quantity?: number | null
          name: string
          promotional_code?: string | null
          special_type?: Database["public"]["Enums"]["special_type"]
          start_date: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          current_uses?: number | null
          customer_tiers?: string[] | null
          description?: string | null
          discount_type?: Database["public"]["Enums"]["discount_type"]
          discount_value?: number
          end_date?: string
          id?: string
          is_active?: boolean
          maximum_uses?: number | null
          minimum_quantity?: number | null
          name?: string
          promotional_code?: string | null
          special_type?: Database["public"]["Enums"]["special_type"]
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_specials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variant_attributes: {
        Row: {
          attribute_id: string
          attribute_value_id: string
          created_at: string
          id: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          attribute_id: string
          attribute_value_id: string
          created_at?: string
          id?: string
          variant_id: string
        }
        Update: {
          attribute_id?: string
          attribute_value_id?: string
          created_at?: string
          id?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variant_attributes_attribute_id_fkey"
            columns: ["attribute_id"]
            isOneToOne: false
            referencedRelation: "product_attributes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variant_attributes_attribute_value_id_fkey"
            columns: ["attribute_value_id"]
            isOneToOne: false
            referencedRelation: "product_attribute_values"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variant_attributes_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["variant_id"]
          },
          {
            foreignKeyName: "product_variant_attributes_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          price_adjustment: number
          product_id: string
          sku: string | null
          stock_quantity: number
          updated_at: string
          variant_name: string | null
          weight_adjustment: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          price_adjustment?: number
          product_id: string
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
          variant_name?: string | null
          weight_adjustment?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          price_adjustment?: number
          product_id?: string
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
          variant_name?: string | null
          weight_adjustment?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          barcode: string | null
          category_id: string | null
          created_at: string
          description: string | null
          dimensions: string | null
          id: string
          images: string[] | null
          is_active: boolean
          name: string
          price: number
          product_type: string
          sku: string | null
          stock_quantity: number
          updated_at: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          dimensions?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          name: string
          price: number
          product_type?: string
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
          weight?: number | null
        }
        Update: {
          barcode?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          dimensions?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          name?: string
          price?: number
          product_type?: string
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
        }
        Relationships: []
      }
      stripe_settings: {
        Row: {
          connection_status: string
          created_at: string
          id: string
          is_live_mode: boolean
          last_tested_at: string | null
          live_publishable_key: string | null
          live_secret_key: string | null
          test_publishable_key: string | null
          test_secret_key: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          connection_status?: string
          created_at?: string
          id?: string
          is_live_mode?: boolean
          last_tested_at?: string | null
          live_publishable_key?: string | null
          live_secret_key?: string | null
          test_publishable_key?: string | null
          test_secret_key?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          connection_status?: string
          created_at?: string
          id?: string
          is_live_mode?: boolean
          last_tested_at?: string | null
          live_publishable_key?: string | null
          live_secret_key?: string | null
          test_publishable_key?: string | null
          test_secret_key?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      suburbs: {
        Row: {
          created_at: string
          delivery_rate: string
          distance_km: number | null
          id: string
          is_active: boolean
          name: string
          postcode: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_rate: string
          distance_km?: number | null
          id?: string
          is_active?: boolean
          name: string
          postcode: string
          state: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivery_rate?: string
          distance_km?: number | null
          id?: string
          is_active?: boolean
          name?: string
          postcode?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      trucks: {
        Row: {
          capacity_tons: number | null
          created_at: string
          fuel_type: string | null
          id: string
          is_active: boolean
          last_maintenance_date: string | null
          next_maintenance_due: string | null
          notes: string | null
          registration_number: string
          status: string
          truck_type: Database["public"]["Enums"]["truck_type"]
          updated_at: string
          year_manufactured: number | null
        }
        ComputedFields: never
        Insert: {
          capacity_tons?: number | null
          created_at?: string
          fuel_type?: string | null
          id?: string
          is_active?: boolean
          last_maintenance_date?: string | null
          next_maintenance_due?: string | null
          notes?: string | null
          registration_number: string
          status?: string
          truck_type: Database["public"]["Enums"]["truck_type"]
          updated_at?: string
          year_manufactured?: number | null
        }
        Update: {
          capacity_tons?: number | null
          created_at?: string
          fuel_type?: string | null
          id?: string
          is_active?: boolean
          last_maintenance_date?: string | null
          next_maintenance_due?: string | null
          notes?: string | null
          registration_number?: string
          status?: string
          truck_type?: Database["public"]["Enums"]["truck_type"]
          updated_at?: string
          year_manufactured?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          customer_id: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          customer_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_category_mapping: {
        Row: {
          created_at: string
          id: string
          local_category_id: string
          woocommerce_category_id: number
          woocommerce_slug: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          local_category_id: string
          woocommerce_category_id: number
          woocommerce_slug?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          local_category_id?: string
          woocommerce_category_id?: number
          woocommerce_slug?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woocommerce_category_mapping_local_category_id_fkey"
            columns: ["local_category_id"]
            isOneToOne: true
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_customer_mapping: {
        Row: {
          created_at: string
          id: string
          last_local_modified: string | null
          last_synced_at: string | null
          last_wc_modified: string | null
          local_customer_id: string
          sync_errors: Json | null
          sync_status: string
          updated_at: string
          woocommerce_customer_id: number
          woocommerce_email: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_customer_id: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_customer_id: number
          woocommerce_email?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_customer_id?: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_customer_id?: number
          woocommerce_email?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woocommerce_customer_mapping_local_customer_id_fkey"
            columns: ["local_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_order_mapping: {
        Row: {
          created_at: string
          id: string
          last_local_modified: string | null
          last_synced_at: string | null
          last_wc_modified: string | null
          local_order_id: string
          sync_errors: Json | null
          sync_status: string
          updated_at: string
          woocommerce_order_id: number
          woocommerce_order_number: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_order_id: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_order_id: number
          woocommerce_order_number?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_order_id?: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_order_id?: number
          woocommerce_order_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woocommerce_order_mapping_local_order_id_fkey"
            columns: ["local_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_product_mapping: {
        Row: {
          created_at: string
          id: string
          last_local_modified: string | null
          last_synced_at: string | null
          last_wc_modified: string | null
          local_product_id: string
          sync_errors: Json | null
          sync_status: string
          updated_at: string
          woocommerce_product_id: number
          woocommerce_sku: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_product_id: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_product_id: number
          woocommerce_sku?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          last_local_modified?: string | null
          last_synced_at?: string | null
          last_wc_modified?: string | null
          local_product_id?: string
          sync_errors?: Json | null
          sync_status?: string
          updated_at?: string
          woocommerce_product_id?: number
          woocommerce_sku?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woocommerce_product_mapping_local_product_id_fkey"
            columns: ["local_product_id"]
            isOneToOne: true
            referencedRelation: "product_pricing_calculated"
            referencedColumns: ["product_id"]
          },
          {
            foreignKeyName: "woocommerce_product_mapping_local_product_id_fkey"
            columns: ["local_product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_sync_logs: {
        Row: {
          categories_processed: number | null
          completed_at: string | null
          customers_created: number | null
          customers_failed: number | null
          customers_processed: number | null
          customers_updated: number | null
          direction: string
          duration_seconds: number | null
          error_details: Json | null
          id: string
          orders_created: number | null
          orders_failed: number | null
          orders_processed: number | null
          orders_updated: number | null
          products_created: number | null
          products_failed: number | null
          products_processed: number | null
          products_updated: number | null
          settings_id: string | null
          started_at: string
          status: string
          sync_type: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          categories_processed?: number | null
          completed_at?: string | null
          customers_created?: number | null
          customers_failed?: number | null
          customers_processed?: number | null
          customers_updated?: number | null
          direction: string
          duration_seconds?: number | null
          error_details?: Json | null
          id?: string
          orders_created?: number | null
          orders_failed?: number | null
          orders_processed?: number | null
          orders_updated?: number | null
          products_created?: number | null
          products_failed?: number | null
          products_processed?: number | null
          products_updated?: number | null
          settings_id?: string | null
          started_at?: string
          status: string
          sync_type: string
          triggered_by?: string | null
        }
        Update: {
          categories_processed?: number | null
          completed_at?: string | null
          customers_created?: number | null
          customers_failed?: number | null
          customers_processed?: number | null
          customers_updated?: number | null
          direction?: string
          duration_seconds?: number | null
          error_details?: Json | null
          id?: string
          orders_created?: number | null
          orders_failed?: number | null
          orders_processed?: number | null
          orders_updated?: number | null
          products_created?: number | null
          products_failed?: number | null
          products_processed?: number | null
          products_updated?: number | null
          settings_id?: string | null
          started_at?: string
          status?: string
          sync_type?: string
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woocommerce_sync_logs_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: false
            referencedRelation: "woocommerce_sync_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      woocommerce_sync_settings: {
        Row: {
          auto_sync_enabled: boolean
          consumer_key: string
          consumer_secret: string
          created_at: string
          created_by: string | null
          customer_sync_mode: string | null
          id: string
          is_active: boolean
          last_sync_at: string | null
          order_date_filter: string | null
          order_date_from: string | null
          order_date_to: string | null
          order_status_mapping: Json | null
          order_sync_direction: string | null
          store_url: string
          sync_categories: boolean
          sync_customers: boolean | null
          sync_direction: string
          sync_frequency: string
          sync_images: boolean
          sync_inventory: boolean
          sync_orders: boolean | null
          sync_pricing: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_sync_enabled?: boolean
          consumer_key: string
          consumer_secret: string
          created_at?: string
          created_by?: string | null
          customer_sync_mode?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          order_date_filter?: string | null
          order_date_from?: string | null
          order_date_to?: string | null
          order_status_mapping?: Json | null
          order_sync_direction?: string | null
          store_url: string
          sync_categories?: boolean
          sync_customers?: boolean | null
          sync_direction?: string
          sync_frequency?: string
          sync_images?: boolean
          sync_inventory?: boolean
          sync_orders?: boolean | null
          sync_pricing?: boolean
          updated_at?: string
        }
        Update: {
          auto_sync_enabled?: boolean
          consumer_key?: string
          consumer_secret?: string
          created_at?: string
          created_by?: string | null
          customer_sync_mode?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          order_date_filter?: string | null
          order_date_from?: string | null
          order_date_to?: string | null
          order_status_mapping?: Json | null
          order_sync_direction?: string | null
          store_url?: string
          sync_categories?: boolean
          sync_customers?: boolean | null
          sync_direction?: string
          sync_frequency?: string
          sync_images?: boolean
          sync_inventory?: boolean
          sync_orders?: boolean | null
          sync_pricing?: boolean
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      product_pricing_calculated: {
        Row: {
          account_price: number | null
          base_price: number | null
          name: string | null
          price_adjustment: number | null
          product_id: string | null
          trade_price: number | null
          variant_base_price: number | null
          variant_id: string | null
          variant_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      apply_credit_to_order: {
        Args: {
          amount_used_param: number
          credit_id_param: string
          order_id_param: string
        }
        Returns: undefined
      }
      bulk_update_suburb_status: {
        Args: { new_status: boolean; suburb_ids: string[] }
        Returns: number
      }
      calculate_special_price: {
        Args: {
          base_price: number
          customer_tier_param?: string
          product_id_param: string
        }
        Returns: number
      }
      can_manage_user: {
        Args: { _actor_id: string; _target_id: string }
        Returns: boolean
      }
      check_stock_availability: {
        Args: { order_items: Json }
        Returns: {
          available_stock: number
          is_sufficient: boolean
          product_id: string
          product_name: string
          requested_quantity: number
        }[]
      }
      create_credit_from_return: {
        Args: {
          amount_param: number
          customer_id_param: string
          description_param?: string
          return_id_param: string
          source_order_id_param: string
        }
        Returns: string
      }
      create_driver: {
        Args: { driver_id: string; driver_license: string; driver_name: string }
        Returns: undefined
      }
      create_single_order: { Args: { p_order_data: Json }; Returns: string }
      create_split_order: {
        Args: { p_master_order_data: Json; p_split_orders: Json[] }
        Returns: string[]
      }
      create_stock_split_order: {
        Args: { p_order_id: string }
        Returns: string[]
      }
      deduct_inventory: { Args: { order_id_param: string }; Returns: undefined }
      determine_order_status: {
        Args: { order_items: Json }
        Returns: Database["public"]["Enums"]["order_status"]
      }
      enable_customer_portal_access: {
        Args: { p_customer_id: string; p_email: string; p_password: string }
        Returns: Json
      }
      format_products_text: { Args: { products_json: Json }; Returns: string }
      generate_short_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_store_slug: { Args: { business_name: string }; Returns: string }
      get_active_specials_for_product: {
        Args: { customer_tier_param?: string; product_id_param: string }
        Returns: {
          discount_type: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          end_date: string
          special_id: string
          special_name: string
        }[]
      }
      get_active_specials_for_products: {
        Args: { customer_tier_param?: string; product_ids_param: string[] }
        Returns: {
          discount_type: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          end_date: string
          product_id: string
          special_id: string
          special_name: string
        }[]
      }
      get_back_order_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          current_stock: number
          orders_count: number
          product_id: string
          product_name: string
          total_back_ordered: number
        }[]
      }
      get_customer_id_for_user: { Args: { _user_id: string }; Returns: string }
      get_low_stock_products: {
        Args: { threshold?: number }
        Returns: {
          category_name: string
          current_stock: number
          product_id: string
          product_name: string
        }[]
      }
      get_product_orders_by_customer: {
        Args: {
          p_customer_type?: string
          p_end: string
          p_product_ids: string[]
          p_start: string
        }
        Returns: {
          business_name: string
          customer_id: string
          customer_name: string
          customer_phone: string
          customer_type: string
          entity_type: string
          line_total: number
          order_date: string
          order_id: string
          order_number: string
          product_id: string
          product_name: string
          quantity: number
        }[]
      }
      get_product_price: {
        Args: {
          customer_type_param?: string
          product_id_param: string
          variant_id_param?: string
        }
        Returns: number
      }
      get_product_sales_by_customer: {
        Args: {
          p_customer_type?: string
          p_end: string
          p_product_ids: string[]
          p_start: string
        }
        Returns: {
          business_name: string
          customer_id: string
          customer_name: string
          customer_type: string
          entity_type: string
          first_order: string
          last_order: string
          order_count: number
          product_id: string
          product_name: string
          total_amount: number
          total_quantity: number
        }[]
      }
      get_public_pricing_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_stripe_settings: { Args: Record<PropertyKey, never>; Returns: Json }
      get_truck_display_info: {
        Args: { truck_type_param: Database["public"]["Enums"]["truck_type"] }
        Returns: string
      }
      hard_delete_order: { Args: { p_order_id: string }; Returns: undefined }
      hard_delete_split_order_group: {
        Args: { p_order_id: string }
        Returns: Json
      }
      has_mixed_stock_availability: {
        Args: { order_id_param: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_current_user_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_driver: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      log_admin_activity: {
        Args: {
          p_action_type: string
          p_description?: string
          p_new_values?: Json
          p_old_values?: Json
          p_target_details?: Json
          p_target_id?: string
          p_target_type: string
        }
        Returns: string
      }
      process_return: { Args: { return_id_param: string }; Returns: undefined }
      restore_inventory: {
        Args: { order_id_param: string }
        Returns: undefined
      }
      restore_order: { Args: { p_order_id: string }; Returns: undefined }
      restore_split_order_group: { Args: { p_order_id: string }; Returns: Json }
      search_orders: {
        Args: {
          p_from?: string
          p_include_deleted?: boolean
          p_limit?: number
          p_offset?: number
          p_status?: string
          p_term?: string
          p_to?: string
        }
        Returns: {
          account_number: string
          business_name: string
          contact_name: string
          created_at: string
          customer_id: string
          customer_name: string
          deleted_at: string
          delivery_address: string
          delivery_date: string
          id: string
          myob_invoice_number: string
          order_number: string
          payment_status: string
          payment_type: string
          products_summary: string
          purchase_order: string
          status: string
          total_amount: number
          total_count: number
        }[]
      }
      set_primary_contact: {
        Args: { p_contact_id: string; p_customer_id: string }
        Returns: undefined
      }
      soft_delete_order: {
        Args: { p_order_id: string; p_reason?: string }
        Returns: undefined
      }
      soft_delete_split_order_group: {
        Args: { p_order_id: string; p_reason?: string }
        Returns: Json
      }
      test_stripe_connection: {
        Args: { api_key: string; is_live?: boolean }
        Returns: Json
      }
      update_order_status: {
        Args: {
          location?: Json
          new_status: Database["public"]["Enums"]["order_status"]
          notes?: string
          order_id: string
        }
        Returns: undefined
      }
      update_payment_status: {
        Args: {
          p_new_status: string
          p_order_id: string
          p_payment_date?: string
        }
        Returns: undefined
      }
    }
    Enums: {
      attribute_type: "select" | "color" | "size" | "text" | "number"
      customer_type: "trade" | "account" | "residential"
      delivery_method: "delivery" | "pickup" | "pickup_delivery"
      discount_type: "percentage" | "fixed_amount"
      entity_type: "individual" | "business"
      order_status:
        | "requested"
        | "preparing"
        | "loading"
        | "en_route"
        | "delivered"
        | "cancelled"
        | "back_order"
        | "pickup_scheduled"
        | "pickup_in_progress"
        | "pickup_complete"
        | "ready_for_pickup"
      special_type:
        | "monthly"
        | "limited_time"
        | "flash_sale"
        | "seasonal"
        | "customer_tier"
      truck_type: "small" | "medium" | "large" | "crane"
      user_role:
        | "admin"
        | "driver"
        | "customer"
        | "account_customer"
        | "super_admin"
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
      attribute_type: ["select", "color", "size", "text", "number"],
      customer_type: ["trade", "account", "residential"],
      delivery_method: ["delivery", "pickup", "pickup_delivery"],
      discount_type: ["percentage", "fixed_amount"],
      entity_type: ["individual", "business"],
      order_status: [
        "requested",
        "preparing",
        "loading",
        "en_route",
        "delivered",
        "cancelled",
        "back_order",
        "pickup_scheduled",
        "pickup_in_progress",
        "pickup_complete",
        "ready_for_pickup",
      ],
      special_type: [
        "monthly",
        "limited_time",
        "flash_sale",
        "seasonal",
        "customer_tier",
      ],
      truck_type: ["small", "medium", "large", "crane"],
      user_role: [
        "admin",
        "driver",
        "customer",
        "account_customer",
        "super_admin",
      ],
    },
  },
} as const
