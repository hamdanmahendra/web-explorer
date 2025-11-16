<template>
  <div class="folder">
    <div class="icon">📁</div>
    <div class="label">{{ name }}</div>
    <div class="small">{{ items }} items</div>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  items: String
})
</script>

<style scoped>
.folder {
  background: rgba(37, 99, 235, 0.12);
  border: 1px solid #2563eb;
  padding: 16px;
  border-radius: 14px;
  cursor: pointer;
  transition: 0.15s;
  min-height: 140px; 
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.folder:hover {
  background: rgba(37, 99, 235, 0.25);
}

.icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.label {
  font-size: 16px;
  font-weight: 600;
}

.small {
  font-size: 12px;
  color: #94a3b8;
}
</style>
