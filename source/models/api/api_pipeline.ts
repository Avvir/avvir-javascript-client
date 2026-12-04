import addInstantGetterAndSetterToApiModel from "../../mixins/add_instant_getter_and_setter_to_api_model";
import addReadOnlyPropertiesToModel from "../../mixins/add_read_only_properties_to_model";

import type { DateLike, ModifyPartial } from "type_aliases";
import type { PipelineName, RunningProcessStatus } from "../enums";
import ApiPipelineLog from "./api_pipeline_log";

export type ApiPipelineArgument = ModifyPartial<ApiPipeline, {
  startTime?: DateLike
  endTime?: DateLike
}>

export class ApiPipeline {
  constructor({
                id,
                name,
                externalId,
                externalUrl,
                startTime,
                endTime,
                firebaseClientAccountId,
                firebaseProjectId,
                firebaseFloorId,
                firebaseScanDatasetId,
                options,
                status,
                logs,
              }: ApiPipelineArgument = {})
  {
    addReadOnlyPropertiesToModel(this, { id });
    addInstantGetterAndSetterToApiModel(this, "startTime");
    addInstantGetterAndSetterToApiModel(this, "endTime");
    // @ts-ignore
    this.name = name || null;
    // @ts-ignore
    this.externalId = externalId || null;
    // @ts-ignore
    this.externalUrl = externalUrl || null;
    // @ts-ignore
    this.startTime = startTime;
    // @ts-ignore
    this.endTime = endTime;
    // @ts-ignore
    this.firebaseClientAccountId = firebaseClientAccountId || null;
    // @ts-ignore
    this.firebaseProjectId = firebaseProjectId || null;
    // @ts-ignore
    this.firebaseFloorId = firebaseFloorId || null;
    // @ts-ignore
    this.firebaseScanDatasetId = firebaseScanDatasetId || null;
    this.options = options || {};
    // @ts-ignore
    this.status = status || null;
    this.logs = logs || [];
  }

  // @ts-ignore
  readonly id: number;
  name: PipelineName;
  externalId: string;
  externalUrl: string;
  startTime: number;
  endTime: number;

  firebaseClientAccountId: string;
  firebaseProjectId: string;
  firebaseFloorId: string;
  firebaseScanDatasetId: string;

  options: any;

  status: RunningProcessStatus;

  logs: ApiPipelineLog[];
}

export default ApiPipeline;
export {ApiPipelineLog};
