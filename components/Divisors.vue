<script setup>
import { ref } from 'vue'

const number = ref('')
const answer = ref('')

function showPrimeFactors(value) {
  const factors = []
  let remainder = value

  for (let divisor = 2; divisor * divisor <= remainder; divisor++) {
    while (remainder % divisor === 0) {
      factors.push(divisor)
      remainder = remainder / divisor
    }
  }

  if (remainder > 1) {
    factors.push(remainder)
  }

  answer.value = factors.join(', ')
}

function factorize(event) {
  const form = event.currentTarget
  const value = Number(number.value)

  if (!form.checkValidity() || value < 1) {
    answer.value = 'Введите целое число больше нуля.'
  } else if (!Number.isSafeInteger(value)) {
    answer.value = 'Слишком большое число.'
  } else if (value === 1) {
    answer.value = 'У числа 1 нет простых множителей.'
  } else {
    showPrimeFactors(value)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="factorize">
    <h2>Простые множители числа</h2>
    <label>
      Положительное целое число
      <input v-model.trim="number" inputmode="numeric" required pattern="\s*\+?\d+\s*">
    </label>
    <button>Разложить</button>
    <output>{{ answer }}</output>
  </form>
</template>
