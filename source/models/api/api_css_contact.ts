import { addInstantGetterAndSetterToApiModel } from "../../mixins";
import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiCssContactArgument = ModifyPartial<ApiCssContact, {
  createdAt: DateLike
}>

export class ApiCssContact {
  id: number;
  userId?: number;
  email: string;
  name: string;
  organizationId?: number;
  createdBy?: number;
  // @ts-ignore
  createdAt: number;

  constructor({
    id,
    userId,
    email,
    name,
    organizationId,
    createdBy,
    createdAt
  }: ApiCssContactArgument = {}) {
    // @ts-ignore
    this.id = id;
    this.userId = userId;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.name = name;
    this.organizationId = organizationId;
    this.createdBy = createdBy;
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
  }
}

export default ApiCssContact;
