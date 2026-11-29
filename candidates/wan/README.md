# Wan for Mastra

![Wan](assets/icon.png)

Generate videos from text, images and supported multimodal references and look up the original task. The native `ToolProvider` discovers the current input schemas from the [Wan hosted MCP](https://platform.acedata.cloud/documents/mcp-wan).

## Install an author build

Use Node.js 22.13 or newer. From the author repository, run `npm ci` and `npm run pack:candidates`. In your Mastra project, install the matching archive with `npm install /path/to/acedatacloud-mastra-wan-0.1.0.tgz`. Keep your [application key](https://platform.acedata.cloud/console/applications) in server-side configuration.

```ts
import { WanToolProvider } from '@acedatacloud/mastra-wan';

const provider = new WanToolProvider({
  apiKey: process.env.ACEDATACLOUD_API_TOKEN,
  allowedTools: ['wan_list_models'],
});
const tools = await provider.resolveTools(['wan_list_models']);
```

Pass `tools` to a Mastra agent, or register `provider` with `MastraEditor` under `wan`. Call `provider.disconnect()` at application shutdown. Omit `allowedTools` to expose all tools listed below, or use it to narrow discovery and execution.

Submit a request with `wan_generate_video` after the application has decided to start the operation. Save the returned task ID and use `wan_get_task` with that ID until the task reaches a terminal state. If submission times out, check the original task before considering a new submission.

## Tools

- `wan_list_models`
- `wan_list_resolutions`
- `wan_generate_video`
- `wan_generate_video_from_image`
- `wan_generate_video_all_in_one`
- `wan_get_task`

Product artwork source is linked to the exact author asset. [Wan artwork](https://github.com/AceDataCloud/Skills/tree/d12a6e040dcffea13fb8f768fdf51e783bfbd113/platforms/codex/plugins/wan/assets/icon.png)
