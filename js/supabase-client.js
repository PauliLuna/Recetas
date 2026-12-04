// La publishable key puede vivir en el frontend. Las políticas RLS protegen los datos.
window.recipeDb = window.supabase.createClient(
  "https://lmmqlwbdanpseecahzqk.supabase.co",
  "sb_publishable_RfjmRqLhOGjQSlQswbJEpw_njNWCmlI"
);
