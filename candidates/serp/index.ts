import { ServiceToolProvider, type ProviderOptions } from '../../src/provider.js';
export { AceToolError } from '../../src/provider.js';
export type { ProviderOptions as GoogleSearchToolProviderOptions } from '../../src/provider.js';

export class GoogleSearchToolProvider extends ServiceToolProvider {
  constructor(options: ProviderOptions = {}) {
    super({
      slug: 'serp',
      name: 'Google Search by Ace Data Cloud',
      description: 'Run Google Search and discover available countries and languages.',
      endpoint: 'https://serp.mcp.acedata.cloud/mcp',
      packageName: '@acedatacloud/mastra-serp',
      tools: [
        'serp_list_countries',
        'serp_list_languages',
        'serp_google_search',
      ],
    }, options);
  }
}
