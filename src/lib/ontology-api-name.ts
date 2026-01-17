const normalizeWords = (value: string) =>
  value
    .replace(/\[[^\]]*]/g, ' ')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

const capitalize = (value: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : '';

export const toPascalCase = (value: string) => {
  const words = normalizeWords(value);
  return words.map(capitalize).join('');
};

export const toCamelCase = (value: string) => {
  const pascal = toPascalCase(value);
  return pascal ? pascal.charAt(0).toLowerCase() + pascal.slice(1) : '';
};

export const toKebabCase = (value: string) =>
  normalizeWords(value)
    .map((word) => word.toLowerCase())
    .join('-');
