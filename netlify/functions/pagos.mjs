// Función Netlify para conservar la consulta de pagos existente.
// No modifica Google Sheets ni los proyectos de Apps Script.
const PAGOS_URL = "https://script.google.com/macros/s/AKfycbx3dT085YKKmPnakN1KX49UVbmsg6X0_X3cK0jYDpKOlxKRchrNMfAoupTo2TWLHM7J/exec";
const MESES = new Set([
  "ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO",
  "JULIO","AGOSTO","SEPTIEMBRE","OCTUBRE","NOVIEMBRE","DICIEMBRE"
]);

export default async (request) => {
  const url = new URL(request.url);
  const mes = (url.searchParams.get("mes") || "").trim().toUpperCase();
  const anio = (url.searchParams.get("anio") || "").trim();
  const cot = (url.searchParams.get("cot") || "").trim();

  const json = (statusCode, body) => new Response(JSON.stringify(body), {
    status: statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });

  if (request.method !== "GET") {
    return json(405, { ok: false, error: "Método no permitido." });
  }
  if (!MESES.has(mes)) return json(400, { ok: false, error: "Mes no válido." });
  if (!/^\d{4}$/.test(anio) || Number(anio) < 2020 || Number(anio) > 2100) {
    return json(400, { ok: false, error: "Año no válido." });
  }
  if (!cot) return json(400, { ok: false, error: "Escribe un número de COT." });

  const callback = "estructuralLocalPagos";
  const qs = new URLSearchParams({ accion: "buscar", mes, anio, cot, callback });
  try {
    const response = await fetch(`${PAGOS_URL}?${qs.toString()}`, {
      headers: {
        "user-agent": "Mozilla/5.0 ESTRUCTURAL-V25",
        "accept": "application/javascript, application/json, */*"
      },
      signal: AbortSignal.timeout(35000)
    });
    if (!response.ok) throw new Error(`Apps Script respondió HTTP ${response.status}.`);
    const raw = (await response.text()).replace(/^\\uFEFF/, "").trim();
    if (!raw) throw new Error("Google Apps Script respondió vacío.");
    let payload = raw;
    const prefix = callback + "(";
    if (raw.startsWith(prefix) && raw.endsWith(")")) {
      payload = raw.slice(prefix.length, -1).trim();
    } else if (raw.startsWith(prefix) && raw.endsWith(");")) {
      payload = raw.slice(prefix.length, -2).trim();
    }
    let data;
    try { data = JSON.parse(payload); }
    catch { throw new Error("Respuesta inesperada de Google Apps Script."); }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Google Apps Script devolvió un formato no válido.");
    }
    return json(200, data);
  } catch (error) {
    return json(502, {
      ok: false,
      error: `No se pudo consultar Google Apps Script: ${error.message || "error de conexión"}`
    });
  }
};
