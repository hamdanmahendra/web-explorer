<template>
  <li>
    <button
      class="flex w-full items-center gap-2 rounded-md py-1 text-xs hover:bg-black/5 dark:hover:bg-white/5"
      :class="currentFolderId === folder.id
        ? 'bg-primary/20 text-primary font-medium'
        : 'text-text-secondary-light dark:text-text-secondary-dark'"
      @click="handleClickFolder"
    >
      
      <span
        v-if="hasChildren"
        class="material-symbols-outlined text-[14px]"
        @click.stop="toggle"
      >
        {{ isExpanded ? 'expand_more' : 'chevron_right' }}
      </span>
      
      <span v-else class="w-[14px]"></span>

      <span class="material-symbols-outlined text-sm">
        folder
      </span>
      <span class="whitespace-nowrap text-[12px]">
        {{ folder.name }}
      </span>
    </button>

    <ul
      v-if="isExpanded && hasChildren"
      class="ml-4 mt-1 flex flex-col gap-1 border-l border-border-light/60 dark:border-border-dark/60 pl-3"
    >
      <FolderTreeNode
        v-for="child in children"
        :key="child.id"
        :folder="child"
        :level="level + 1"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useExplorerStore } from '../composables/useExplorerStore'
import type { ExplorerItem } from '../types/explorer'

defineOptions({ name: 'FolderTreeNode' })

const props = defineProps<{
  folder: ExplorerItem
  level: number
}>()

const { allItems, currentFolderId, openFolder, selectItem } = useExplorerStore()

const children = computed(() =>
  allItems.value.filter(
    (i) =>
      i.parentId === props.folder.id &&
      i.type === 'folder' &&
      !i.isTrashed,
  ),
)

const hasChildren = computed(
  () =>
    (props.folder.itemsCount ?? 0) > 0 || children.value.length > 0,
)

const isExpanded = ref(true)

function handleClickFolder() {
  openFolder(props.folder.id)
  selectItem(props.folder.id)
}

function toggle() {
  isExpanded.value = !isExpanded.value
}
</script>
