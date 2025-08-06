/**
 * @summary Decrypt encoded text
 * @param {string} encoded
 * @param {string} [salt='12']
 * @returns {string}
 * */
export const decrypt = (encoded: string, salt: string = '12') => {
  const textToChars = (text: string) => text.split('').map(c => c.charCodeAt(0))
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const applySaltToChar = (code: any) =>
    textToChars(salt).reduce((a, b) => a ^ b, code)
  return encoded
    .match(/.{1,2}/g)
    ?.map(hex => parseInt(hex, 16))
    .map(applySaltToChar)
    .map(charCode => String.fromCharCode(charCode))
    .join('')
}

/**
 * @summary Encrypt encoded text
 * @param {string} text
 * @param {string} [salt='12']
 * @returns {string}
 * */
export const encrypt = (text: string, salt = '12') => {
  const textToChars = (text: string) => text.split('').map(c => c.charCodeAt(0))
  const byteHex = (n: string) => ('0' + Number(n).toString(16)).substr(-2)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const applySaltToChar = (code: any) =>
    textToChars(salt).reduce((a, b) => a ^ b, code)

  return text
    .split('')
    .map(textToChars)
    .map(applySaltToChar)
    .map(byteHex)
    .join('')
}
