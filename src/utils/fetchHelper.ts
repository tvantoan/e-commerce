const safeParse = (val: any) => {
  if (typeof val === "string" && (val.startsWith("[") || val.startsWith("{"))) {
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  }
  return val;
};

export const transformData = (data: any): any => {
  if (Array.isArray(data)) {
    return data.map(transformData);
  }

  if (data !== null && typeof data === "object") {
    const result: any = {};
    for (const key in data) {
      result[key] = transformData(safeParse(data[key]));
    }
    return result;
  }

  return safeParse(data);
};
