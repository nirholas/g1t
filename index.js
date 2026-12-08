#!/usr/bin/env node
'use strict';

const { G1tError, run } = require('./lib.js');
const { version } = require('./package.json');

try {
  process.exitCode = run(process.argv.slice(2), (line) => console.log(line), version);
} catch (err) {
  if (err instanceof G1tError) {
    console.error(`g1t: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
