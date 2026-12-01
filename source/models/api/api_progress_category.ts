import type { UniformatId } from "uniformat";

export class ApiProgressCategory {
  // @ts-ignore
  uniformatId: UniformatId;
  // @ts-ignore
  total: number;
  // @ts-ignore
  built: number;
  // @ts-ignore
  label: string;
  subCategories?: ApiProgressCategory[];
}

export default ApiProgressCategory;
