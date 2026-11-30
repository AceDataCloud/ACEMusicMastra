# Google Search for Mastra

![Google Search](assets/icon.png)

Run Google Search and discover available countries and languages. The native `ToolProvider` discovers the current input schemas from the [Google Search hosted MCP](https://platform.acedata.cloud/documents/mcp-serp).

## Install an author build

Use Node.js 22.13 or newer. From the author repository, run `npm ci` and `npm run pack:candidates`. In your Mastra project, install the matching archive with `npm install /path/to/acedatacloud-mastra-serp-0.1.0.tgz`. Keep your [application key](https://platform.acedata.cloud/console/applications) in server-side configuration.

```ts
import { GoogleSearchToolProvider } from '@acedatacloud/mastra-serp';

const provider = new GoogleSearchToolProvider({
  apiKey: process.env.ACEDATACLOUD_API_TOKEN,
  allowedTools: ['serp_list_countries'],
});
const tools = await provider.resolveTools(['serp_list_countries']);
```

Pass `tools` to a Mastra agent, or register `provider` with `MastraEditor` under `serp`. Call `provider.disconnect()` at application shutdown. Omit `allowedTools` to expose all tools listed below, or use it to narrow discovery and execution.

Call `serp_google_search` once for a synchronous search result. Use the country and language tools to select locale parameters.

## Tools

- `serp_list_countries`
- `serp_list_languages`
- `serp_google_search`

Product artwork source is linked to the exact author asset. [Google Search artwork](https://github.com/AceDataCloud/Skills/tree/d12a6e040dcffea13fb8f768fdf51e783bfbd113/platforms/codex/plugins/google-search/assets/icon.png)
