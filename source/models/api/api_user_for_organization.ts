import { addInstantGetterAndSetterToApiModel } from "../../mixins";

import type UserRole from "../enums/user_role";
import type { DateLike, ModifyPartial } from "type_aliases";

export type ApiUserForOrganizationArgument = ModifyPartial<ApiUserForOrganization, {
  latestInvitationExpiry: DateLike
  accountCreationTime: DateLike
  accountAcceptedTime: DateLike
}>

export class ApiUserForOrganization {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  projects: string[];
  accessType: string;
  inviteStatus: string;
  masterformatCodes: string[];
  // @ts-ignore
  latestInvitationExpiry: number;
  // @ts-ignore
  accountCreationTime: number;
  // @ts-ignore
  accountAcceptedTime: number;

  constructor({
                id,
                name,
                email,
                role,
                projects,
                accessType,
                inviteStatus,
                masterformatCodes,
                latestInvitationExpiry,
                accountCreationTime,
                accountAcceptedTime
              }: ApiUserForOrganizationArgument = {})
  {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.role = role;
    // @ts-ignore
    this.projects = projects;
    // @ts-ignore
    this.accessType = accessType;
    // @ts-ignore
    this.inviteStatus = inviteStatus;
    // @ts-ignore
    this.masterformatCodes = masterformatCodes;
    addInstantGetterAndSetterToApiModel(this, "latestInvitationExpiry", latestInvitationExpiry);
    addInstantGetterAndSetterToApiModel(this, "accountCreationTime", accountCreationTime);
    addInstantGetterAndSetterToApiModel(this, "accountAcceptedTime", accountAcceptedTime);
  }
}

export default ApiUserForOrganization;
