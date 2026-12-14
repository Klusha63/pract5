<script setup>
import { ref } from 'vue'
import { isCoefficient, solveLinear } from '../equations.js'

const a = ref('')
const b = ref('')
const answer = ref('')

function solve() {
  if (!isCoefficient(a.value) || !isCoefficient(b.value)) {
    answer.value = 'Введите числа в оба поля.'
    return
  }
  answer.value = solveLinear(Number(a.value.replace(',', '.')), Number(b.value.replace(',', '.')))
}
</script>

<template>
  <form @submit.prevent="solve">
    <h2>Линейное уравнение</h2>
    <p>ax + b = 0</p>
    <label>a <input v-model.trim="a" inputmode="decimal"></label>
    <label>b <input v-model.trim="b" inputmode="decimal"></label>
    <button>Решить</button>
    <output>{{ answer }}</output>
  </form>
</template>
