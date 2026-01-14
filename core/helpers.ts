const objToString = Object.prototype.toString;
const hasOwnProperty = Object.prototype.hasOwnProperty;

/**
 * Check if the value is an object.
 */
export const isObject = (value: unknown): boolean => {
  const type = typeof value;

  return value != null && (type === "object" || type === "function");
};

/**
 * Check if the value is a symbol.
 */
export const isSymbol = (value: unknown): boolean => {
  return (
    typeof value === "symbol" ||
    (typeof value === "object" && objToString.call(value) === "[object Symbol]")
  );
};

/**
 * Check if the value is a function.
 */
export const isFunction = (value: unknown): boolean => {
  return isObject(value) && objToString.call(value) === "[object Function]";
};

/**
 * For each the collection.
 */
export const each = <T>(
  collection: T | T[] | null | undefined,
  iterator: (item: T, i: string | number | symbol, collection: T | T[] | null | undefined) => void
): void => {
  if (Array.isArray(collection)) {
    collection.forEach(iterator);

    return;
  }

  Object.keys(collection).forEach((key) => iterator(collection[key], key, collection));
};

/**
 * Reduce the collection to a single value.
 */
export const reduce = <T, TResult>(
  collection: T | T[] | null | undefined,
  iterator: (
    carry: TResult,
    item: T,
    i: string | number | symbol,
    collection: T | T[] | null | undefined
  ) => TResult,
  carry: TResult
): TResult => {
  if (Array.isArray(collection)) {
    return collection.reduce(iterator, carry);
  }

  Object.keys(collection).forEach((key) => {
    carry = iterator(carry, collection[key], key, collection);
  });

  return carry;
};

/**
 * Invert the keys and values of an object.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const invert = <T = any>(obj: T, multiValue: boolean = false): T => {
  const props = Object.keys(obj);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result: any = {};
  let index = -1;

  while (++index < props.length) {
    const key = props[index];
    const value = obj[key];

    if (multiValue && hasOwnProperty.call(result, value)) {
      result[value].push(key);
    } else {
      result[value] = [key];
    }
  }

  return result;
};
