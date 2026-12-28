# Plinda MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-plindacom-plinda-mcp-265d771a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-plindacom-plinda-mcp-265d771a)

Check if ChatGPT, Claude, Perplexity, or Gemini recommend your brand, compare visibility against competitors, and see which sources AI cites. Plinda is a remote MCP server, so there is nothing to install or host. A free Plinda account is enough to start.

## Links

- Remote MCP endpoint (Streamable HTTP): https://app.plinda.com/mcp
- Claude endpoint, for Claude custom connectors and the Claude Connectors Directory: https://app.plinda.com/mcp/claude
- ChatGPT endpoint: https://app.plinda.com/mcp/chatgpt
- Overview: https://plinda.com/en/mcp/
- Docs: https://app.plinda.com/docs/mcp
- Official MCP Registry: `com.plinda/plinda`
- Glama: https://glama.ai/mcp/connectors/com.plinda/plinda
- Privacy: https://plinda.com/privacy
- Terms: https://plinda.com/terms

## What it does

- Checks whether AI assistants recommend a business, and who they name instead (`check_ai_visibility`).
- Reports how often each AI assistant names a tracked brand, against competitors and the previous period (`get_ai_visibility_report`).
- Lists the sites AI engines cite in a category's answers (`list_sites_ai_cites`).
- Finds wrong or negative claims AI assistants make about a brand (`find_wrong_ai_claims`).
- Checks whether AI crawlers may read a website according to its robots.txt, and whether it has an llms.txt (`check_ai_crawlers`).
- Suggests questions to track and topics to write about (`suggest_prompts`, `list_content_opportunities`).
- Says what to do next, in order, and why (`get_next_steps`).

One-off checks use ChatGPT, Gemini, Perplexity and AI Overviews. Brand reports cover ChatGPT, Claude, Gemini, Perplexity, Copilot, Grok, Meta AI and Google's AI answers. Plinda is available in English and Spanish.

## Authentication

There are two ways to sign in:

- **OAuth 2.0**: authorization code with PKCE (S256) and dynamic client registration. Clients that support OAuth open the browser, where you sign in to Plinda and choose which brands the agent can reach.
- **Personal token**: create one at https://app.plinda.com/agentes and send it as the header `Authorization: Bearer <your-personal-token>`. Do not commit a real token to a repository.

Listing tools and running `check_ai_crawlers` work without signing in. Other tools need sign-in.

## Setup

### Claude

1. Add a custom connector with the URL `https://app.plinda.com/mcp/claude`. The URL `https://app.plinda.com/mcp` also works.
2. Select **Connect** and sign in to Plinda.

Guide: https://app.plinda.com/docs/mcp/connect/claude

### ChatGPT

1. Add a custom MCP server or plugin with the server URL `https://app.plinda.com/mcp/chatgpt`.
2. Set authentication to **OAuth** and sign in to Plinda.

Guide: https://app.plinda.com/docs/mcp/connect/chatgpt

### Cursor / Grok Build

For Cursor, add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "plinda": {
      "url": "https://app.plinda.com/mcp"
    }
  }
}
```

For the Grok Build CLI:

```sh
grok mcp add --transport http plinda https://app.plinda.com/mcp
```

Installing this repository as a plugin also adds the server and the skills.

Guides: https://app.plinda.com/docs/mcp/connect/cursor and https://app.plinda.com/docs/mcp/connect/grok-build

### Cline

Add this to `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "plinda": {
      "type": "streamableHttp",
      "url": "https://app.plinda.com/mcp"
    }
  }
}
```

Sign in with OAuth if the client offers it. Otherwise, use a personal token:

```json
{
  "mcpServers": {
    "plinda": {
      "type": "streamableHttp",
      "url": "https://app.plinda.com/mcp",
      "headers": {
        "Authorization": "Bearer <your-personal-token>"
      }
    }
  }
}
```

With the Cline CLI:

```sh
cline mcp add plinda https://app.plinda.com/mcp --transport http --yes
```

Guide: https://app.plinda.com/docs/mcp/connect/cline

### LobeHub

Add a custom MCP plugin of type **Streamable HTTP** with the URL `https://app.plinda.com/mcp`, then sign in when asked.

### Other Streamable HTTP clients

```json
{
  "mcpServers": {
    "plinda": {
      "type": "streamable-http",
      "url": "https://app.plinda.com/mcp"
    }
  }
}
```

Some clients call this field `transport` instead of `type`, or use the value `http`. Check your client's documentation.

If your client does not support OAuth, add a personal token to the `plinda` entry:

```json
"headers": {
  "Authorization": "Bearer <your-personal-token>"
}
```

## Check that it works

- After signing in, ask: "Which brands do you see in Plinda?" This uses `list_brands`.
- Without signing in, ask: "Can AI crawlers read https://plinda.com?" This uses `check_ai_crawlers`.

## Skills

- [`ai-visibility-check`](skills/ai-visibility-check/SKILL.md): check whether AI assistants recommend a business and who they name instead.
- [`seo-geo-audit`](skills/seo-geo-audit/SKILL.md): audit how ready a site is for AI answers, from crawler access to cited sources and wrong claims.
- [`keyword-research`](skills/keyword-research/SKILL.md): find the questions and topics worth tracking.

## Repository contents

This repository contains only configuration and documentation. The server itself runs at https://app.plinda.com/mcp.

| File | Purpose |
| --- | --- |
| `README.md` | This page |
| `mcp.json` | MCP server configuration (Agent Plugins format) |
| `plugin.json` | Agent Plugins manifest |
| `.cursor-plugin/plugin.json` | Cursor and Grok Build plugin manifest |
| `.grok-plugin/plugin.json` | Grok plugin marketplace manifest |
| `.mcp.json` | MCP server configuration (Grok plugin marketplace format) |
| `skills/` | The three skills listed above |
| `LICENSE` | MIT License |

## Approvals

- Reads run immediately.
- Low-cost edits inside Plinda run if you have allowed that agent to make changes.
- Anything that touches a live website, an account, something public, or money creates a request that a person must approve or reject in Plinda. The tool answer includes an `approval_url` to open.
- Requests expire after 24 hours.
- An agent cannot approve on a person's behalf.

## Support

Email hello@plinda.com.

## License

[MIT](LICENSE)
