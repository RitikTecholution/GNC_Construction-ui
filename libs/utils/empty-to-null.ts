
export function replaceEmptyStringWithNull(obj: any): any {
    if (Array.isArray(obj)) {
      return obj.map(replaceEmptyStringWithNull);
    }
  
    if (obj !== null && typeof obj === "object") {
      return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => [key, replaceEmptyStringWithNull(value)])
      );
    }
  
    return obj === "" ? null : obj;
  }