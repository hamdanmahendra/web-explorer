<template>
  <div class="explorer-wrapper">
    
    <ExplorerHeader />

    <div class="explorer-body">
      <NavigationPane class="pane-left" />

      <ContentArea class="pane-center" />

      <DetailsPane class="pane-right" />
    </div>

  </div>
</template>

<script setup lang="ts">
import ExplorerHeader from './ExplorerHeader.vue'
import NavigationPane from './NavigationPane.vue'
import ContentArea from './ContentArea.vue'
import DetailsPane from './DetailsPane.vue'
</script>

<style scoped>
.explorer-wrapper {
  width: 100%;
  height: 100vh;
  background: #020617;
  display: flex;
  flex-direction: column;
}

.explorer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.pane-left {
  width: 240px;
  background: #111827;
  color: #e5e7eb;
  border-right: 1px solid #1f2937;
}

.pane-center {
  flex: 1;
  background: #0f172a;
  color: white;
  padding: 20px;
  overflow-y: auto;
}

.pane-right {
  width: 300px;
  background: #1e293b;
  border-left: 1px solid #0f172a;
  color: white;
}
</style>
