<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { Button } from '@/components/ui/button'
</script>

<template>
  <header>
    <div class="p-4 shadow-md dark:bg-gray-800">
      <nav class="flex h-10 items-center space-x-2">
        <RouterLink to="/" custom v-slot="{ href, navigate, isActive }">
          <Button
            :variant="isActive ? 'default' : 'ghost'"
            :href="href"
            @click="navigate"
            class="text-sm font-medium transition-colors"
          >
            대시보드
          </Button>
        </RouterLink>

        <RouterLink to="/transaction-list" custom v-slot="{ href, navigate, isActive }">
          <Button
            :variant="isActive ? 'default' : 'ghost'"
            :href="href"
            @click="navigate"
            class="text-sm font-medium transition-colors"
          >
            거래 목록
          </Button>
        </RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped></style>
