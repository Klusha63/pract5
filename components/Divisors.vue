<script setup>
import { ref } from 'vue'

const number = ref('')
const answer = ref('')

function showDivisors(value) {
  const smallDivisors = []
  const largeDivisors = []
  const limit = Math.sqrt(value)

  for (let divisor = 1; divisor <= limit; divisor++) {
    if (value % divisor === 0) {
      const pairedDivisor = value / divisor
      smallDivisors.push(divisor)

      if (divisor !== pairedDivisor) {
        largeDivisors.push(pairedDivisor)
      }
    }
  }

  largeDivisors.reverse()
  answer.value = smallDivisors.concat(largeDivisors).join(', ')
}

function findDivisors(event) {
  const form = event.currentTarget
  const value = Number(number.value)

  if (!form.checkValidity() || value < 1) {
    answer.value = 'Введите целое число больше нуля.'
  } else if (!Number.isSafeInteger(value)) {
    answer.value = 'Слишком большое число.'
  } else {
    showDivisors(value)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="findDivisors">
    <h2>Делители числа</h2>
    <label>
      Положительное целое число
      <input v-model.trim="number" inputmode="numeric" required pattern="\s*\+?\d+\s*">
    </label>
    <button>Найти делители</button>
    <output>{{ answer }}</output>
  </form>
</template>
