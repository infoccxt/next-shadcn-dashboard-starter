import { Product } from '@/constants/data';
import type { ScenarioKind } from '@/mocks/scenario';
import type {
  OverviewFeatureCard,
  OverviewOntologyPreview
} from '@/types/overview';

type Activity = {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  status: 'success' | 'warning' | 'info';
};

type RelatedItem = {
  id: string;
  name: string;
  relation: string;
  category: string;
  status: 'active' | 'draft' | 'archived';
};

export type DemoProduct = Product;
export type ProductActivityItem = Activity;
export type ProductRelatedItem = RelatedItem;

const categories = ['electronics', 'furniture', 'home', 'beauty'] as const;
const nameSeeds = [
  'Wireless Headphones',
  'Standing Desk',
  'Smart Lamp',
  'Ergonomic Chair',
  'USB-C Hub',
  '4K Monitor',
  'Mechanical Keyboard',
  'Portable SSD',
  'Smart Mug',
  'Noise-cancelling Earbuds',
  'Desk Organizer',
  'Webcam',
  'Phone Stand',
  'Bluetooth Speaker',
  'Air Purifier'
];

const baseProducts: Product[] = Array.from({ length: 48 }).map((_, idx) => {
  const id = idx + 1;
  const category = categories[idx % categories.length];
  const name = nameSeeds[idx % nameSeeds.length];

  const created = new Date(Date.UTC(2024, 0, 1 + (idx % 28), 8, 0, 0));
  const updated = new Date(Date.UTC(2024, 11, 1 + (idx % 28), 9, 0, 0));

  return {
    id,
    name: `${name} ${id}`,
    description: `Template product used for list/detail patterns. (${category})`,
    price: 29 + (idx % 10) * 25 + (category === 'furniture' ? 200 : 0),
    category,
    photo_url: '/vercel.svg',
    created_at: created.toISOString(),
    updated_at: updated.toISOString()
  };
});

export function getProductsScenario(kind: ScenarioKind) {
  if (kind === 'error') {
    return { error: { message: 'Failed to load products (mock scenario).' } };
  }

  if (kind === 'empty') {
    return { products: [] as Product[] };
  }

  return { products: baseProducts };
}

export const demoProducts = baseProducts;

export function getProductById(id: number, kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load product.' } };
  }
  if (kind === 'empty') {
    return { product: null };
  }
  const product = baseProducts.find((p) => p.id === id) ?? null;
  return { product };
}

const baseActivities: Activity[] = [
  {
    id: 'act-1',
    action: 'Price updated to $199',
    actor: 'Finance Bot',
    timestamp: '2024-12-06T10:00:00.000Z',
    status: 'success'
  },
  {
    id: 'act-2',
    action: 'Category changed to Electronics',
    actor: 'Admin',
    timestamp: '2024-12-05T15:30:00.000Z',
    status: 'info'
  },
  {
    id: 'act-3',
    action: 'Description edited',
    actor: 'Product Manager',
    timestamp: '2024-12-04T12:10:00.000Z',
    status: 'warning'
  }
];

const baseRelated: RelatedItem[] = [
  {
    id: 'rel-1',
    name: 'USB-C Hub',
    relation: 'Accessory',
    category: 'electronics',
    status: 'active'
  },
  {
    id: 'rel-2',
    name: 'Ergonomic Chair',
    relation: 'Bundle',
    category: 'furniture',
    status: 'draft'
  },
  {
    id: 'rel-3',
    name: 'Portable SSD',
    relation: 'Accessory',
    category: 'electronics',
    status: 'archived'
  }
];

export function getProductActivity(id: number, kind: ScenarioKind = 'normal') {
  if (kind === 'error')
    return { error: { message: 'Failed to load activity.' } };
  if (kind === 'empty') return { activity: [] as Activity[] };
  return {
    activity: baseActivities.map((a, idx) => ({
      ...a,
      id: `${a.id}-${id}-${idx}`
    }))
  };
}

