<template>
  <aside
    class="w-80 border-l border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 flex-shrink-0 overflow-y-auto"
  >
    <div v-if="selectedItem" class="flex flex-col items-center text-center">
      <div
        class="w-40 h-40 bg-primary/10 dark:bg-primary/20 rounded-xl flex items-center justify-center mb-4"
      >
        <span
          class="material-symbols-outlined text-8xl"
          :class="isFolder ? 'text-primary' : 'text-text-secondary-light dark:text-text-secondary-dark'"
        >
          {{ isFolder ? 'folder' : 'insert_drive_file' }}
        </span>
      </div>
      <h3
        class="text-lg font-bold text-text-primary-light dark:text-text-primary-dark"
      >
        {{ displayName }}
      </h3>
      <p
        class="text-sm text-text.secondary-light dark:text-text-secondary-dark"
      >
        {{ displayType }}
      </p>
    </div>

    <div
      v-else
      class="text-sm text-text-secondary-light dark:text-text-secondary-dark"
    >
      No item selected.
    </div>

    <template v-if="properties">
      <div class="my-6 border-t border-border-light dark:border-border-dark" />

      <div class="space-y-3 text-sm">
        <h4
          class="font-semibold text-text-primary-light dark:text-text-primary-dark mb-2"
        >
          Properties
        </h4>
        <div class="flex justify-between">
          <span class="text-text-secondary-light dark:text-text-secondary-dark"
            >Size</span
          >
          <span
            class="font-medium text-text-primary-light dark:text-text-primary-dark"
            >{{ properties.size }}</span
          >
        </div>
        <div class="flex justify-between">
          <span class="text-text-secondary-light dark:text-text-secondary-dark"
            >Contains</span
          >
          <span
            class="font-medium text-text-primary-light dark:text-text-primary-dark"
            >{{ properties.contains }}</span
          >
        </div>
        <div class="flex justify-between">
          <span class="text-text-secondary-light dark:text-text-secondary-dark"
            >Date Modified</span
          >
          <span
            class="font-medium text-text-primary-light dark:text-text-primary-dark"
            >{{ properties.modified }}</span
          >
        </div>
        <div class="flex justify-between">
          <span class="text-text-secondary-light dark:text-text-secondary-dark"
            >Date Created</span
          >
          <span
            class="font-medium text-text-primary-light dark:text-text-primary-dark"
            >{{ properties.created }}</span
          >
        </div>
      </div>
    </template>

    <div class="my-6 border-t border-border-light dark:border-border-dark" />

    <div class="flex flex-col gap-3">
      <h4
        class="font-semibold text-text-primary-light dark:text-text-primary-dark mb-1"
      >
        Actions
      </h4>

      <button
        class="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5"
        :disabled="!selectedItem"
      >
        <span class="material-symbols-outlined text-xl">download</span>
        Download
      </button>

      <button
        class="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5"
        :disabled="!selectedItem"
        @click="openRenameDialog"
      >
        <span class="material-symbols-outlined text-xl">edit</span>
        Rename
      </button>

      <button
        v-if="canMoveToTrash"
        class="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium border border-border-light dark:border-border-dark text-red-500 hover:bg-red-500/10"
        @click="onMoveToTrash"
      >
        <span class="material-symbols-outlined text-xl">delete</span>
        Move to Trash
      </button>

      <template v-if="canRestoreOrDelete">
        <button
          class="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg.white/5"
          @click="onRestore"
        >
          <span class="material-symbols-outlined text-xl">
            restore_from_trash
          </span>
          Restore
        </button>

        <button
          class="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium border border-border-light dark:border-border-dark text-red-500 hover:bg-red-500/10"
          @click="onDeletePermanently"
        >
          <span class="material-symbols-outlined text-xl">delete_forever</span>
          Delete permanently
        </button>
      </template>
    </div>
    <div
      v-if="showRename"
      class="fixed inset-0 bg-black/40 flex items-center justify-center z-30"
    >
      <div
        class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-xl border border-border-light dark:border-border-dark w-full max-w-sm p-5"
      >
        <h3
          class="text-base font-semibold text-text-primary-light dark:text-text-primary-dark mb-3"
        >
          Rename {{ isFolder ? 'folder' : 'file' }}
        </h3>
        <label class="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          New name
        </label>
        <input
          v-model="renameValue"
          class="mt-1 w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/60"
          @keydown.enter.prevent="confirmRename"
        />
        <div class="flex justify-end gap-2 mt-4">
          <button
            class="px-4 py-2 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5"
            @click="cancelRename"
          >
            Cancel
          </button>
          <button
            class="px-4 py-2 rounded-lg text-sm bg-primary text-white font-semibold"
            @click="confirmRename"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useExplorerStore } from '../composables/useExplorerStore'

