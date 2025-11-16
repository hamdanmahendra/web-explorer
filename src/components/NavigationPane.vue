<template>
  <aside
    class="flex h-full w-64 flex-col justify-between border-r border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 overflow-x-auto overflow-y-auto"
  >
    <div class="flex flex-col gap-4">
      
      <div class="flex items-center gap-3">
        <div
          class="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
          style="background-image: url('https://via.placeholder.com/80');"
        ></div>
        <div class="flex flex-col">
          <h1
            class="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal"
          >
            Hamdan 
          </h1>
          <p
            class="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal"
          >
            hamdan@email.com
          </p>
        </div>
      </div>

      
      <div class="flex flex-col gap-2">
        
        <button
          class="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          :class="isRootActive ? 'bg-primary/10 dark:bg-primary/20' : ''"
          @click="handleClickRoot"
        >
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-primary text-xl">
              folder
            </span>
            <p class="text-primary text-sm font-medium leading-normal">
              My Drive
            </p>
          </div>

          <span
            class="material-symbols-outlined text-xs text-primary transition-transform duration-150"
            :class="isDriveExpanded ? 'rotate-90' : ''"
          >
            chevron_right
          </span>
        </button>

        
        <transition name="fade">
          <ul
            v-if="isDriveExpanded"
            class="ml-5 mt-0 flex flex-col gap-0.5 border-l border-border-light/60 dark:border-border-dark/60 pl-2 w-max"
          >
            <FolderTreeNode
              v-for="item in rootChildren"
              :key="item.id"
              :folder="item"
              :level="1"
          />
          </ul>
        </transition>

        
        <button
          class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
        >
          <span
            class="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark text-xl"
          >
            star
          </span>
          <p
            class="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading.normal"
          >
            Favorites
          </p>
        </button>

        <button
          class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg.white/5"
        >
          <span
            class="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark text-xl"
          >
            group
          </span>
          <p
            class="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading.normal"
          >
            Shared with me
          </p>
        </button>

        <button
          class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          @click="handleClickTrash"
        >
          <span
            class="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark text-xl"
          >
            delete
          </span>
          <p
            class="text-text-primary-light dark:text-text-primary-dark text-sm font-medium leading-normal"
          >
            Trash
          </p>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useExplorerStore } from '../composables/useExplorerStore'
import FolderTreeNode from './FolderTreeNode.vue'

const { ROOT_ID, TRASH_ID, currentFolderId, rootChildren, openFolder, selectItem } =
  useExplorerStore()

const isDriveExpanded = ref(true)

const isRootActive = computed(() => currentFolderId.value === ROOT_ID)

async function handleClickRoot() {
  await openFolder(ROOT_ID)
  selectItem(ROOT_ID)
  isDriveExpanded.value = !isDriveExpanded.value
}

function handleClickTrash() {
  openFolder(TRASH_ID)
  selectItem(null)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.nav-pane {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: #020617;
  color: #cbd5e1;
}

.user-section {
  display: flex;
  gap: 12px;
  align-items: center;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #1f2937;
}

.user-info .name {
  font-size: 15px;
  font-weight: 600;
}

.user-info .email {
  font-size: 12px;
  color: #64748b;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.menu-item {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: #cbd5e1;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: left;
  cursor: pointer;
}

.menu-item:hover {
  background: #0f172a;
}

.menu-item.active {
  background: #2563eb;
  color: white;
  font-weight: 600;
}

.menu-icon {
  width: 16px;
}

.drive-block {
  margin-bottom: 4px;
}

.drive-tree {
  list-style: none;
  padding-left: 18px;
  margin: 4px 0 0 0;
}

.drive-node {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  padding: 2px 0;
  color: #9ca3af;
}

.tree-bullet {
  width: 10px;
  font-size: 10px;
}

.tree-folder {
  cursor: pointer;
}

.tree-folder:hover {
  color: #e5e7eb;
}
</style>
