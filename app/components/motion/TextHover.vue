<script setup lang="ts">
import { motion, easeOut, easeInOut } from 'motion-v'

const props = defineProps<{
  text: string
}>()

const animatingElements = ref(0) 
const isAnimating = computed(() => animatingElements.value > 0)

function getDelay(i: number, j: number): number {
  const idx = props.text.split(' ').slice(0, i).join(' ').length + j
  return Math.min(props.text.length / 50, 0.2) * easeOut(idx / props.text.length)
}
</script>

<template>
  <motion.span
    :animate="isAnimating ? 'hovered' : 'initial'"
    initial="initial"
    class="inline-block"
    while-hover="hovered"
  > 
    <span class="inline-block overflow-hidden" v-for="(word, i) in text.split(' ')" :key="i">
      <motion.span 
        v-for="(char, j) in word.split('')" 
        @animation-start="animatingElements += 1"
        @animation-complete="animatingElements -= 1"
        :data-char="char"
        :key="j"
        class="relative inline-block before:content-[attr(data-char)] before:absolute before:inset-0 before:-translate-y-full"
        :variants="{ 
          hovered: { y: '100%', transition: { duration: 0.2, ease: easeInOut, delay: getDelay(i, j) } }, 
          initial: { y: '0%', transition: { duration: 0 } } 
        }"
      >
        {{ char === ' ' ? ' ' : char }}
      </motion.span>
      <span>&nbsp;</span>
    </span>
  </motion.span>
</template>