const {
  selectedItem,
  formatSize,
  formatDate,
  moveToTrash,
  restoreFromTrash,
  deletePermanently,
  currentFolderId,
  TRASH_ID,
  renameItem,
} = useExplorerStore()

const isFolder = computed(() => selectedItem.value?.type === 'folder')

const displayName = computed(() => selectedItem.value?.name ?? 'No item selected')
const displayType = computed(() =>
  !selectedItem.value
    ? ''
    : selectedItem.value.type === 'folder'
      ? 'Folder'
      : 'File',
)

const properties = computed(() => {
  const item = selectedItem.value
  if (!item) return null
  return {
    size: item.type === 'file' ? formatSize(item.sizeBytes) : '-',
    contains: item.type === 'folder' ? `${item.itemsCount ?? 0} items` : '-',
    modified: formatDate(item.modifiedAt),
    created: formatDate(item.createdAt),
  }
})

const isTrashView = computed(() => currentFolderId.value === TRASH_ID)
const isTrashed = computed(() => !!selectedItem.value?.isTrashed)

const canMoveToTrash = computed(
  () => !!selectedItem.value && !isTrashed.value && !isTrashView.value,
)

const canRestoreOrDelete = computed(
  () => !!selectedItem.value && (isTrashed.value || isTrashView.value),
)

function onMoveToTrash() {
  if (!selectedItem.value) return
  moveToTrash(selectedItem.value.id)
}

function onRestore() {
  if (!selectedItem.value) return
  restoreFromTrash(selectedItem.value.id)
}

function onDeletePermanently() {
  if (!selectedItem.value) return
  if (
    !confirm(
      `Delete "${selectedItem.value.name}" permanently? This cannot be undone.`,
    )
  )
    return
  deletePermanently(selectedItem.value.id)
}

const showRename = ref(false)
const renameValue = ref('')

function openRenameDialog() {
  if (!selectedItem.value) return
  renameValue.value = selectedItem.value.name
  showRename.value = true
}

function cancelRename() {
  showRename.value = false
}

function confirmRename() {
  if (!selectedItem.value) return
  renameItem(selectedItem.value.id, renameValue.value)
  showRename.value = false
}

watch(selectedItem, () => {
  showRename.value = false
})
</script>

<style scoped>
.details {
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 26px;
  color: #e5e7eb;
}

.preview {
  text-align: center;
  padding-top: 8px;
  padding-bottom: 8px;
}

.preview .icon {
  font-size: 60px;
  margin-bottom: 10px;
}

.preview .name {
  font-size: 18px;
  font-weight: 600;
}

.preview .type {
  font-size: 13px;
  color: #94a3b8;
}

.section {
  padding-top: 4px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 10px;
}

.prop-row {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  column-gap: 8px;
  font-size: 13px;
  padding: 4px 0;
}

.prop-label {
  color: #94a3b8;
}

.prop-value {
  text-align: right;
}

.download-btn {
  width: 100%;
  margin-top: 8px;
  padding: 10px 0;
  border-radius: 8px;
  border: none;
  background: #2563eb;
  color: #e5e7eb;
  font-weight: 600;
  cursor: pointer;
}

.download-btn:hover {
  background: #1d4ed8;
}
</style>
