<script setup>
import { ref } from 'vue'

const a = ref('')
const b = ref('')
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

function solve(event) {
  const form = event.currentTarget
  const coefficientA = Number(a.value.replace(',', '.'))
  const coefficientB = Number(b.value.replace(',', '.'))

  if (!form.checkValidity() || !Number.isFinite(coefficientA) || !Number.isFinite(coefficientB)) {
    answer.value = 'Введите числа в оба поля.'
  } else {
    solveLinear(coefficientA, coefficientB, answer)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="solve">
    <h2>Линейное уравнение</h2>
    <p>ax + b = 0</p>
    <label>
      a
      <input v-model.trim="a" inputmode="decimal" required pattern="\s*[+\-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)\s*">
    </label>
    <label>
      b
      <input v-model.trim="b" inputmode="decimal" required pattern="\s*[+\-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)\s*">
    </label>
    <button>Решить</button>
    <output>{{ answer }}</output>
  </form>
</template>
