#!/usr/bin/env node
import { resolveMcpConfig, startStdioBridge } from '../src/bridge.mjs';

const config = await resolveMcpConfig();
await startStdioBridge(config);