export function getProductRelated(id: number, kind: ScenarioKind = 'normal') {
  if (kind === 'error')
    return { error: { message: 'Failed to load related items.' } };
  if (kind === 'empty') return { related: [] as RelatedItem[] };
  return {
    related: baseRelated.map((r, idx) => ({ ...r, id: `${r.id}-${id}-${idx}` }))
  };
}

const OVERVIEW_FEATURE_IDS = {
  CONNECT: 'ovf-001',
  SPACE: 'ovf-002',
  OBJECT_TYPES: 'ovf-003',
  LINK_TYPES: 'ovf-004',
  ACTION_TYPES: 'ovf-005'
} as const;

const OVERVIEW_METRIC_IDS = {
  OBJECT_TYPES: 'ovm-001',
  LINK_TYPES: 'ovm-002',
  ACTION_TYPES: 'ovm-003',
  PROPERTIES: 'ovm-004'
} as const;

const overviewFeatureCards: OverviewFeatureCard[] = [
  {
    id: OVERVIEW_FEATURE_IDS.CONNECT,
    titleKey: 'templates.overview.features.connect.title',
    descriptionKey: 'templates.overview.features.connect.description'
  },
  {
    id: OVERVIEW_FEATURE_IDS.SPACE,
    titleKey: 'templates.overview.features.space.title',
    descriptionKey: 'templates.overview.features.space.description'
  },
  {
    id: OVERVIEW_FEATURE_IDS.OBJECT_TYPES,
    titleKey: 'templates.overview.features.objectTypes.title',
    descriptionKey: 'templates.overview.features.objectTypes.description'
  },
  {
    id: OVERVIEW_FEATURE_IDS.LINK_TYPES,
    titleKey: 'templates.overview.features.linkTypes.title',
    descriptionKey: 'templates.overview.features.linkTypes.description'
  },
  {
    id: OVERVIEW_FEATURE_IDS.ACTION_TYPES,
    titleKey: 'templates.overview.features.actionTypes.title',
    descriptionKey: 'templates.overview.features.actionTypes.description'
  }
];

const overviewOntologyPreview: OverviewOntologyPreview = {
  id: 'ovp-001',
  titleKey: 'templates.overview.ontologyPreview.title',
  descriptionKey: 'templates.overview.ontologyPreview.description',
  metrics: [
    {
      id: OVERVIEW_METRIC_IDS.OBJECT_TYPES,
      labelKey: 'templates.overview.ontologyPreview.metrics.objectTypes',
      value: 28
    },
    {
      id: OVERVIEW_METRIC_IDS.LINK_TYPES,
      labelKey: 'templates.overview.ontologyPreview.metrics.linkTypes',
      value: 64
    },
    {
      id: OVERVIEW_METRIC_IDS.ACTION_TYPES,
      labelKey: 'templates.overview.ontologyPreview.metrics.actionTypes',
      value: 12
    },
    {
      id: OVERVIEW_METRIC_IDS.PROPERTIES,
      labelKey: 'templates.overview.ontologyPreview.metrics.properties',
      value: 136
    }
  ]
};

export function getOverviewFeatureCards(kind: ScenarioKind = 'normal'):
  | {
      items: OverviewFeatureCard[];
      total: number;
    }
  | { error: string } {
  if (kind === 'error') {
    return { error: 'Failed to load overview feature cards.' };
  }
  if (kind === 'empty') {
    return { items: [], total: 0 };
  }
  return { items: overviewFeatureCards, total: overviewFeatureCards.length };
}

export function getOverviewOntologyPreview(
  kind: ScenarioKind = 'normal'
): { item: OverviewOntologyPreview | null } | { error: string } {
  if (kind === 'error') {
    return { error: 'Failed to load overview ontology preview.' };
  }
  if (kind === 'empty') {
    return { item: null };
  }
  return { item: overviewOntologyPreview };
}
