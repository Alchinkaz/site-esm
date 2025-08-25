import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://owoyxbvitiwtvomksvvo.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93b3l4YnZpdGl3dHZvbWtzdnZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMjE2MjYsImV4cCI6MjA3MTU5NzYyNn0.e0v50pnlHHpa7ByA2yOAJTqh6qrknP3s-dha_euaRMM"
 
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
