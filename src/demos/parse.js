// "nom, son" qatorlarini o‘qiydi; xato qatorlar sababi bilan qaytadi
export const MAX_ROWS = 24

export function parse(text) {
  const rows = []
  const errors = []
  let header = null
  let first = true

  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return
    const n = i + 1
    const separator = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ','
    const parts = line.split(separator).map((s) => s.trim())
    const isFirst = first
    first = false

    if (parts.length !== 2) return errors.push(`${n}-qator: “nom${separator === '\t' ? ' [tab] ' : separator + ' '}son” ko‘rinishida ikkita qiymat bo‘lsin`)
    const [label, raw] = parts
    // birinchi qatorning ikkinchi ustunida raqam bo‘lmasa — bu sarlavha
    if (isFirst && label && raw && !/\d/.test(raw)) {
      header = [label, raw]
      return
    }
    if (!label) return errors.push(`${n}-qator: nom yozilmagan`)

    let number = raw.replace(/\s/g, '')
    if (separator !== ',') number = number.replace(',', '.')
    if (!/^-?\d+(\.\d+)?$/.test(number)) return errors.push(`${n}-qator: “${raw.slice(0, 20)}” — son emas`)
    const value = Number(number)
    if (Math.abs(value) > 1e12) return errors.push(`${n}-qator: son juda katta`)
    if (rows.length === MAX_ROWS) return errors.push(`${n}-qator: ko‘pi bilan ${MAX_ROWS} ta qator chiziladi`)
    rows.push({ label: label.slice(0, 30), value })
  })

  return { rows, errors, header }
}
