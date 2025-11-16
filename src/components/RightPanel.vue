<template>
  <div class="right-panel-inner">
    <div class="empty-state">
      <h2>No folder selected</h2>
      <p>Pilih folder di sebelah kiri untuk melihat subfolder dan file.</p>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.right-panel-inner {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* sama seperti sebelumnya */
.empty-state {
  margin: auto;
  text-align: center;
  color: #6b7280;
}

.empty-state h2 {
  font-size: 18px;
  margin-bottom: 4px;
}
</style>
