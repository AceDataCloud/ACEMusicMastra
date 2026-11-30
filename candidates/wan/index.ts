import { ServiceToolProvider, type ProviderOptions } from '../../src/provider.js';
export { AceToolError } from '../../src/provider.js';
export type { ProviderOptions as WanToolProviderOptions } from '../../src/provider.js';

export class WanToolProvider extends ServiceToolProvider {
  constructor(options: ProviderOptions = {}) {
    super({
      slug: 'wan',
      name: 'Wan by Ace Data Cloud',
      description: 'Generate videos from text, images and supported multimodal references and look up the original task.',
      endpoint: 'https://wan.mcp.acedata.cloud/mcp',
      packageName: '@acedatacloud/mastra-wan',
      tools: [
        'wan_list_models',
        'wan_list_resolutions',
        'wan_generate_video',
        'wan_generate_video_from_image',
        'wan_generate_video_all_in_one',
        'wan_get_task',
      ],
    }, options);
  }
}
