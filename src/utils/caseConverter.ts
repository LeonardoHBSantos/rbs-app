type CaseConverter = (key: string) => string;

const snakeToCamel: CaseConverter = (str) => {
  return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
};

const camelToSnake: CaseConverter = (str) => {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
};

function convertCase(obj: any, converter: CaseConverter): any {
  // Se não for um objeto (ou for nulo), retorne o valor como está
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (obj instanceof Date) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => convertCase(item, converter));
  }

  return Object.keys(obj).reduce((acc, key) => {
    const newKey = converter(key);
    const newValue = convertCase(obj[key], converter);
    acc[newKey] = newValue;
    return acc;
  }, {} as any);
}

export function toCamelCase<T>(obj: any): T {
  return convertCase(obj, snakeToCamel) as T;
}

export function toSnakeCase<T>(obj: any): T {
  return convertCase(obj, camelToSnake) as T;
}