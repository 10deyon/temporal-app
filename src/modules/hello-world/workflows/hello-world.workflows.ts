import { proxyActivities } from '@temporalio/workflow';
// Only import the activity types
import type * as activities from '../activities/hello-world.activities';
import { HELLO_WORLD } from '../../../common/helpers/task-queue-names';

const { greetActivity } = proxyActivities<typeof activities>({
  taskQueue: HELLO_WORLD,
  startToCloseTimeout: '5m',
  scheduleToCloseTimeout: '10m',
  scheduleToStartTimeout: '30s',
  heartbeatTimeout: '30s',
  retry: {
    initialInterval: '1s',
    backoffCoefficient: 2,
    maximumInterval: '1m',
    maximumAttempts: 5,
    nonRetryableErrorTypes: ['ValidationError', 'FatalError'],
  },
  cancellationType: 'WAIT_CANCELLATION_COMPLETED',
});

/** A workflow that simply calls an activity */
export async function greetWorkflow(name: string): Promise<string> {
  return await greetActivity(name);
}
