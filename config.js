const SUPABASE_URL = "https://bkmmdiotiweavxezamvv.supabase.co";
const SUPABASE_KEY = "sb_publishable_DgmiZhSq0NFRA1XPfQrV9g_n0rNE6F1";

function showDiag(message) {
  const target = document.getElementById("menuGrid") || document.body;
  const box = document.createElement("div");
  box.style.cssText = "background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;padding:12px 14px;border-radius:10px;font-weight:600;margin:12px 0;grid-column:1/-1;";
  box.textContent = message;
  target.prepend(box);
}

window.addEventListener("error", (e) => {
  showDiag(`JS error: ${e.message}`);
});

if (!window.supabase || !window.supabase.createClient) {
  showDiag("Supabase CDN script failed to load.");
}

const db = window.supabase.createClient(SUPABASE_URL.trim().replace(/\/+$/, ""), SUPABASE_KEY.trim());

function money(amount) {
  return `$${Number(amount || 0).toFixed(2)}`;
}

function dishArt(label) {
  const safe = String(label || "DISH").slice(0, 12).toUpperCase().replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://w3.org" viewBox="0 0 400 240">
      <rect width="400" height="240" fill="#dfd7ca"/>
      <circle cx="200" cy="120" r="68" fill="#ffffff"/>
      <text x="200" y="126" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#1f1d1a">${safe}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function subscribeAll(onChange) {
  return db
    .channel("tabletop-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "settings" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "menu_items" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "alerts" }, onChange)
    .subscribe();
}
