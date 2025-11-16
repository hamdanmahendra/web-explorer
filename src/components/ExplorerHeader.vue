<template>
  <header
    class="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-6 py-3 bg-surface-light dark:bg-surface-dark"
  >
    <div class="flex items-center gap-4">
      <img src="/logo.png" alt="Logo" class="w-6 h-6 text-primary" />
      <h2
        class="text-text-primary-light dark:text-text-primary-dark text-lg font-bold leading-tight tracking-[-0.015em]"
      >
        Web Explorer
      </h2>
    </div>
    <div class="flex gap-2">
      <button
        class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]"
      >
        <span class="truncate">Register</span>
      </button>
      <button
        class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-primary-light dark:text-text-primary-dark text-sm font-bold leading-normal tracking-[0.015em]"
      >
        <span class="truncate">Login</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

<style scoped>
.explorer-header {
  height: 56px;
  padding: 0 20px;
  background: linear-gradient(90deg, #020617 0%, #020617 40%, #0b1120 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #111827;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.app-logo {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  object-fit: contain;
  background: #020617;
}

.branding {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.app-title {
  font-size: 15px;
  font-weight: 600;
  color: #e5e7eb;
}

.app-subtitle {
  font-size: 11px;
  color: #64748b;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-text {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: #e5e7eb;
  font-size: 13px;
  cursor: pointer;
}

.btn-text:hover {
  background: rgba(148, 163, 184, 0.16);
}

.btn-primary {
  padding: 6px 18px;
  border-radius: 999px;
  border: none;
  background: #2563eb;
  color: #e5e7eb;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:hover {
  background: #1d4ed8;
}
</style>
