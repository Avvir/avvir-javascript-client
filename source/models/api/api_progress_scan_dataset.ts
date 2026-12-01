import type ApiProgressCategory from "./api_progress_category";

export class ApiProgressScanDataset {
  // @ts-ignore
  id: number;
  // @ts-ignore
  firebaseId: string;
  // @ts-ignore
  scanNumber: number;
  // @ts-ignore
  progressCategories: ApiProgressCategory[];
}

export default ApiProgressScanDataset;
