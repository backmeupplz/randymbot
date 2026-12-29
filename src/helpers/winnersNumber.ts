/**
 * Parsing the number of winners for the `/number` command and its keyboard.
 * Only a plain positive integer is accepted: `+value` alone would also
 * accept fractions (`2.5`), exponents (`1e3`) and hex (`0x10`), none of
 * which is a valid winner count.
 * @param value Raw value from the command text or callback data
 * @returns the number of winners, or undefined if it is not valid
 */
export function parseWinnersNumber(
  value: string | undefined
): number | undefined {
  if (!value || !/^\d+$/.test(value)) {
    return undefined
  }
  const number = Number(value)
  return number > 0 && number < 10000000 ? number : undefined
}

/**
 * Extracting the number of winners from a `/number` command message.
 * In groups Telegram appends the bot username (`/number@randymbot 3`),
 * so the value is the second word, not a fixed offset into the text.
 * @param text Full message text
 * @returns the number of winners, or undefined if absent or invalid
 */
export function winnersNumberFromCommand(
  text: string
): number | undefined {
  return parseWinnersNumber(text.split(/\s+/)[1])
}
