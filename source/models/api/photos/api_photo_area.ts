import addReadOnlyPropertiesToModel from "../../../mixins/add_read_only_properties_to_model";

export class ApiPhotoArea {
  constructor({
                name,
                id,
                firebaseProjectId,
                externalProjectUrl,
                globalOffsetYaw,
                integrationProjectId
              }: Partial<ApiPhotoArea>)
  {
    addReadOnlyPropertiesToModel(this, { id, firebaseProjectId });
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.externalProjectUrl = externalProjectUrl;
    this.globalOffsetYaw = globalOffsetYaw;
    this.integrationProjectId = integrationProjectId;
  }

  // @ts-ignore
  readonly id: number;
  // @ts-ignore
  readonly firebaseProjectId: string;
  name: string;
  externalProjectUrl: string;
  globalOffsetYaw?: number;
  integrationProjectId?: number;
}

export default ApiPhotoArea;
