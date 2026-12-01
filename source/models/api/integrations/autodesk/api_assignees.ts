
export class ApiAssignees {
  name: string;
  autodeskId: string;

  constructor({ name, autodeskId }: Partial<ApiAssignees> = {}) {
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.autodeskId = autodeskId;
  }
}

export default ApiAssignees;
