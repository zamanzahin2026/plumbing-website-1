import { createClient } from '@supabase/supabase-js';

const env = (import.meta as { env?: Record<string, string | undefined> }).env;

const supabaseUrl =
  env?.VITE_SUPABASE_URL || 'https://jfoodzeiljinlefebvsi.supabase.co';
const supabasePublishableKey =
  env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_v1G7Wuy5ajlzhzVR9GMhHA_jhU2GBXK';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
