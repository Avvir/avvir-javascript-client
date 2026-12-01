import type UserPermissionType from "../enums/user_permission_type";
import type {UserRoleType} from "../enums";

export class ApiUserRole {
  id: number;
  roleType: UserRoleType;
  scope: UserPermissionType;
  userId: number;
  firebaseOrganizationId: string;
  firebaseProjectId: string;
  workPackageId: number;

  constructor({
                id,
                roleType,
                scope,
                userId,
                firebaseOrganizationId,
                firebaseProjectId,
                workPackageId
              }: Partial<ApiUserRole>) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.roleType = roleType;
    // @ts-ignore
    this.scope = scope;
    // @ts-ignore
    this.userId = userId;
    // @ts-ignore
    this.firebaseOrganizationId = firebaseOrganizationId;
    // @ts-ignore
    this.firebaseProjectId = firebaseProjectId;
    // @ts-ignore
    this.workPackageId = workPackageId;
  }
}
