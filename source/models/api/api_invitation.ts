import type { UserRole } from "../enums";

export class ApiInvitation {
  // @ts-ignore
  resourceName: string;
  // @ts-ignore
  userEmail: string;
  // @ts-ignore
  role: UserRole;
  // @ts-ignore
  token: string;
  // @ts-ignore
  expiry: number;
  // @ts-ignore
  acceptUrl: string;
}

export default ApiInvitation;
