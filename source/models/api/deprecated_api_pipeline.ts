/**
 * @deprecated use {@link ApiPipeline} instead
 */
export class DeprecatedApiPipeline {
  // @ts-ignore
  workflowName: string;
  // @ts-ignore
  startTime: number;
  // @ts-ignore
  status: "running" | "complete";
}

export default DeprecatedApiPipeline;
