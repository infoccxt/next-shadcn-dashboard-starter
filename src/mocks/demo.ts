import { Product } from '@/constants/data';
import type { ScenarioKind } from '@/mocks/scenario';
import type { OverviewFeatureCard } from '@/types/overview';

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

const overviewOntologies = [
  {
    id: 'ont-001',
    name: '员工管理本体',
    description: '员工、部门、岗位等核心对象类型',
    objectTypes: 12,
    linkTypes: 24,
    actionTypes: 8
  },
  {
    id: 'ont-002',
    name: '客户关系本体',
    description: '客户、联系人、商机等业务对象',
    objectTypes: 15,
    linkTypes: 28,
    actionTypes: 10
  },
  {
    id: 'ont-003',
    name: '供应链本体',
    description: '供应商、采购、库存等供应链对象',
    objectTypes: 18,
    linkTypes: 32,
    actionTypes: 12
  },
  {
    id: 'ont-004',
    name: '财务管理本体',
    description: '账户、交易、发票等财务对象',
    objectTypes: 10,
    linkTypes: 20,
    actionTypes: 6
  },
  {
    id: 'ont-005',
    name: '项目管理本体',
    description: '项目、任务、里程碑等项目对象',
    objectTypes: 14,
    linkTypes: 26,
    actionTypes: 9
  },
  {
    id: 'ont-006',
    name: '产品管理本体',
    description: '产品、功能、版本等产品对象',
    objectTypes: 11,
    linkTypes: 22,
    actionTypes: 7
  },
  {
    id: 'ont-007',
    name: '销售管理本体',
    description: '订单、报价、合同等销售对象',
    objectTypes: 13,
    linkTypes: 25,
    actionTypes: 8
  },
  {
    id: 'ont-008',
    name: '资产管理本体',
    description: '设备、软件、许可证等资产对象',
    objectTypes: 9,
    linkTypes: 18,
    actionTypes: 5
  }
];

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

export function getOverviewOntologies(kind: ScenarioKind = 'normal'):
  | {
      items: Array<{
        id: string;
        name: string;
        description: string;
        objectTypes: number;
        linkTypes: number;
        actionTypes: number;
      }>;
      total: number;
    }
  | { error: string } {
  if (kind === 'error') {
    return { error: 'Failed to load ontologies.' };
  }
  if (kind === 'empty') {
    return { items: [], total: 0 };
  }
  return { items: overviewOntologies, total: overviewOntologies.length };
}
