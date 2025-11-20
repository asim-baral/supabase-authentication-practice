import { createBrowserClient } from "@supabase/ssr";

// Browser client for client components - handles cookies properly
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Default export for convenience
const supabase = createClient();
export default supabase;