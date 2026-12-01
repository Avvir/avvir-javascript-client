import { addInstantGetterAndSetterToApiModel } from "../../mixins";

import type UserRole from "../enums/user_role";
import type { DateLike, ModifyPartial } from "type_aliases";
import { ApiInvitation } from "./api_invitation";
import { ApiUserRole } from "./api_user_role";

export type ApiOrganizationMemberArgument = ModifyPartial<ApiOrganizationMember, {
  accountCreatedAt: DateLike
  accountAcceptedAt: DateLike
}>

export class ApiOrganizationMember {
  id: number;
  name: string;
  email: string;
  legacyRole: UserRole;
  // @ts-ignore
  accountCreatedAt: number;
  // @ts-ignore
  accountAcceptedAt: number;
  invitations: ApiInvitation[];
  userRoles: ApiUserRole[];

  constructor({
                id,
                name,
                email,
                legacyRole,
                accountCreatedAt,
                accountAcceptedAt,
                invitations,
                userRoles
              }: ApiOrganizationMemberArgument = {})
  {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.legacyRole = legacyRole;
    addInstantGetterAndSetterToApiModel(this, "accountCreatedAt", accountCreatedAt);
    addInstantGetterAndSetterToApiModel(this, "accountAcceptedAt", accountAcceptedAt);
    // @ts-ignore
    this.invitations = invitations;
    // @ts-ignore
    this.userRoles = userRoles;
  }
}
