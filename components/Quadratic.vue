<script setup>
import { ref } from 'vue'

const a = ref('')
const b = ref('')
const c = ref('')
const answer = ref('')

function solveLinear(a, b, answer) {
  if (a === 0 && b === 0) {
    answer.value = 'Подходит любое число.'
  } else if (a === 0) {
    answer.value = 'Решений нет.'
  } else {
    const x = -b / a

    if (Number.isFinite(x)) {
      answer.value = 'x = ' + x
    } else {
      answer.value = 'Результат слишком велик.'
    }
  }
}

function solveQuadratic(coefficientA, coefficientB, coefficientC) {
  const squaredB = coefficientB * coefficientB
  const product = 4 * coefficientA * coefficientC
  const discriminant = squaredB - product
  const roundingError = Number.EPSILON * Math.max(squaredB, Math.abs(product))

  if (coefficientA === 0) {
    solveLinear(coefficientB, coefficientC, answer)
  } else if (!Number.isFinite(discriminant) || !Number.isFinite(2 * coefficientA)) {
    answer.value = 'Слишком большие коэффициенты.'
  } else if (Math.abs(discriminant) <= roundingError) {
    solveLinear(2 * coefficientA, coefficientB, answer)
  } else if (discriminant < 0) {
    answer.value = 'Действительных корней нет.'
  } else {
    let squareRoot = Math.sqrt(discriminant)

    // Выбираем знак корня, чтобы не вычитать близкие числа.
    if (coefficientB < 0) {
      squareRoot = -squareRoot
    }

    const q = -(coefficientB + squareRoot) / 2
    const x1 = q / coefficientA
    const x2 = coefficientC / q

    if (Number.isFinite(x1) && Number.isFinite(x2)) {
      answer.value = 'x₁ = ' + x1 + ', x₂ = ' + x2
    } else {
      answer.value = 'Результат слишком велик.'
    }
  }
}

function solve(event) {
  const form = event.currentTarget
  const coefficientA = Number(a.value.replace(',', '.'))
  const coefficientB = Number(b.value.replace(',', '.'))
  const coefficientC = Number(c.value.replace(',', '.'))

  if (!form.checkValidity()
    || !Number.isFinite(coefficientA)
    || !Number.isFinite(coefficientB)
    || !Number.isFinite(coefficientC)) {
    answer.value = 'Введите числа во все три поля.'
  } else {
    solveQuadratic(coefficientA, coefficientB, coefficientC)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="solve">
    <h2>Квадратное уравнение</h2>
    <p>ax² + bx + c = 0</p>
    <label>
      a
      <input v-model.trim="a" inputmode="decimal" required pattern="\s*[+\-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)\s*">
    </label>
    <label>
      b
      <input v-model.trim="b" inputmode="decimal" required pattern="\s*[+\-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)\s*">
    </label>
    <label>
      c
      <input v-model.trim="c" inputmode="decimal" required pattern="\s*[+\-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)\s*">
    </label>
    <button>Решить</button>
    <output>{{ answer }}</output>
  </form>
</template>
