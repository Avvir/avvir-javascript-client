import type ApiProjectWorkPackage from "./api_project_work_package";

export class ApiTeamMember {
  id?: number;
  name: string;
  userOrganization: string;
  email: string;
  role: string;
  masterformats?: string[];
  vendor?: ApiProjectWorkPackage;

  constructor({ id, name, userOrganization, email, role, masterformats, vendor }: Partial<ApiTeamMember> = {}) {
    this.id = id;
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.userOrganization = userOrganization;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.role = role;
    this.masterformats = masterformats;
    this.vendor = vendor;
  }
}

export default ApiTeamMember;
