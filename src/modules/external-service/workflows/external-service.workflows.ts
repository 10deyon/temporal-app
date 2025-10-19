import * as workflow from '@temporalio/workflow';

// Only import the activity types
import type * as activities from '../activities/external-service.activities';
import { HELLO_WORLD } from '../../../common/helpers/task-queue-names';

// Load Activities and assign the Retry Policy
const { getIP, getLocationInfo } = workflow.proxyActivities<typeof activities>({
  taskQueue: HELLO_WORLD,
  retry: {
    initialInterval: '1 second', // amount of time that must elapse before the first retry occurs.
    maximumInterval: '1 minute', // maximum interval between retries.
    backoffCoefficient: 2, // how much the retry interval increases.
    // maximumAttempts: 5, // maximum number of execution attempts. Unspecified means unlimited retries.
  },
  startToCloseTimeout: '1 minute', // maximum time allowed for a single Activity Task Execution.
});

// The Temporal Workflow.
// Just a TypeScript function.
export async function getAddressFromIPWorkflow(name: string): Promise<string> {
  try {
    const ip = await getIP();
    try {
      const location = await getLocationInfo(ip);
      return `Hello, ${name}. Your IP is ${ip} and your location is ${location}`;
    } catch (e) {
      console.log(e);
      throw new workflow.ApplicationFailure('Failed to get location');
    }
  } catch (e) {
    console.log(e);
    throw new workflow.ApplicationFailure('Failed to get IP');
  }
}
