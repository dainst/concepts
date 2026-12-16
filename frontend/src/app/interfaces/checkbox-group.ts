export interface CheckboxGroupOption {
  label: string;
  isConceptId?: boolean;
  value: string;
  children?: CheckboxGroupOption[];
}
