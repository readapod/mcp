import assert from 'node:assert/strict';
import { PassThrough } from 'node:stream';
import test from 'node:test';
import { forwardJsonRpc, startStdioBridge } from '../src/bridge.mjs';

test('forwardJsonRpc sends Bearer auth, returns responses, and drops 202 notifications', async () => {
  const seen = [];
  const fetchImpl = async (url, init) => {
    seen.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    if (JSON.parse(init.body).method === 'notifications/initialized') {
      return new Response(null, { status: 202 });
    }
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: 1, result: { ok: true } }),
      { status: 200, headers: { 'content-type': 'application/json' } },
    );
  };

  const res = await forwardJsonRpc(
    { jsonrpc: '2.0', id: 1, method: 'ping' },
    { endpoint: 'https://readapod.test/api/mcp', token: 'rp_live_secret', fetchImpl },
  );
  assert.deepEqual(res, { jsonrpc: '2.0', id: 1, result: { ok: true } });
  assert.equal(seen[0].headers.authorization, 'Bearer rp_live_secret');

  const notif = await forwardJsonRpc(
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { endpoint: 'https://readapod.test/api/mcp', token: null, fetchImpl },
  );
  assert.equal(notif, null);
  assert.equal(seen[1].headers.authorization, undefined);
});

test('startStdioBridge processes newline-delimited JSON-RPC frames and reports parse errors', async () => {
  const input = new PassThrough();
  const output = new PassThrough();
  const stderr = new PassThrough();
  let collected = '';
  output.on('data', (chunk) => {
    collected += chunk.toString('utf8');
  });

  const fetchImpl = async (_url, init) => {
    const body = JSON.parse(init.body);
    if (body.method === 'notifications/initialized') return new Response(null, { status: 202 });
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: body.id, result: { echoed: body.method } }),
      { status: 200, headers: { 'content-type': 'application/json' } },
    );
  };

  const done = startStdioBridge({
    input,
    output,
    stderr,
    endpoint: 'https://readapod.test/api/mcp',
    token: 'rp_live_abc',
    fetchImpl,
  });

  input.write('{"jsonrpc":"2.0","id":1,"method":"ping"}\n');
  input.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
  input.write('not-json\n');
  input.end();

  await done;
  const lines = collected.trim().split('\n').map((line) => JSON.parse(line));
  assert.equal(lines.length, 2);
  assert.deepEqual(lines[0], { jsonrpc: '2.0', id: 1, result: { echoed: 'ping' } });
  assert.equal(lines[1].error.code, -32700);
});
