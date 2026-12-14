export function solveLinear(a, b) {
  if (a === 0) return b === 0 ? 'Подходит любое число.' : 'Решений нет.'
  const x = -b / a
  return Number.isFinite(x) ? 'x = ' + x : 'Результат слишком велик.'
}

export function isCoefficient(value) {
  return typeof value === 'string' && /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(value)
    && Number.isFinite(Number(value.replace(',', '.')))
}
