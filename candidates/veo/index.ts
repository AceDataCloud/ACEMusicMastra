import { ServiceToolProvider, type ProviderOptions } from '../../src/provider.js';
export { AceToolError } from '../../src/provider.js';
export type { ProviderOptions as VeoToolProviderOptions } from '../../src/provider.js';

export class VeoToolProvider extends ServiceToolProvider {
  constructor(options: ProviderOptions = {}) {
    super({
      slug: 'veo',
      name: 'Veo by Ace Data Cloud',
      description: 'Create videos from text or images and look up the original video task.',
      endpoint: 'https://veo.mcp.acedata.cloud/mcp',
      packageName: '@acedatacloud/mastra-veo',
      tools: [
        'veo_list_models',
        'veo_text_to_video',
        'veo_image_to_video',
        'veo_get_task',
      ],
    }, options);
  }
}
