import addInstantGetterAndSetterToApiModel from "../../mixins/add_instant_getter_and_setter_to_api_model";

import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiIntegrationProjectArgument = ModifyPartial<ApiIntegrationProject, {
  createdAt?: DateLike,
  modifiedAt?: DateLike
}>;

export class ApiIntegrationProject {
  constructor({
                id,
                createdAt,
                modifiedAt,
                integrationCredentialsId,
                externalId,
                externalName
              }: ApiIntegrationProjectArgument)
  {
    this.id = id;
    // @ts-ignore
    this.integrationCredentialsId = integrationCredentialsId;
    // @ts-ignore
    this.externalId = externalId;
    // @ts-ignore
    this.externalName = externalName;
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
    addInstantGetterAndSetterToApiModel(this, "modifiedAt", modifiedAt);
  }

  id?: number;
  // @ts-ignore
  createdAt: number;
  modifiedAt?: number;
  integrationCredentialsId: number;
  externalId: string;
  externalName: string;
}
