export class ApiProjectProgressSummary {
  // null once fetched means the project has no QA/QC-verified data yet (empty state).
  // @ts-ignore
  built: number | null;
  // @ts-ignore
  latestBuiltAt: number | null;
  // @ts-ignore
  latestFixedAt: number | null;
  // @ts-ignore
  latestScanDate: number | null;
  // @ts-ignore
  latestAnalysisCompletedAt: number | null;
  // @ts-ignore
  latestDeviationChangedAt: number | null;
  // @ts-ignore
  latestUpdatedAt: number | null;
  // when the QA/QC-approved donut data last changed (feature-flagged donut "last updated").
  // @ts-ignore
  approvedUpdatedAt: number | null;
}

export default ApiProjectProgressSummary;
