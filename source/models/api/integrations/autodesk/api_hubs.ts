import { ApiAutodeskAttributes } from "./api_autodesk_attributes";

export class ApiHubs {
  id: string;
  attributes: ApiAutodeskAttributes;

  constructor({ id, attributes }: Partial<ApiHubs> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.attributes = attributes;
  }
}

export default ApiHubs;
