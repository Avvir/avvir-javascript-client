export class ApiCssContactSummary {
  name: string;
  email: string;

  constructor({ name, email }: Partial<ApiCssContactSummary> = {}) {
    // @ts-ignore
    this.name = name;
    // @ts-ignore
    this.email = email;
  }
}

export default ApiCssContactSummary;