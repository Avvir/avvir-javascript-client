import type UserRole from "../enums/user_role";
import addInstantGetterAndSetterToApiModel from "../../mixins/add_instant_getter_and_setter_to_api_model";
import {DateLike} from "type_aliases";

export class ApiUser {
  name: string;
  userOrganization: string;
  email: string;
  role: UserRole;
  projectId: string;
  userId: number;
  // @ts-ignore
  createdAt: DateLike;

  constructor({
    name,
    userOrganization,
    email,
    role,
    projectId,
    userId,
    createdAt,
  }: Partial<ApiUser> = {}) {
    addInstantGetterAndSetterToApiModel(this, "createdAt", createdAt);
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.userOrganization = userOrganization;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.role = role;
    // @ts-ignore
    this.projectId = projectId;
    // @ts-ignore
    this.userId = userId;
  }
}

export default ApiUser;
