import { ServiceToolProvider, type ProviderOptions } from '../../src/provider.js';
export { AceToolError } from '../../src/provider.js';
export type { ProviderOptions as SeedreamToolProviderOptions } from '../../src/provider.js';

export class SeedreamToolProvider extends ServiceToolProvider {
  constructor(options: ProviderOptions = {}) {
    super({
      slug: 'seedream',
      name: 'Seedream by Ace Data Cloud',
      description: 'Generate, edit and decompose images and look up the original image task.',
      endpoint: 'https://seedream.mcp.acedata.cloud/mcp',
      packageName: '@acedatacloud/mastra-seedream',
      tools: [
        'seedream_list_models',
        'seedream_list_sizes',
        'seedream_generate_image',
        'seedream_edit_image',
        'seedream_decompose_image',
        'seedream_get_task',
      ],
    }, options);
  }
}
