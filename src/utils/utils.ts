export function FormatDate(dateToFormat: string) {
  const date = GetDate(dateToFormat)

  if (date.length > 0) {
    const dateToFormatInReturn = new Date(date)

    const day = dateToFormatInReturn.getDate()
    const month = dateToFormatInReturn.getMonth() + 1
    const year = dateToFormatInReturn.getFullYear()

    return `${day}. ${month}. ${year}`
  }

  return ''
}

function GetDate(date: string) {
  if (date == null || date === '') {
    return ''
  }

  const split = date.split('T')

  if (split.length > 0) {
    return split[0]
  }

  return ''
}

// Splits a recipe story into its first sentence and the rest
export function SplitIntro(description: string) {
  const text = description.trim()
  const sentence = text.match(/^[\s\S]*?[.!?](?=\s+[\p{Lu}"„])/u)?.[0] ?? text

  return sentence.length <= 240 ? { intro: sentence, rest: text.slice(sentence.length).trim() } : { intro: '', rest: text }
}

// 1 recept, 2 recepty, 5 receptov
export function FormatRecipeCount(count: number) {
  if (count === 1) return '1 recept'
  return count >= 2 && count <= 4 ? `${count} recepty` : `${count} receptov`
}
