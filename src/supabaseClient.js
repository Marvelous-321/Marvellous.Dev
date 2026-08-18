import { createClient } from "@supabase/supabase-js";

const supabaseUrl =  "https://nyxdzbqvikmvllgbmwuz.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55eGR6YnF2aWttdmxsZ2Jtd3V6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5Mjk1NjQsImV4cCI6MjEwMjUwNTU2NH0.GKemwOvLKIi_CvkPeCrpbRiLCrkkmLnrfkriga_Pck4";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
