#!/usr/bin/env node

const { run } = require('../cli');

run().catch((error) => {
  console.error(`\n\u274c  Unexpected error: ${error.message}`);
  process.exit(1);
});
