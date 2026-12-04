import { ApiAutodeskAttributes } from "./api_autodesk_attributes";

export class ApiProjects {
  id: string;
  attributes: ApiAutodeskAttributes;

  constructor({ id, attributes }: Partial<ApiProjects> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.attributes = attributes;
  }
}

export default ApiProjects;
