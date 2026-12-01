import { addReadOnlyPropertiesToModel } from "../../mixins";

export class ApiProjectAreaWorkPackage {
  // @ts-ignore
  readonly id: number;
  // @ts-ignore
  readonly projectAreaId: number;
  // @ts-ignore
  readonly projectWorkPackageId: number;
  // @ts-ignore
  readonly workPackageId: number;
  status: string;
  expectedStart: string;
  expectedCompletion: string;
  start: string;
  completion: string;


  constructor({
                id,
                projectAreaId,
                projectWorkPackageId,
                workPackageId,
                status,
                expectedStart,
                expectedCompletion,
                start,
                completion
              }: Partial<ApiProjectAreaWorkPackage>)
  {
    addReadOnlyPropertiesToModel(this, { id, projectAreaId, projectWorkPackageId, workPackageId });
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

export default ApiProjectAreaWorkPackage;
