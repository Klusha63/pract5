<script setup>
import { ref } from 'vue'

const number = ref('')
const from = ref('')
const to = ref('')
const answer = ref('')
const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function convertNumber(input, sourceBase, targetBase) {
  let characters = input
  if (input.startsWith('-') || input.startsWith('+')) {
    characters = input.slice(1)
  }

  let invalidDigit = ''

  for (const char of characters) {
    if (invalidDigit === '' && digits.indexOf(char) >= sourceBase) {
      invalidDigit = char
    }
  }

  if (invalidDigit) {
    answer.value = 'Цифра ' + invalidDigit + ' недопустима в исходной системе.'
  } else {
    const inputBase = BigInt(sourceBase)
    const outputBase = BigInt(targetBase)
    let value = 0n

    for (const char of characters) {
      const digitValue = BigInt(digits.indexOf(char))
      value = value * inputBase + digitValue
    }

    let result = ''
    do {
      const remainder = Number(value % outputBase)
      result = digits[remainder] + result
      value /= outputBase
    } while (value > 0n)

    if (input.startsWith('-') && result !== '0') {
      result = '-' + result
    }

    answer.value = result
  }
}

function convert(event) {
  const form = event.currentTarget

  if (!from.value || !to.value) {
    answer.value = 'Выберите обе системы счисления.'
  } else if (!form.checkValidity()) {
    answer.value = 'Введите целое число.'
  } else {
    const input = number.value.toUpperCase()
    const sourceBase = Number(from.value)
    const targetBase = Number(to.value)
    convertNumber(input, sourceBase, targetBase)
  }
}
</script>

<template>
  <form novalidate @submit.prevent="convert">
    <h2>Перевод между системами счисления</h2>
    <label>
      Целое число
      <input v-model.trim="number" required pattern="\s*[+\-]?[0-9A-Za-z]+\s*">
    </label>
    <label>
      Из системы
      <select v-model="from">
        <option disabled value="">Выберите основание</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
        <option>6</option>
        <option>7</option>
        <option>8</option>
        <option>9</option>
        <option>10</option>
      </select>
    </label>
    <label>
      В систему
      <select v-model="to">
        <option disabled value="">Выберите основание</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
        <option>6</option>
        <option>7</option>
        <option>8</option>
        <option>9</option>
        <option>10</option>
      </select>
    </label>
    <button>Перевести</button>
    <output>{{ answer }}</output>
  </form>
</template>
