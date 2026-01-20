
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rtuxjdmhzdshybwlslna.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_XzX-Q8hChsEtsrD4qHOitg_D_pEyaEv';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
