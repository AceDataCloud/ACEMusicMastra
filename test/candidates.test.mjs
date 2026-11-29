import assert from 'node:assert/strict';
import test from 'node:test';
import { MastraEditor } from '@mastra/editor';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { VeoToolProvider } from '../dist-candidates/candidates/veo/index.js';
import { GoogleSearchToolProvider } from '../dist-candidates/candidates/serp/index.js';
import { SeedreamToolProvider } from '../dist-candidates/candidates/seedream/index.js';
import { WanToolProvider } from '../dist-candidates/candidates/wan/index.js';

const candidates = [
  ['veo', VeoToolProvider, ['list_models', 'text_to_video', 'image_to_video', 'get_task'], 'text_to_video'],
  ['serp', GoogleSearchToolProvider, ['list_countries', 'list_languages', 'google_search'], 'google_search'],
  ['seedream', SeedreamToolProvider, ['list_models', 'list_sizes', 'generate_image', 'edit_image', 'decompose_image', 'get_task'], 'generate_image'],
  ['wan', WanToolProvider, ['list_models', 'list_resolutions', 'generate_video', 'generate_video_from_image', 'generate_video_all_in_one', 'get_task'], 'generate_video'],
];

const inputSchema = { type: 'object', additionalProperties: true };
const searchResult = { results: [{ title: 'Search fixture' }] };
const encode = value => ({ content: [{ type: 'text', text: JSON.stringify(value) }] });
const decode = value => JSON.parse(value.content[0].text);

async function fixture(t, Provider, catalog, handle, allowedTools) {
  const [transport, peer] = InMemoryTransport.createLinkedPair();
  const server = new Server({ name: 'product-fixture', version: '1' }, { capabilities: { tools: {} } });
  const calls = [];
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: catalog.map(name => ({ name, inputSchema })),
  }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    calls.push(params);
    return encode(handle(params));
  });
  await server.connect(peer);
  const provider = new Provider({ transport, allowedTools, timeoutMs: 1_000 });
  t.after(async () => { await provider.disconnect(); await server.close(); });
  return { provider, calls };
}

for (const [slug, Provider, suffixes, operation] of candidates) {
  const tools = suffixes.map(suffix => `${slug}_${suffix}`);
  const primary = `${slug}_${operation}`;
  const query = `${slug}_get_task`;
  const extra = `${slug}_unreviewed_fixture`;
  const catalog = [...tools, extra, 'other_unrelated'];

  test(`${slug} registers and executes only its independent tool catalog`, async t => {
    const taskId = `${slug}-fixture-task`;
    const sync = slug === 'serp';
    const { provider, calls } = await fixture(t, Provider, catalog, ({ name, arguments: args }) => {
      if (name === query) return { id: args.task_id, state: 'complete' };
      return sync ? searchResult : { task_id: taskId, state: 'running' };
    });
    const editor = new MastraEditor({ toolProviders: { [slug]: provider } });
    assert.equal(editor.getToolProviders()[slug], provider);
    assert.equal(provider.info.id, slug);
    assert.deepEqual((await provider.listTools()).data.map(tool => tool.slug), tools);
    assert.deepEqual(await provider.getToolSchema(primary), inputSchema);
    await assert.rejects(provider.resolveTools([extra]), /not allowed/);
    await assert.rejects(provider.resolveTools(['other_unrelated']), /not allowed/);

    const resolved = await provider.resolveTools(sync ? [primary] : [primary, query]);
    const result = decode(await resolved[primary].execute({ prompt: 'fixture only' }, {}));
    if (sync) {
      assert.deepEqual(result, searchResult);
      assert.deepEqual(calls.map(call => call.name), [primary]);
    } else {
      assert.equal(result.task_id, taskId);
      const completion = decode(await resolved[query].execute({ task_id: result.task_id }, {}));
      assert.deepEqual(completion, { id: taskId, state: 'complete' });
      assert.deepEqual(calls.map(call => call.name), [primary, query]);
      assert.equal(calls[1].arguments.task_id, taskId);
    }
  });

  test(`${slug} narrows caller access and reports a sanitized failure without retrying`, async t => {
    const { provider, calls } = await fixture(t, Provider, catalog, () => ({
      error: 'private fixture diagnostic', status_code: 429, code: 'rate_limit_exceeded', request_id: 'req_fixture',
    }), [primary, extra]);
    assert.deepEqual((await provider.listTools()).data.map(tool => tool.slug), [primary]);
    const resolved = await provider.resolveTools([primary]);
    await assert.rejects(resolved[primary].execute({}, {}), error => {
      assert.equal(error.name, 'AceToolError');
      assert.equal(error.statusCode, 429);
      assert.equal(error.code, 'rate_limit_exceeded');
      assert.equal(error.requestId, 'req_fixture');
      assert.doesNotMatch(error.stack, /private fixture diagnostic/);
      return true;
    });
    assert.equal(calls.length, 1);
  });
}
