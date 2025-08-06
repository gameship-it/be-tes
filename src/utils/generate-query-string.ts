/* * This utility function generates a query string from an object.
 * It encodes the keys and values to ensure they are URL-safe.
 * @param {object} obj - The object to convert into a query string.
 * @returns {string} - The generated query string.
 */
export function generateQueryString(obj: object) {
  return Object.entries(obj)
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join('&')
}
