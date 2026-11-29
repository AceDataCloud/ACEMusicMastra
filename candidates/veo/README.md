# Veo for Mastra

![Veo](assets/icon.png)

Create videos from text or images and look up the original video task. The native `ToolProvider` discovers the current input schemas from the [Veo hosted MCP](https://platform.acedata.cloud/documents/mcp-veo).

## Install an author build

Use Node.js 22.13 or newer. From the author repository, run `npm ci` and `npm run pack:candidates`. In your Mastra project, install the matching archive with `npm install /path/to/acedatacloud-mastra-veo-0.1.0.tgz`. Keep your [application key](https://platform.acedata.cloud/console/applications) in server-side configuration.

```ts
import { VeoToolProvider } from '@acedatacloud/mastra-veo';

const provider = new VeoToolProvider({
  apiKey: process.env.ACEDATACLOUD_API_TOKEN,
  allowedTools: ['veo_list_models'],
});
const tools = await provider.resolveTools(['veo_list_models']);
```

Pass `tools` to a Mastra agent, or register `provider` with `MastraEditor` under `veo`. Call `provider.disconnect()` at application shutdown. Omit `allowedTools` to expose all tools listed below, or use it to narrow discovery and execution.

Submit a request with `veo_text_to_video` after the application has decided to start the operation. Save the returned task ID and use `veo_get_task` with that ID until the task reaches a terminal state. If submission times out, check the original task before considering a new submission.

## Tools

- `veo_list_models`
- `veo_text_to_video`
- `veo_image_to_video`
- `veo_get_task`

Product artwork source is linked to the exact author asset. [Veo artwork](https://github.com/AceDataCloud/Skills/tree/d12a6e040dcffea13fb8f768fdf51e783bfbd113/platforms/codex/plugins/veo/assets/icon.png)
