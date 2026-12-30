import { createClient } from "@/lib/supabase/server";

export type Row = { name: string; total: number };

export type Analytics = {
  visitors: number;
  views: number;
  clicks: Record<string, number>;
  daily: { day: string; total: number }[];
  sources: Row[];
  devices: Row[];
  countries: Row[];
  projects: Row[];
};

export async function getAnalytics(days: number): Promise<Analytics | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("porto_analytics", {
    p_days: days,
  });
  if (error) console.error("analytics:", error.message);
  return data as Analytics | null;
}
