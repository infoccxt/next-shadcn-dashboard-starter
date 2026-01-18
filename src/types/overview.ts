export type OverviewFeatureCard = {
  id: string;
  titleKey: string;
  descriptionKey: string;
};

export type OverviewOntologyMetric = {
  id: string;
  labelKey: string;
  value: number;
};

export type OverviewOntologyPreview = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  metrics: OverviewOntologyMetric[];
};
