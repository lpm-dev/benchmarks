import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { type Dashboard, isMeasured, MANAGER_IDS, POLICY_IDS, resultOf, runsWith } from './data.ts';
import { formatShortVersion, formatVersion } from './format.ts';
import { scaleOf, spreadLabels } from './scale.ts';

test('versions lose their release-tag prefixes and nightly build numbers', () => {
  assert.equal(formatVersion('bun-v1.5.0'), '1.5.0');
  assert.equal(formatVersion('v6.0.0-rc.25'), '6.0.0-rc.25');
  assert.equal(formatVersion('13.0.0-alpha.0'), '13.0.0-alpha.0');
  assert.equal(formatVersion('v0.91.0-nightly.20261223.319.541d3fa'), '0.91.0-nightly.20261223');
  assert.equal(formatShortVersion('v0.91.0-nightly.20261223.319.541d3fa'), '0.91.0-nightly');
  assert.equal(formatVersion(undefined), '');
});

test('scales keep every value on the axis and always have ticks', () => {
  for (const values of [[5, 9000], [5], [20808, 20810], [0, 3], [0]]) {
    for (const log of [true, false]) {
      const scale = scaleOf(values, log);
      assert.ok(scale.ticks.length >= 2, `${values} log=${log}: ${scale.ticks}`);
      for (const value of values) {
        assert.ok(scale.at(value) >= 0 && scale.at(value) <= 1, `${value} log=${log}: ${scale.at(value)}`);
      }
    }
  }
});

test('an empty chart has a scale without ticks', () => {
  for (const log of [true, false]) assert.deepEqual(scaleOf([], log).ticks, []);
});

test('a value missing from the results leaves the rest of the scale intact', () => {
  for (const log of [true, false]) assert.deepEqual(scaleOf([5, Number.NaN, 9], log).ticks, scaleOf([5, 9], log).ticks);
});

test('labels spread apart, stay in order and stay above the bottom', () => {
  assert.deepEqual(spreadLabels([10, 12, 50], 20, 100), [10, 30, 50]);
  assert.deepEqual(spreadLabels([95, 96], 20, 100), [80, 100]);
  assert.deepEqual(spreadLabels([], 20, 100), []);
});

test('the sample file has the shape the page reads', () => {
  const path = new URL('../../public/data/dashboard.json', import.meta.url);
  const { runs } = JSON.parse(readFileSync(path, 'utf8')) as Dashboard;
  assert.equal(runs.length, 30);
  assert.equal(runsWith(runs, 't3-install', ['default']).length, 30);
  const full = runsWith(runs, 't3-install', POLICY_IDS);
  assert.ok(full.length > 1 && full.length < 30);
  for (const manager of MANAGER_IDS) {
    assert.ok(runs[29]!.versions[manager] && runs[29]!.downloadBytes[manager], manager);
    assert.ok(isMeasured(resultOf(runs[29]!, 't3-install', 'default', 'first-install', manager)), manager);
  }
  assert.equal(resultOf(runs[29]!, 't3-install', 'default', 'stale-cache-warm', 'aube'), 'unsupported');
  assert.equal(resultOf(runs[29]!, 'create-t3-turbo', 'default', 'first-install', 'npm'), 'failed');
  assert.equal(resultOf(full.at(-1)!, 't3-install', 'mra-1d', 'first-install', 'vlt'), 'no-flag');
});
