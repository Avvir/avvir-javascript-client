import { addReadOnlyPropertiesToModel } from "../../mixins";

import type { ProjectWorkPackageType } from "../enums";

export class ApiWorkPackage {
  constructor({ id, name, firebaseProjectId, type }: Partial<ApiWorkPackage> = {}) {
    addReadOnlyPropertiesToModel(this, { id, firebaseProjectId, type });
    // @ts-ignore
    this.name = name;
  }

  // @ts-ignore
  readonly id: number;
  name: string;
  // @ts-ignore
  readonly firebaseProjectId: string;
  // @ts-ignore
  readonly type: ProjectWorkPackageType;
}

export default ApiWorkPackage;
