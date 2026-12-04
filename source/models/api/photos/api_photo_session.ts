import addInstantGetterAndSetterToApiModel from "../../../mixins/add_instant_getter_and_setter_to_api_model";
import addReadOnlyPropertiesToModel from "../../../mixins/add_read_only_properties_to_model";

import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiPhotoSessionArgument = ModifyPartial<ApiPhotoSession, {
  sessionDate?: DateLike,
  deletedAt?: DateLike
}>

export class ApiPhotoSession {
  constructor({ id, photoAreaId, sessionDate, deletedAt, externalId }: ApiPhotoSessionArgument = {}) {
    addReadOnlyPropertiesToModel(this, { id, photoAreaId });
    addInstantGetterAndSetterToApiModel(this, "sessionDate", sessionDate);
    addInstantGetterAndSetterToApiModel(this, "deletedAt", deletedAt);
    addInstantGetterAndSetterToApiModel(this, "createdAt", deletedAt);
    // @ts-ignore
    this.externalId = externalId;
  }

  // @ts-ignore
  readonly id: number;
  // @ts-ignore
  readonly photoAreaId: number;
  // @ts-ignore
  readonly sessionDate: number;
  // @ts-ignore
  readonly deletedAt: number;
  // @ts-ignore
  readonly createdAt: number;
  // @ts-ignore
  externalId: string;
}

export default ApiPhotoSession;
