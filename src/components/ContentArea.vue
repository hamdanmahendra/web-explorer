<template>
  <div class="flex flex-1 flex-col overflow-hidden relative">
    <!-- Toolbar -->
    <div
      class="flex justify-between gap-2 p-4 border-b border-border-light dark:border-border-dark"
    >
      <div class="flex gap-2 items-center">
        <!-- BACK -->
        <button
          class="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark"
          :class="canGoBack ? 'hover:bg-black/5 dark:hover:bg-white/5' : 'opacity-40 cursor-not-allowed'"
          :disabled="!canGoBack"
          @click="goBack"
        >
          <span class="material-symbols-outlined text-2xl">arrow_back</span>
        </button>

        <!-- NEXT -->
        <button
          class="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark"
          :class="canGoForward ? 'hover:bg-black/5 dark:hover:bg-white/5' : 'opacity-40 cursor-not-allowed'"
          :disabled="!canGoForward"
          @click="goForward"
        >
          <span class="material-symbols-outlined text-2xl">arrow_forward</span>
        </button>

        <!-- RELOAD -->
        <button
          class="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5"
          @click="reloadCurrent"
        >
          <span class="material-symbols-outlined text-2xl">refresh</span>
        </button>
      </div>

      <div class="flex gap-2">
        <!-- IMPORT (UI dulu) -->
        <button
          class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-primary-light dark:text-text-primary-dark gap-2 text-sm font-bold leading-normal tracking-[0.015em] px-3"
          @click="openImportDialog"
        >
          <span class="material-symbols-outlined text-xl">
            upload_file
          </span>
          <span class="truncate">Import</span>
        </button>

        <!-- NEW FOLDER -->
        <button
          class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] px-4"
          @click="openNewFolderDialog"
        >
          <span class="material-symbols-outlined text-xl">
            create_new_folder
          </span>
          <span class="truncate">New Folder</span>
        </button>
      </div>
    </div>

    <!-- Breadcrumbs & search -->
    <div
      class="flex items-center justify-between gap-4 p-4 border-b border-border-light dark:border-border-dark"
    >
      <!-- address bar dinamis -->
      <div class="flex flex-wrap items-center gap-2">
        <template v-for="(crumb, index) in breadcrumb" :key="crumb.id">
          <template v-if="index > 0">
            <span
              class="text-text-secondary-light dark:text-text-secondary-dark text-base font-medium leading-normal"
            >/</span>
          </template>

          <!-- Crumb yang bukan terakhir -> clickable -->
          <button
            v-if="index !== breadcrumb.length - 1"
            type="button"
            @click="navigateToFolder(crumb.id)"
            class="text-base font-medium leading-normal cursor-pointer hover:text-primary text-text-secondary-light dark:text-text-secondary-dark"
          >
            {{ crumb.name }}
          </button>

          <!-- crumb terakhir hanya teks -->
          <span
            v-else
            class="text-base font-medium leading-normal text-text-primary-light dark:text-text-primary-dark"
          >
            {{ crumb.name }}
          </span>
        </template>
      </div>
      <div class="flex items-center gap-3">
        <!-- view toggle -->
        <div
          class="inline-flex rounded-lg border border-border-light dark:border-border-dark overflow-hidden flex-shrink-0"
        >
          <button
            class="px-2 h-9 flex items-center justify-center text-sm"
            :class="viewMode === 'grid'
              ? 'bg-primary text-white'
              : 'bg-surface-light dark:bg-surface-dark text-text-secondary-light dark:text-text-secondary-dark'"
            @click="setView('grid')"
          >
            <span class="material-symbols-outlined text-base">view_module</span>
          </button>
          <button
            class="px-2 h-9 flex items-center justify-center text-sm"
            :class="viewMode === 'list'
              ? 'bg-primary text-white'
              : 'bg-surface-light dark:bg-surface-dark text-text-secondary-light dark:text-text-secondary-dark'"
            @click="setView('list')"
          >
            <span class="material-symbols-outlined text-base">view_list</span>
          </button>
        </div>
        
        <div class="flex items-center gap-1 flex-shrink-0">
          <span
            class="text-xs text-text-secondary-light dark:text-text-secondary-dark"
            >Sort</span
          >
          <select
            v-model="sortField"
            class="h-8 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs px-2 text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-1 focus:ring-primary/60"
          >
            <option value="name">Name</option>
            <option value="size">Size</option>
            <option value="modified">Date modified</option>
            <option value="type">Type</option>
          </select>
          <button
            class="h-8 w-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5"
            @click="toggleSortDirection"
          >
            <span class="material-symbols-outlined text-base">
              {{ sortDirection === 'asc' ? 'arrow_upward' : 'arrow_downward' }}
            </span>
          </button>
        </div>
        <!-- search -->
        <div class="w-64"> <!-- lebar fix biar nggak nabrak toggle -->
          <label class="flex flex-col h-10 w-full">
            <div class="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div
                class="flex items-center justify-center pl-3 rounded-l-lg border-r-0 text-text-secondary-light dark:text-text-secondary-dark bg-surface-light dark:bg-surface-dark"
              >
                <span class="material-symbols-outlined text-2xl">search</span>
              </div>
              <input
                v-model="searchTerm"
                @keydown.enter.prevent
                class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-text-primary-light dark:text-text-primary-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border-0 bg-surface-light dark:bg-surface-dark h-full placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark px-2 text-base font-normal leading-normal"
                placeholder="Search files..."
              />
            </div>
          </label>
        </div>
      </div>
    </div>

    <!-- main content -->
    <div class="flex flex-1 overflow-hidden">
      <!-- Center content / grid -->
      <div class="flex-1 overflow-y-auto p-4">
        <div
          v-if="viewMode === 'grid'"
          class="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4"
        >
          <div
            v-for="item in items"
            :key="item.id"
            @click="handleClick(item)"
            @dblclick="handleDblClick(item)"
            class="flex flex-col items-center justify-center text-center p-4 rounded-lg cursor-pointer transition"
            :class="[
              item.type === 'folder'
                ? (isSelected(item.id)
                    ? 'bg-primary/20 border-2 border-primary'
                    : 'bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 hover:border-2 hover:border-primary')
                : (isSelected(item.id)
                    ? 'bg-black/20 border border-primary'
                    : 'hover:bg-black/10 dark:hover:bg-white/5'),
            ]"
          >
            <span
              class="material-symbols-outlined text-6xl"
              :class="item.type === 'folder'
                ? 'text-primary'
                : 'text-text-secondary-light dark:text-text-secondary-dark'"
            >
              {{ item.type === 'folder' ? 'folder' : iconForFile(item.name) }}
            </span>

            <p
              class="font-medium mt-2 truncate w-full"
              :class="isSelected(item.id)
                ? 'text-primary'
                : 'text-text-primary-light dark:text-text-primary-dark'"
            >
              {{ item.name }}
            </p>

            <p
              class="text-sm"
              :class="item.type === 'folder'
                ? 'text-primary/80'
                : 'text-text-secondary-light dark:text-text-secondary-dark'"
            >
              <span v-if="item.type === 'folder'">
                {{ item.itemsCount ?? 0 }} items
              </span>
              <span v-else>
                {{ formatSize(item.sizeBytes) }}
              </span>
            </p>
          </div>
        </div>

        <!-- ========== LIST MODE ========== -->
        <div
          v-else
          class="flex flex-col divide-y divide-border-light dark:divide-border-dark"
        >
          <div
            v-for="item in items"
            :key="item.id"
            @click="handleClick(item)"
            @dblclick="handleDblClick(item)"
            class="flex items-center gap-4 px-3 py-2 cursor-pointer"
            :class="isSelected(item.id)
              ? 'bg-primary/10'
              : 'hover:bg-black/5 dark:hover:bg-white/5'"
          >
            <span
              class="material-symbols-outlined text-3xl flex-shrink-0"
              :class="item.type === 'folder'
                ? 'text-primary'
                : 'text-text-secondary-light dark:text-text-secondary-dark'"
            >
              {{ item.type === 'folder' ? 'folder' : iconForFile(item.name) }}
            </span>

            <div class="flex-1 flex flex-col">
              <span
                class="text-sm font-medium"
                :class="isSelected(item.id)
                  ? 'text-primary'
                  : 'text-text-primary-light dark:text-text-primary-dark'"
              >
                {{ item.name }}
              </span>

              <span class="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                <template v-if="item.type === 'folder'">
                  {{ item.itemsCount ?? 0 }} items
                </template>
                <template v-else>
                  {{ formatSize(item.sizeBytes) }}
                </template>
              </span>
            </div>

            <div class="flex flex-col items-end text-xs text-text-secondary-light dark:text-text-secondary-dark w-32">
              <span>
                {{ item.type === 'folder' ? 'Folder' : 'File' }}
              </span>

              <span>{{ item.modifiedAt || '-' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Details pane -->
      <DetailsPane />
    </div>

    <!-- NEW FOLDER MODAL -->
    <div
      v-if="showNewFolder"
      class="absolute inset-0 bg-black/40 flex items-center justify-center z-20"
    >
      <div
        class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-xl border border-border-light dark:border-border-dark w-full max-w-sm p-5"
      >
        <h3
          class="text-base font-semibold text-text-primary-light dark:text-text-primary-dark mb-3"
        >
          Create new folder
        </h3>
        <label class="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          Folder name
        </label>
        <input
          v-model="newFolderName"
          class="mt-1 w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/60"
        />
        <div class="flex justify-end gap-2 mt-4">
          <button
            class="px-4 py-2 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5"
            @click="cancelNewFolder"
          >
            Cancel
          </button>
          <button
            class="px-4 py-2 rounded-lg text-sm bg-primary text-white font-semibold"
            @click="confirmNewFolder"
          >
            OK
          </button>
        </div>
      </div>
    </div>

    <!-- IMPORT MODAL (UI SAJA) -->
    <div
      v-if="showImport"
      class="absolute inset-0 bg-black/40 flex items-center justify-center z-20"
    >
      <div
        class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-xl border border-border-light dark:border-border-dark w-full max-w-sm p-5"
      >
        <h3
          class="text-base font-semibold text-text-primary-light dark:text-text-primary-dark mb-3"
        >
          Import file or folder
        </h3>
        <p
          class="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3"
        >
          Choose a file or folder to import into the current location.
          (Functionality will be implemented later.)
        </p>
        <input
          type="file"
          class="w-full text-sm text-text-primary-light dark:text-text-primary-dark"
        />
        <div class="flex justify-end gap-2 mt-4">
          <button
            class="px-4 py-2 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5"
            @click="cancelImport"
          >
            Cancel
          </button>
          <button
            class="px-4 py-2 rounded-lg text-sm bg-primary text-white font-semibold"
            @click="confirmImport"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import DetailsPane from './DetailsPane.vue'
import { useExplorerStore } from '../composables/useExplorerStore'

const {
  childrenOfCurrent,
  selectedItemId,
  selectItem,
  openItem,
  formatSize,
  breadcrumb,
  // history
  canGoBack,
  canGoForward,
  goBack,
  goForward,
  // actions
  createFolder,
  reloadCurrent,
  openFolder,
} = useExplorerStore()

const viewMode = ref<'grid' | 'list'>('grid')
const searchTerm = ref('')
const sortField = ref<'name' | 'size' | 'modified' | 'type'>('name')
const sortDirection = ref<'asc' | 'desc'>('asc')

function toggleSortDirection() {
  sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
}

const items = computed(() => {
  const base = childrenOfCurrent.value
  const q = searchTerm.value.trim().toLowerCase()

  // filter by search
  let filtered = !q
    ? base
    : base.filter((item) => item.name.toLowerCase().includes(q))

  const field = sortField.value
  const dir = sortDirection.value === 'asc' ? 1 : -1

  // sort (copy dulu biar nggak mutasi array asal)
  filtered = [...filtered].sort((a, b) => {
    const cmp = (v1: any, v2: any): number => {
      if (v1 === v2) return 0
      return v1 > v2 ? dir : -dir
    }

    if (field === 'name') {
      return cmp(a.name.toLowerCase(), b.name.toLowerCase())
    }

    if (field === 'size') {
      const s1 = a.sizeBytes ?? 0
      const s2 = b.sizeBytes ?? 0
      return cmp(s1, s2)
    }

    if (field === 'modified') {
      const t1 = a.modifiedAt ? new Date(a.modifiedAt).getTime() : 0
      const t2 = b.modifiedAt ? new Date(b.modifiedAt).getTime() : 0
      return cmp(t1, t2)
    }

    if (field === 'type') {
      return cmp(a.type, b.type)
    }

    return 0
  })

  return filtered
})
const isSelected = (id: string) => selectedItemId.value === id

function setView(mode: 'grid' | 'list') {
  viewMode.value = mode
}

function handleClick(item: any) {
  selectItem(item.id)
}

function handleDblClick(item: any) {
  openItem(item)
}

function iconForFile(name: string): string {
  const lower = name.toLowerCase()
  if (lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) {
    return 'image'
  }
  if (lower.endsWith('.xlsx') || lower.endsWith('.xls')) {
    return 'grid_on'
  }
  if (lower.endsWith('.doc') || lower.endsWith('.docx')) {
    return 'description'
  }
  return 'insert_drive_file'
}

// New folder modal state
const showNewFolder = ref(false)
const newFolderName = ref('New Folder')

function openNewFolderDialog() {
  newFolderName.value = 'New Folder'
  showNewFolder.value = true
}

function cancelNewFolder() {
  showNewFolder.value = false
}

async function confirmNewFolder() {
  await createFolder(newFolderName.value.trim() || 'New Folder')
  showNewFolder.value = false
}

// Import modal state (UI only for now)
const showImport = ref(false)

function openImportDialog() {
  showImport.value = true
}

function cancelImport() {
  showImport.value = false
}

function confirmImport() {
  // TODO: implement actual upload/import later
  showImport.value = false
}

function navigateToFolder(id: string) {
  openFolder(id)
  selectItem(id)
}
</script>

<style scoped>
.content {
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* toolbar */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-btn {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid #1f2937;
  background: #020617;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}

.nav-btn:hover {
  background: #111827;
  border-color: #374151;
}

.nav-icon {
  font-size: 16px;
  line-height: 1;
}

/* address bar */
.address-bar {
  margin-left: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #020617;
  border: 1px solid #1f2937;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #9ca3af;
}

.crumb {
  cursor: default;
}

.crumb.current {
  color: #e5e7eb;
  font-weight: 600;
}

.sep {
  color: #4b5563;
}

/* kanan */
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* search */
.search-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #020617;
  border-radius: 999px;
  padding: 6px 12px;
  border: 1px solid #1f2937;
  min-width: 260px;
}

.search-icon {
  font-size: 14px;
  color: #6b7280;
}

.search-input {
  background: transparent;
  border: none;
  outline: none;
  color: #e5e7eb;
  font-size: 13px;
  width: 180px;
}

.search-input::placeholder {
  color: #6b7280;
}

/* new folder */
.btn-new-folder {
  padding: 8px 14px;
  border-radius: 999px;
  border: none;
  background: #2563eb;
  color: #e5e7eb;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 0 0 1px #1d4ed8;
}

.btn-new-folder:hover {
  background: #1d4ed8;
}

/* GRID: semua kotak rata dan sama */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 20px;
}
</style>
