export class ApiCssEligibleUser {
  id: number;
  email: string;
  name: string;

  constructor({ id, email, name }: Partial<ApiCssEligibleUser> = {}) {
    // @ts-ignore
    this.id = id;
    // @ts-ignore
    this.email = email;
    // @ts-ignore
    this.name = name;
  }
}

export default ApiCssEligibleUser;
