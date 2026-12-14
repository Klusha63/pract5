<script setup>
import { ref } from 'vue'

const number = ref('')
const from = ref('')
const to = ref('')
const answer = ref('')
const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function convert() {
  if (!from.value || !to.value) {
    answer.value = 'Выберите обе системы счисления.'
    return
  }
  const input = number.value.toUpperCase()
  if (!/^[+-]?[0-9A-Z]+$/.test(input)) {
    answer.value = 'Введите целое число.'
    return
  }
  let value = 0n
  for (const char of input.replace(/^[+-]/, '')) {
    const digit = digits.indexOf(char)
    if (digit >= from.value) {
      answer.value = 'Цифра ' + char + ' недопустима в исходной системе.'
      return
    }
    value = value * BigInt(from.value) + BigInt(digit)
  }
  let result = ''
  const base = BigInt(to.value)
  do {
    result = digits[Number(value % base)] + result
    value = value / base
  } while (value > 0n)
  answer.value = input.startsWith('-') && result !== '0' ? '-' + result : result
}
</script>

<template>
  <form @submit.prevent="convert">
    <h2>Перевод между системами счисления</h2>
    <label>Целое число <input v-model.trim="number"></label>
    <label>Из системы
      <select v-model="from">
        <option disabled value="">Выберите основание</option>
        <option>2</option>
        <option>3</option>
        <option>8</option>
        <option>10</option>
        <option>16</option>
      </select>
    </label>
    <label>В систему
      <select v-model="to">
        <option disabled value="">Выберите основание</option>
        <option>2</option>
        <option>3</option>
        <option>8</option>
        <option>10</option>
        <option>16</option>
      </select>
    </label>
    <button>Перевести</button>
    <output>{{ answer }}</output>
  </form>
</template>

