export class ApiElementProgress {
  projectId: number;
  elementId: number;
  scanDatasetId: number;
  progress: number;

  constructor(elementProgress: Partial<ApiElementProgress>) {
    // @ts-ignore
    this.projectId = elementProgress.projectId;
    // @ts-ignore
    this.elementId = elementProgress.elementId;
    // @ts-ignore
    this.scanDatasetId = elementProgress.scanDatasetId;
    // @ts-ignore
    this.progress = elementProgress.progress;
  }
}
