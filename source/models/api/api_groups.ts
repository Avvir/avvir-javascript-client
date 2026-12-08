import { addInstantGetterAndSetterToApiModel } from "../../mixins";

export class ApiGroup {
  id: number;
  name: string;
  // @ts-ignore
  createdAt: number;
  createdBy: number;
  members: ApiGroupMember[];
  floorId: string;

  constructor({ id, name, createdAt, createdBy, members, floorId }: Partial<ApiGroup>) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.createdBy = createdBy;
    // @ts-ignore
    this.members = members;
    // @ts-ignore
    this.floorId = floorId;
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
  }
}


export class ApiGroupMember {
  id: number;
  groupId: number;
  memberType: string;
  elementId: string;

  constructor({ id, groupId, memberType, elementId }: Partial<ApiGroupMember>) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.groupId = groupId;
    // @ts-ignore
    this.elementId = elementId;
    // @ts-ignore
    this.memberType = memberType;
  }

}
