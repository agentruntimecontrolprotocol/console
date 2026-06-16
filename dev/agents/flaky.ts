import { InternalError, type JobContext } from '@agentruntimecontrolprotocol/sdk'

/**
 * Always fails after a short delay — gives the console a steady supply of
 * `job.error` terminal states to render alongside the successful chat jobs.
 */
export async function flakyAgent(_input: unknown, ctx: JobContext): Promise<never> {
  await ctx.status('starting')
  await ctx.thought('simulating an unstable agent')
  await new Promise((resolve) => setTimeout(resolve, 250))
  throw new InternalError('Simulated failure from the flaky dev agent')
}
