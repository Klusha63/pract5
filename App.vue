<script setup>
import { ref } from 'vue'
import Linear from './components/Linear.vue'
import Quadratic from './components/Quadratic.vue'
import Divisors from './components/Divisors.vue'
import Bases from './components/Bases.vue'

const page = ref(1)
</script>

<template>
  <main>
    <h1>Практическая работа №1</h1>
    <nav>
      <button :aria-pressed="page === 1" @click="page = 1">
        <span class="full">Линейное уравнение</span>
        <span class="short">Линейное</span>
      </button>
      <button :aria-pressed="page === 2" @click="page = 2">
        <span class="full">Квадратное уравнение</span>
        <span class="short">Квадратное</span>
      </button>
      <button :aria-pressed="page === 3" @click="page = 3">
        <span class="full">Делители числа</span>
        <span class="short">Делители</span>
      </button>
      <button :aria-pressed="page === 4" @click="page = 4">
        <span class="full">Системы счисления</span>
        <span class="short">Системы</span>
      </button>
    </nav>
    <Linear v-if="page === 1" />
    <Quadratic v-else-if="page === 2" />
    <Divisors v-else-if="page === 3" />
    <Bases v-else />
  </main>
</template>
