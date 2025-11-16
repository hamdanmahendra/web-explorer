<template>
  <div class="file">
    <div class="icon">📄</div>
    <div class="label">{{ name }}</div>
    <div class="small">{{ size }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: string
  size: string
}>()
</script>

<style scoped>
.file {
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid #1f2937;
  padding: 16px;
  border-radius: 14px;
  cursor: pointer;
  transition: 0.15s;
  min-height: 140px;   
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.file:hover {
  background: rgba(148, 163, 184, 0.25);
}

.icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.label {
  font-size: 14px;
  font-weight: 500;
}

.small {
  font-size: 12px;
  color: #9ca3af;
}
</style>
