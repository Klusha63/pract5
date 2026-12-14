<script setup>
import { ref } from 'vue'
import { isCoefficient, solveLinear } from '../equations.js'

const a = ref('')
const b = ref('')
const c = ref('')
const answer = ref('')

function solve() {
  if (![a.value, b.value, c.value].every(isCoefficient)) {
    answer.value = 'Введите числа во все три поля.'
    return
  }
  const A = Number(a.value.replace(',', '.'))
  const B = Number(b.value.replace(',', '.'))
  const C = Number(c.value.replace(',', '.'))
  if (A === 0) {
    answer.value = solveLinear(B, C)
    return
  }
  const product = 4 * A * C
  const d = B * B - product
  const roundingError = Number.EPSILON * Math.max(B * B, Math.abs(product))
  if (!Number.isFinite(d) || !Number.isFinite(2 * A)) {
    answer.value = 'Слишком большие коэффициенты.'
  } else if (Math.abs(d) <= roundingError) {
    answer.value = solveLinear(2 * A, B)
  } else if (d < 0) {
    answer.value = 'Действительных корней нет.'
  } else {
    // Выбираем знак, чтобы при вычитании близких чисел не потерять малый корень.
    const q = -(B + (B >= 0 ? Math.sqrt(d) : -Math.sqrt(d))) / 2
    const x1 = q / A
    const x2 = C / q
    answer.value = Number.isFinite(x1) && Number.isFinite(x2)
      ? 'x₁ = ' + x1 + ', x₂ = ' + x2 : 'Результат слишком велик.'
  }
}
</script>

<template>
  <form @submit.prevent="solve">
    <h2>Квадратное уравнение</h2>
    <p>ax² + bx + c = 0</p>
    <label>a <input v-model.trim="a" inputmode="decimal"></label>
    <label>b <input v-model.trim="b" inputmode="decimal"></label>
    <label>c <input v-model.trim="c" inputmode="decimal"></label>
    <button>Решить</button>
    <output>{{ answer }}</output>
  </form>
</template>
