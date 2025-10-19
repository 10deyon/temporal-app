import { Connection, Client } from '@temporalio/client';
import { HELLO_WORLD, IP_ADDRESS } from './common/helpers/task-queue-names';
import { greetWorkflow } from './modules/hello-world';
import { getAddressFromIPWorkflow } from './modules/external-service';
import { CONFIGURATION } from './lib/env.config';

async function run() {
  // Connect to the default Server location
  const connection = await Connection.connect({ address: CONFIGURATION.APP.TEMPORAL_ADDRESS });
  // In production, pass options to configure TLS and other settings:
  // {C failed:C failed:
  //   address: 'foo.bar.tmprl.cloud',
  //   tls: {}
  // }

  const client = new Client({
    connection,
    // namespace: 'foo.bar', // connects to 'default' namespace if not specified
  });

  const workflows = [
    { name: greetWorkflow.name, queue: HELLO_WORLD, args: ['Avoseh Emmanuel'], cron: '*/5 * * * *', id: HELLO_WORLD },
    { name: getAddressFromIPWorkflow.name, queue: IP_ADDRESS, args: [], cron: '', id: IP_ADDRESS },
  ];

  for (const workflow of workflows) {
    try {
      const handle = await client.workflow.start(workflow.name, {
        taskQueue: workflow.name,
        args: workflow.args,
        workflowId: workflow.id,
        cronSchedule: workflow.cron,

        /* other options are here, for example:
          workflowExecutionTimeout: '1h',
          workflowTaskTimeout: '10s',
          retry: {
            maximumAttempts: 5,
            initialInterval: '5s',
            maximumInterval: '1m',
          },
          memo: {
            startedBy: 'system',
            environment: 'staging',
        }, */
      });

      console.log(`Started workflow ${handle.workflowId}`);

      // optional: wait for client result
      console.log(await handle.result()); // Hello, Temporal!
    } catch (err: any) {
      if (err.message.includes('Workflow execution already started')) {
        console.log(`${workflow.name} already running, skipping...`);
      } else {
        console.error(`Error starting ${workflow.name}:`, err);
      }
    }
  }
}

run().catch((err) => {
  console.error('Client start failed:', err);
  process.exit(1);
});

// import { Connection, Client } from '@temporalio/client';
// import { example } from './modules/hello-world/workflows';
// import { nanoid } from 'nanoid';

// async function run() {
//   // Connect to the default Server location
//   const connection = await Connection.connect({ address: 'localhost:7233' });
//   // In production, pass options to configure TLS and other settings:
//   // {C failed:C failed:
//   //   address: 'foo.bar.tmprl.cloud',
//   //   tls: {}
//   // }

//   const client = new Client({
//     connection,
//     // namespace: 'foo.bar', // connects to 'default' namespace if not specified
//   });

//   const handle = await client.workflow.start(example, {
//     taskQueue: 'hello-world',
//     // type inference works! args: [name: string]
//     args: ['Temporal'],
//     // in practice, use a meaningful business ID, like customerId or transactionId
//     workflowId: 'workflow-' + nanoid(),
//   });
//   console.log(`Started workflow ${handle.workflowId}`);

//   // optional: wait for client result
//   console.log(await handle.result()); // Hello, Temporal!
// }

// run().catch((err) => {
//   console.error(err);
//   process.exit(1);
// });
