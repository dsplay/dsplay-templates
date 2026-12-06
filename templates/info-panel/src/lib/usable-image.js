/**
 * The address of an image variable, or '' when the media has none. An image the media does not set can reach the template as
 * an address ending in `/null` (the player builds one per image variable) or as the word itself, and the template would
 * reserve room for a logo that is not there.
 * @param {unknown} value
 * @returns {string}
 */
export default function usableImage(value) {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  if (!text || /(^|\/)(null|undefined)(\?.*)?$/i.test(text)) return '';
  return text;
}
