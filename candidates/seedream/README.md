# Seedream for Mastra

![Seedream](assets/icon.png)

Generate, edit and decompose images and look up the original image task. The native `ToolProvider` discovers the current input schemas from the [Seedream hosted MCP](https://platform.acedata.cloud/documents/mcp-seedream).

## Install an author build

Use Node.js 22.13 or newer. From the author repository, run `npm ci` and `npm run pack:candidates`. In your Mastra project, install the matching archive with `npm install /path/to/acedatacloud-mastra-seedream-0.1.0.tgz`. Keep your [application key](https://platform.acedata.cloud/console/applications) in server-side configuration.

```ts
import { SeedreamToolProvider } from '@acedatacloud/mastra-seedream';

const provider = new SeedreamToolProvider({
  apiKey: process.env.ACEDATACLOUD_API_TOKEN,
  allowedTools: ['seedream_list_models'],
});
const tools = await provider.resolveTools(['seedream_list_models']);
```

Pass `tools` to a Mastra agent, or register `provider` with `MastraEditor` under `seedream`. Call `provider.disconnect()` at application shutdown. Omit `allowedTools` to expose all tools listed below, or use it to narrow discovery and execution.

Submit a request with `seedream_generate_image` after the application has decided to start the operation. Save the returned task ID and use `seedream_get_task` with that ID until the task reaches a terminal state. If submission times out, check the original task before considering a new submission.

## Tools

- `seedream_list_models`
- `seedream_list_sizes`
- `seedream_generate_image`
- `seedream_edit_image`
- `seedream_decompose_image`
- `seedream_get_task`

Product artwork source is linked to the exact author asset. [Seedream artwork](https://github.com/AceDataCloud/Skills/tree/d12a6e040dcffea13fb8f768fdf51e783bfbd113/platforms/codex/plugins/seedream/assets/icon.png)
