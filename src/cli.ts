import { parseArgs } from 'node:util';
import { match, P } from 'ts-pattern';

import { command as listCommand } from './commands/list.js';
import { command as helpCommand } from './commands/help.js';

export default async function main() {
  const args = parseArgs({ options: {}, allowPositionals: true });

  return await match(args)
    .with({ positionals: [P.union('ls', 'list')] }, listCommand)
    .otherwise(helpCommand);
}
