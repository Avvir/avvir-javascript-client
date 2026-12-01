import type UserPermissionAction from "../enums/user_permission_action";
import type UserPermissionType from "../enums/user_permission_type";

export class ApiUserPermission {
  id: number;
  userId: number;
  firebaseProjectId: string;
  firebaseOrganizationId: string;
  masterformatCode: string;
  permissionType: UserPermissionType;
  permissionAction: UserPermissionAction;
  organizationName: string;
  projectName: string;
  workPackageId: number;

  constructor({
                id,
                userId,
                firebaseProjectId,
                firebaseOrganizationId,
                masterformatCode,
                permissionType,
                permissionAction,
                organizationName,
                projectName,
                workPackageId
              }: Partial<ApiUserPermission>)
  {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.userId = userId;
    // @ts-ignore
    this.firebaseProjectId = firebaseProjectId;
    // @ts-ignore
    this.firebaseOrganizationId = firebaseOrganizationId;
    // @ts-ignore
    this.masterformatCode = masterformatCode;
    // @ts-ignore
    this.permissionType = permissionType;
    // @ts-ignore
    this.permissionAction = permissionAction;
    // @ts-ignore
    this.organizationName = organizationName;
    // @ts-ignore
    this.projectName = projectName;
    // @ts-ignore
    this.workPackageId = workPackageId;
  }
}

export default ApiUserPermission;
