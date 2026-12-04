import ApiCloudFile, { ApiCloudFileArgument } from "./api_cloud_file";

import type { ModifyPartial } from "type_aliases";

export type ApiProjectSummaryArgument = ModifyPartial<ApiProjectSummary, {
  model: ApiCloudFileArgument
}>

export class ApiProjectSummary {
  readonly model: ApiCloudFile;
  projectAreaIds: number[];

  constructor({ model, projectAreaIds }: ApiProjectSummaryArgument = {}) {
    // @ts-ignore
    this.model = new ApiCloudFile(model);
    this.projectAreaIds = projectAreaIds || [];
  }
}

/**
 * @deprecated use {@link ApiProjectAreaWorkPackage} instead
 */
export class ApiProjectAreaProgress {
    id: number
    name: string
    status: string
    expectedStart: string;
    expectedCompletion: string;
    start: string;
    completion: string;


    constructor({id, name, status, expectedStart, expectedCompletion, start, completion} : Partial<ApiProjectAreaProgress>) {
        // @ts-ignore
        this.id = id;
        // @ts-ignore
        this.name = name;
        // @ts-ignore
        this.status = status;
        // @ts-ignore
        this.expectedStart = expectedStart;
        // @ts-ignore
        this.expectedCompletion = expectedCompletion;
        // @ts-ignore
        this.start = start;
        // @ts-ignore
        this.completion = completion;
    }
}

export default ApiProjectSummary;
