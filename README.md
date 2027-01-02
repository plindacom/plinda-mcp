# Plinda MCP

Check if ChatGPT, Claude, Perplexity, or Gemini recommend your brand, compare visibility against competitors, and see which sources AI cites. Plinda is a remote MCP server, so there is nothing to install or host. A free Plinda account is enough to start.

## What it does

- Checks whether AI assistants recommend a business, and who they name instead (`check_ai_visibility`).
- Reports how often each AI assistant names a tracked brand, against competitors and the previous period (`get_ai_visibility_report`).
- Lists the sites AI engines cite in a category's answers (`list_sites_ai_cites`).
- Finds wrong or negative claims AI assistants make about a brand (`find_wrong_ai_claims`).
- Checks whether AI crawlers may read a website according to its robots.txt, and whether it has an llms.txt (`check_ai_crawlers`).
- Suggests questions to track and topics to write about (`suggest_prompts`, `list_content_opportunities`).
- Writes pages and articles for the topics you choose (`write_page_for_ai_answers`) and client reports (`create_client_report`).
- Says what to do next, in order, and why (`get_next_steps`).

One-off checks use ChatGPT, Gemini, Perplexity and AI Overviews. Brand reports cover ChatGPT, Claude, Gemini, Perplexity, Copilot, Grok, Meta AI and Google's AI answers. Plinda is available in English and Spanish.

## AI models and services Plinda uses

Some of Plinda's tools pass your request to another AI model. The assistant you are talking to does not write those texts.

**Models that write or read text**

- Plinda sends your request to **GPT-6 Luna**, a model by **OpenAI** run through **OpenRouter**, which writes the page or article (`write_page_for_ai_answers`), the recommendations (`find_new_content_opportunities`, `review_actions`), the facts proposed from a website (`scan_site`), and a brand's description, competitors and questions (`add_brand`, `check_ai_visibility`, `diagnose_prospect`). It also groups the criticisms AI engines make and checks them against the brand's confirmed facts (`find_wrong_ai_claims`). Client reports (`create_client_report`) use fixed templates, except some in Spanish, whose text it writes from the brand's numbers.
- Plinda sends the answers of the AI engines to **Claude Haiku 5.5**, a model by **Anthropic** run through **OpenRouter**, which reads which brands each answer names, in what order, and what it says about them.

**Services that ask the AI engines**

To measure visibility, Plinda sends the questions to the AI engines and keeps their answers:

- **querying.ai** asks ChatGPT, Perplexity, Gemini, Google's AI Overviews and AI Mode, Meta AI and Copilot.
- **AnswerLine** asks Grok.
- **Anthropic**'s API asks Claude (Claude Haiku 5.5 with web search).

`check_ai_crawlers` uses no AI model: it reads the site's public robots.txt and llms.txt.

## Authentication

Plinda uses OAuth 2.0: authorization code with PKCE (S256). Your client opens the browser, where you sign in to Plinda and choose which brands the agent can reach.

Listing tools and running `check_ai_crawlers` work without signing in. Other tools need sign-in.

## Check that it works

- After signing in, ask: "Which brands do you see in Plinda?" This uses `list_brands`.
- Without signing in, ask: "Can AI crawlers read https://plinda.com?" This uses `check_ai_crawlers`.

## Skills

- [`ai-visibility-check`](skills/ai-visibility-check/SKILL.md): check whether AI assistants recommend a business and who they name instead.
- [`seo-geo-audit`](skills/seo-geo-audit/SKILL.md): audit how ready a site is for AI answers, from crawler access to cited sources and wrong claims.
- [`keyword-research`](skills/keyword-research/SKILL.md): find the questions and topics worth tracking.

## Repository contents

This repository contains only configuration and documentation. The server is hosted by Plinda and declared in the configuration files below.

| File | Purpose |
| --- | --- |
| `README.md` | This page |
| `plugin.json` | Plugin manifest |
| `.mcp.json` | The Plinda server, as Claude and the Grok plugin marketplace read it |
| `mcp.json` | The Plinda server, in the Agent Plugins format (Cursor) |
| `.cursor-plugin/plugin.json` | Cursor and Grok Build plugin manifest |
| `.grok-plugin/plugin.json` | Grok plugin marketplace manifest |
| `skills/` | The three skills listed above |
| `scripts/check-plugin.mjs` | Checks this repository's manifests and texts in CI |
| `LICENSE` | MIT License |

## Approvals

- Reads run immediately.
- Low-cost edits inside Plinda run if you have allowed that agent to make changes.
- Anything that touches a live website, an account, something public, or money creates a request that a person must approve or reject in Plinda. The tool answer includes an `approval_url` to open.
- Requests expire after 24 hours.
- An agent can approve or reject a request for a person only if an admin turns that on for the brand (off by default), and only for changes inside Plinda.

## Support

Email hello@plinda.com. Privacy: https://plinda.com/privacy. Terms: https://plinda.com/terms.

## License

[MIT](LICENSE)
