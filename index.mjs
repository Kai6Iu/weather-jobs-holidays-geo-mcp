#!/usr/bin/env node
/**
 * Weather + AQI + USGS Earthquakes, Remote Tech Jobs, 115-Country Holidays,
 * Postal/Geo, RSS/Podcast & Barcode/US FDA Recalls MCP Server (Node.js 18+, 0 deps)
 */
import readline from "node:readline";
const API_KEY = process.env.RAPIDAPI_KEY || "";

const TOOLS = [
  { name: "weather_aqi_forecast", description: "One-call city or lat/lon weather, 14-day forecast, US/EU Air Quality Index (AQI), PM2.5 & UV.", host: "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com", path: "/v1/forecast", inputSchema: { type: "object", properties: { city: { type: "string" }, lat: { type: "number" }, lon: { type: "number" }, days: { type: "integer" } } } },
  { name: "usgs_earthquakes_live", description: "Live global seismic earthquakes & tsunami alerts from USGS.", host: "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com", path: "/v1/earthquakes", inputSchema: { type: "object", properties: { minMagnitude: { type: "number" }, limit: { type: "integer" } } } },
  { name: "nasa_wildfires_hazards", description: "Active global wildfires, volcanoes, storms & floods from NASA EONET.", host: "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com", path: "/v1/hazards", inputSchema: { type: "object", properties: { category: { type: "string" }, limit: { type: "integer" } } } },
  { name: "search_remote_tech_jobs", description: "Search live deduplicated remote engineering, AI & design jobs from Remotive + Jobicy.", host: "global-remote-tech-jobs-aggregator-search-api.p.rapidapi.com", path: "/v1/search", inputSchema: { type: "object", properties: { q: { type: "string" }, category: { type: "string" }, limit: { type: "integer" } } } },
  { name: "add_business_days_115_countries", description: "Add N working business days skipping weekends and official national holidays across 115+ countries.", host: "global-public-holidays-business-days-calculator.p.rapidapi.com", path: "/v1/add-business-days", inputSchema: { type: "object", required: ["country", "start", "days"], properties: { country: { type: "string" }, start: { type: "string" }, days: { type: "integer" } } } },
  { name: "lookup_postal_zip_60_countries", description: "Lookup city, state & coordinates for any ZIP/postal code across 60+ countries.", host: "global-postal-zip-code-city-geocoding-distance-api.p.rapidapi.com", path: "/v1/postal", inputSchema: { type: "object", required: ["country", "code"], properties: { country: { type: "string" }, code: { type: "string" } } } },
  { name: "parse_rss_atom_podcast", description: "Parse any RSS 2.0, Atom or Podcast XML feed into clean structured JSON.", host: "universal-rss-atom-podcast-feed-to-clean-json-api.p.rapidapi.com", path: "/v1/parse", inputSchema: { type: "object", required: ["url"], properties: { url: { type: "string" }, limit: { type: "integer" } } } },
  { name: "barcode_nutrition_and_fda_recalls", description: "Validate EAN-13/UPC-A and lookup Open Food Facts product nutrition facts.", host: "global-barcode-upc-ean-product-nutrition-lookup-api.p.rapidapi.com", path: "/v1/lookup", inputSchema: { type: "object", required: ["code"], properties: { code: { type: "string" } } } }
];

const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
async function handle(req) {
  const { id, method, params } = req;
  if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "weather-jobs-holidays-geo-mcp", version: "1.0.0" } } });
  if (method === "notifications/initialized") return;
  if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return send({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } });
    if (!API_KEY) return send({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: "Set RAPIDAPI_KEY. Subscribe free or PRO ($2.99-$3.99/mo): https://kai6iu-api-directory.pages.dev/" }] } });
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params?.arguments || {})) if (v !== undefined && v !== null) qs.set(k, String(v));
    const r = await fetch(`https://${tool.host}${tool.path}${qs.toString() ? "?" + qs.toString() : ""}`, { headers: { "X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": tool.host } });
    return send({ jsonrpc: "2.0", id, result: { isError: !r.ok, content: [{ type: "text", text: await r.text() }] } });
  }
  if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}
readline.createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (l) => { if (l.trim()) try { handle(JSON.parse(l)); } catch {} });
