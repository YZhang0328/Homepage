export interface MethodReference {
  label: string;
  url: string;
}

export interface ModellingMethod {
  id: string;
  title: string;
  construction: string;
  tradingUse: string;
  boundary?: string;
  equation?: string;
  references: MethodReference[];
}

export interface ModellingStage {
  id: string;
  label: string;
  summary: string;
  methods: ModellingMethod[];
}
