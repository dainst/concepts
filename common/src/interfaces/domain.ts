export interface Domain {
  readonly id: string;
  readonly root: string | null;
  readonly warning?: true;
  readonly subDomains?: Domain[];
}
