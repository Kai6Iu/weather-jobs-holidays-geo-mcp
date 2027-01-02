# Weather + AQI + USGS Earthquakes, Remote Tech Jobs, 115-Country Holidays & Geo MCP Server

Zero-dependency Node.js 18+ **MCP Server** giving Claude Desktop, Cursor, Windsurf, Antigravity & n8n instant access to **8 everyday live-data developer tools** hosted on Cloudflare Global Edge & **RapidAPI Hub** (Free tier + `$2.99–$3.99/mo` PRO):

| Tool | Live Data Source | RapidAPI Hub |
| :--- | :--- | :--- |
| `weather_aqi_forecast` / `usgs_earthquakes_live` / `nasa_wildfires_hazards` | Open-Meteo + USGS + NASA EONET | [Subscribe ($2.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-weather-forecast-air-quality-aqi-uv-index) |
| `search_remote_tech_jobs` | Remotive + Jobicy live deduplicated remote jobs | [Subscribe ($3.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-remote-tech-jobs-aggregator-search-api) |
| `add_business_days_115_countries` | Nager.Date 115+ countries public holidays & SLA math | [Subscribe ($2.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-public-holidays-business-days-calculator) |
| `lookup_postal_zip_60_countries` | Zippopotam 60+ countries + Geocoding + WGS84 distance | [Subscribe ($2.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-postal-zip-code-city-geocoding-distance-api) |
| `parse_rss_atom_podcast` | Universal RSS 2.0 / Atom / Podcast XML to JSON | [Subscribe ($2.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/universal-rss-atom-podcast-feed-to-clean-json-api) |
| `barcode_nutrition_and_fda_recalls` | Open Food Facts + US FDA Drug/Food Safety Recalls | [Subscribe ($3.99/mo)](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-barcode-upc-ean-product-nutrition-lookup-api) |

- **20-API Interactive Directory**: https://kai6iu-api-directory.pages.dev/
- **10 Free Online Interactive Tools**: https://kai6iu-dev-tools.pages.dev/

## Claude Desktop / Cursor / Antigravity Config

```json
{
  "mcpServers": {
    "weather-jobs-holidays-geo": {
      "command": "node",
      "args": ["/path/to/weather-jobs-holidays-geo-mcp/index.mjs"],
      "env": { "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY" }
    }
  }
}
```

## License

MIT License.

## Free Trial & Unlimited Production Access (`X-RapidAPI-Key`)

- **Free Demo**: Includes **6 free live tool calls per IP per UTC day for this server** with zero signup required.
- **Unlimited Production PRO ($2.99–$3.99/mo)**: Subscribe on [RapidAPI Hub](https://rapidapi.com/JackyLiu-boRo32sc0/api/global-weather-forecast-air-quality-aqi-uv-index) and pass your key via `X-RapidAPI-Key` (or `Authorization: Bearer <KEY>`) so every production call routes directly through RapidAPI metered billing.
- **Server Card**: `https://kai6iu-mcp-weather-geo.pages.dev/.well-known/mcp/server-card.json` · [All 20 APIs & 8 MCP Servers](https://kai6iu.github.io/)

```json
{
  "mcpServers": {
    "kai6iu-mcp-weather-geo": {
      "url": "https://kai6iu-mcp-weather-geo.pages.dev/mcp",
      "headers": {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## Verified on Glama & MCP Inspector

[![weather-jobs-holidays-geo-mcp MCP connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/weather-jobs-holidays-geo-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Kai6Iu/weather-jobs-holidays-geo-mcp)

Try this server directly on [Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/weather-jobs-holidays-geo-mcp) to:
- browse all available tools and check the live quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)
- **Glama Server Listing**: [View on Glama](https://glama.ai/mcp/servers/Kai6Iu/weather-jobs-holidays-geo-mcp)
