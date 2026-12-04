import addReadOnlyPropertiesToModel from "../../mixins/add_read_only_properties_to_model";

export class ApiProjectWorkPackageCost {
  constructor({ id, name, captured, planned, modeled }: Partial<ApiProjectWorkPackageCost> = {}) {
    addReadOnlyPropertiesToModel(this, { id });
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.captured = captured;
    // @ts-ignore
    this.planned = planned;
    // @ts-ignore
    this.modeled = modeled;
  }

  // @ts-ignore
  readonly id: number;
  name: string;
  captured: number;
  planned: number;
  modeled: number;
}

export default ApiProjectWorkPackageCost;
