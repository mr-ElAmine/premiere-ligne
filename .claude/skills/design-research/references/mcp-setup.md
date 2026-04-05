# Optional MCP Setup For Design Research

Use these MCP servers when you want reference discovery plus visual capture.

MCP is primarily for the visual and image-discovery track.
Repository and code intake should run from the structured catalogs plus repository URLs, with on-demand `git clone` when needed.

## Playwright MCP

Already suitable for:

- opening live references
- taking screenshots
- comparing layouts at different viewport sizes

## Brave Search MCP

Useful for:

- web discovery
- image discovery
- quick source expansion beyond your local vendor index

Recommended `.mcp.json` entry:

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@brave/brave-search-mcp-server"],
      "env": {
        "BRAVE_API_KEY": "${BRAVE_API_KEY}"
      }
    }
  }
}
```

Notes:

- Requires a Brave Search API key
- Keep Playwright for screenshot capture even if Brave Search is enabled
- If the API key is not configured, skip Brave Search and continue with local sources plus browser capture
- Do not add a GitHub MCP just for repo reading; use repo URLs and regular git tooling
