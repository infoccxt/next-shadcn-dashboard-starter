import type { ScenarioKind } from '@/mocks/scenario';
import { getPropertiesByObjectTypeId } from './properties';
import { isoDays } from './_shared';

export type ObjectInstance = Record<string, string | number | boolean>;

function generateSampleValue(
  dataType: string,
  propertyName: string,
  index: number
): string | number | boolean {
  switch (dataType) {
    case 'String':
      if (propertyName.includes('id') || propertyName.includes('ID'))
        return `ID-${1000 + index}`;
      if (propertyName.includes('name') || propertyName.includes('名称'))
        return `示例${propertyName}${index + 1}`;
      if (propertyName.includes('address') || propertyName.includes('地址'))
        return `北京市朝阳区示例路${index + 1}号`;
      if (propertyName.includes('city') || propertyName.includes('城市'))
        return ['北京', '上海', '深圳', '广州'][index % 4];
      if (propertyName.includes('province') || propertyName.includes('省份'))
        return ['北京市', '上海市', '广东省', '浙江省'][index % 4];
      if (propertyName.includes('operator') || propertyName.includes('运营商'))
        return ['中国电信', '中国联通', '中国移动'][index % 3];
      if (propertyName.includes('owner') || propertyName.includes('负责人'))
        return ['张三', '李四', '王五', '赵六'][index % 4];
      if (propertyName.includes('status') || propertyName.includes('状态'))
        return ['运行中', '维护中', '已停用'][index % 3];
      if (
        propertyName.includes('ip') ||
        propertyName.toLowerCase().includes('ip')
      )
        return `192.168.${index % 255}.${(index * 10) % 255}`;
      return `${propertyName}-${index + 1}`;

    case 'Integer':
      if (propertyName.includes('count') || propertyName.includes('数量'))
        return 10 + index * 5;
      if (propertyName.includes('port') || propertyName.includes('端口'))
        return 8000 + index;
      return 100 + index * 10;

    case 'Double':
      if (propertyName.includes('usage') || propertyName.includes('使用率'))
        return Math.round((30 + index * 5) * 100) / 100;
      if (propertyName.includes('temperature') || propertyName.includes('温度'))
        return Math.round((18 + index * 2) * 10) / 10;
      if (propertyName.includes('humidity') || propertyName.includes('湿度'))
        return Math.round((40 + index * 5) * 10) / 10;
      return Math.round((50.5 + index * 10.3) * 100) / 100;

    case 'Boolean':
      return index % 2 === 0;

    case 'Date':
      return new Date(2024, 0, 1 + index).toISOString().split('T')[0];

    case 'Timestamp':
      return isoDays(index + 1, 10, 30, 0);

    default:
      return `值${index + 1}`;
  }
}

export function getObjectInstancesByType(
  objectTypeId: string,
  kind: ScenarioKind = 'normal',
  count: number = 5
) {
  if (kind === 'error') {
    return { error: { message: 'Failed to load object instances.' } };
  }

  const { items: properties } = getPropertiesByObjectTypeId(objectTypeId);

  if (!properties || properties.length === 0 || kind === 'empty') {
    return { items: [] as ObjectInstance[], total: 0 };
  }

  const instances: ObjectInstance[] = Array.from({ length: count }, (_, i) => {
    const instance: ObjectInstance = {};

    properties.forEach((prop) => {
      instance[prop.apiName] = generateSampleValue(
        prop.dataType,
        prop.apiName,
        i
      );
    });

    return instance;
  });

  return { items: instances, total: instances.length };
}
