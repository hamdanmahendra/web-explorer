<template>
  <div class="flex flex-col h-screen">
    <ExplorerHeader />

    <div class="flex flex-1 overflow-hidden">
      <NavigationPane />

      <main class="flex flex-1 flex-col overflow-hidden">
        <ContentArea />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useExplorerStore } from './composables/useExplorerStore'
import ExplorerHeader from './components/ExplorerHeader.vue'
import NavigationPane from './components/NavigationPane.vue'
import ContentArea from './components/ContentArea.vue'

const { initExplorer } = useExplorerStore()

onMounted(() => {
  initExplorer()
})
</script>
