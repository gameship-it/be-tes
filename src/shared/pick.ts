//obj -> {page, limit, sortBy, sortOrder}: req.query
// keys -> ['page', 'limit', 'sortBy', 'sortOrder'];

/**
 * Picks specified keys from an object and returns a new object containing only those keys.
 * @param obj - The source object from which to pick properties.
 * @param keys - An array of keys to pick from the source object.
 * @returns A new object containing only the specified keys and their values.
 */
const pick = <T extends Record<string, unknown>, k extends keyof T>(
  obj: T,
  keys: k[],
) => {
  const finalObj: Partial<T> = {}

  for (const key of keys) {
    if (obj && Object.hasOwnProperty.call(obj, key)) {
      finalObj[key] = obj[key]
    }
  }

  return finalObj
}

export default pick
