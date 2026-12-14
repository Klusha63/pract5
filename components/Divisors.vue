<script setup>
import { ref } from 'vue'

const number = ref('')
const answer = ref('')

function findDivisors() {
  const n = Number(number.value)
  if (!/^\+?\d+$/.test(number.value) || n < 1) {
    answer.value = 'Введите целое число больше нуля.'
    return
  }
  if (!Number.isSafeInteger(n)) {
    answer.value = 'Слишком большое число.'
    return
  }
  const divisors = []
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      divisors.push(i) 
      if (i !== n / i) divisors.push(n / i)
    }
  }
  divisors.sort((a, b) => a - b)
  answer.value = divisors.join(', ')
}
</script>

<template>
  <form @submit.prevent="findDivisors">
    <h2>Делители числа</h2>
    <label>Положительное целое число <input v-model.trim="number" inputmode="numeric"></label>
    <button>Найти делители</button>
    <output>{{ answer }}</output>
  </form>
</template>
