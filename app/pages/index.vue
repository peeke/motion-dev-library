<template>
  <div class="container max-w-[66ch]! py-16">
    <h1 class="mb-12">Motion Dev Library</h1>

    <nav class="" aria-label="Page index">
      <ul class="space-y-2">
        <li v-for="page in pages" :key="page.path">
          <NuxtLink :to="page.path" class="page-link text-4xl">
            <MotionTextHover :text="page.name" />
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { usePages } from '~/composables/usePages'

const pages = usePages()
</script>
