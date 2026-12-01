import type {UserRoleType} from "../enums";

export class ApiUserProject {
  projectId: number;
  projectName: string;
  role: UserRoleType;
  organizationFirebaseId: string;
  projectFirebaseId: string;

  constructor({
                projectId,
                projectName,
                role,
                organizationFirebaseId,
                projectFirebaseId
              }: Partial<ApiUserProject> = {}) {
    // @ts-ignore
    this.projectId = projectId;
    // @ts-ignore
    this.projectName = projectName;
    // @ts-ignore
    this.role = role;
    // @ts-ignore
    this.organizationFirebaseId = organizationFirebaseId;
    // @ts-ignore
    this.projectFirebaseId = projectFirebaseId;
  }
}

export default ApiUserProject;
