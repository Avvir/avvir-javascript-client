import {addInstantGetterAndSetterToApiModel} from "../../mixins";

export class ApiFloorBackup {
  constructor({id, floorId, createdAt, backupPurpose}: Partial<ApiFloorBackup> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.floorId = floorId;
    this.backupPurpose = backupPurpose;
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
  }

  id: number;
  floorId: number;
  // @ts-ignore
  createdAt: number;
  backupPurpose?: string;
}
