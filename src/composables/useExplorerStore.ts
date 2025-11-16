import { ref, computed } from 'vue'
import { mockItems } from '../mock/data'
import type { ExplorerItem, ExplorerItemType } from '../types/explorer'
import {
  apiFetchFolder,
  apiCreateFolder,
  apiRenameItem,
  apiMoveToTrash,
  apiRestoreFromTrash,
  apiDeletePermanently,
} from '../api/explorerApi'

const ROOT_ID = 'root'
const TRASH_ID = 'trash'

const allItems = ref<ExplorerItem[]>([])
const isLoading = ref(false)
const currentFolderId = ref<string>(ROOT_ID)
const selectedItemId = ref<string | null>(ROOT_ID)

const history = ref<string[]>([ROOT_ID])
const historyIndex = ref<number>(0)

const canGoBack = computed(() => historyIndex.value > 0)
const canGoForward = computed(
  () => historyIndex.value < history.value.length - 1,
)

function getDescendantsIds(id: string): string[] {
  const result: string[] = []
  const stack: string[] = [id]

  while (stack.length) {
    const currentId = stack.pop()!
    const children = allItems.value.filter((i) => i.parentId === currentId)
    for (const child of children) {
      result.push(child.id)
      stack.push(child.id)
    }
  }
  return result
}

const currentFolder = computed<ExplorerItem | null>(() =>
  allItems.value.find((i) => i.id === currentFolderId.value) ?? null,
)

const childrenOfCurrent = computed<ExplorerItem[]>(() => {
  if (currentFolderId.value === TRASH_ID) {
    return allItems.value.filter((i) => i.isTrashed)
  }
  return allItems.value.filter(
    (i) => i.parentId === currentFolderId.value && !i.isTrashed,
  )
})

const rootFolder = computed<ExplorerItem | null>(() =>
  allItems.value.find(
    (i) => i.parentId === null && i.name === 'My Drive' && !i.isTrashed,
  ) ?? null,
)

const rootChildren = computed<ExplorerItem[]>(() => {
  if (!rootFolder.value) return []
  return allItems.value.filter(
    (i) =>
      i.parentId === rootFolder.value!.id &&
      i.type === 'folder' &&
      !i.isTrashed,
  )
})

// const rootChildren = computed<ExplorerItem[]>(() =>
//   allItems.value.filter(
//     (i) =>
//       i.parentId === ROOT_ID && i.type === 'folder' && !i.isTrashed,
//   ),
// )

const selectedItem = computed<ExplorerItem | null>(() => {
  if (!selectedItemId.value) return currentFolder.value
  return (
    allItems.value.find((i) => i.id === selectedItemId.value) ??
    currentFolder.value
  )}
)

const breadcrumb = computed<ExplorerItem[]>(() => {
  if (currentFolderId.value === TRASH_ID) {
    return [
      {
        id: TRASH_ID,
        name: 'Trash',
        type: 'folder',
        parentId: null,
      } as ExplorerItem,
    ]
  }

  const path: ExplorerItem[] = []
  let current =
    allItems.value.find((i) => i.id === currentFolderId.value) ?? null

  while (current) {
    path.push(current)
    if (current.parentId === null) break
    current =
      allItems.value.find((i) => i.id === current!.parentId) ?? null
  }

  return path.reverse()
})

function selectItem(id: string | null) {
  selectedItemId.value = id
}

async function openFolder(id: string, opts?: { fromHistory?: boolean }) {
  if (!opts?.fromHistory) {
    const currentInHistory = history.value[historyIndex.value]
    if (currentInHistory !== id) {
      history.value.splice(historyIndex.value + 1)
      history.value.push(id)
      historyIndex.value = history.value.length - 1
    }
  }

  await loadFolderFromApi(id)
}

function openItem(item: ExplorerItem) {
  if (item.type === 'folder') {
    openFolder(item.id)
  } else {
    alert(`Pretend opening file: ${item.name}`)
  }
}

function goBack() {
  if (!canGoBack.value) return
  historyIndex.value--
  const id = history.value[historyIndex.value]
  openFolder(id, { fromHistory: true })
}

function goForward() {
  if (!canGoForward.value) return
  historyIndex.value++
  const id = history.value[historyIndex.value]
  openFolder(id, { fromHistory: true })
}

function generateUniqueName(
  parentId: string | null,
  baseNameRaw: string,
  type: ExplorerItemType,
  excludeId?: string,
): string {
  const baseName = baseNameRaw.trim()
  if (!baseName) return type === 'folder' ? 'New Folder' : 'New File'

  const siblings = allItems.value.filter(
    (i) =>
      i.parentId === parentId &&
      i.type === type &&
      !i.isTrashed &&
      i.id !== excludeId,
  )

  const existingNames = siblings.map((s) => s.name)

  if (!existingNames.includes(baseName)) return baseName

  let namePart = baseName
  let ext = ''
  if (type === 'file') {
    const lastDot = baseName.lastIndexOf('.')
    if (lastDot > 0) {
      namePart = baseName.slice(0, lastDot)
      ext = baseName.slice(lastDot)
    }
  }

  let counter = 1
  while (true) {
    const candidate = `${namePart} (${counter})${ext}`
    if (!existingNames.includes(candidate)) return candidate
    counter++
  }
}

async function createFolder(name: string) {
  const parentId = currentFolderId.value
  const { folder } = await apiCreateFolder(parentId, name)

  allItems.value = [...allItems.value, folder]

  const parent = allItems.value.find((i) => i.id === parentId)
  if (parent) {
    parent.itemsCount = (parent.itemsCount ?? 0) + 1
  }

  selectedItemId.value = folder.id
}

async function renameItem(id: string, newNameRaw: string) {
  const base = newNameRaw.trim()
  if (!base) return

  const { item } = await apiRenameItem(id, base)

  const idx = allItems.value.findIndex((i) => i.id === id)
  if (idx !== -1) {
    allItems.value[idx] = item
  }
}

function reloadCurrent() {
  console.log('Reload current folder: ', currentFolderId.value)
}

async function moveToTrash(itemId: string) {
  await apiMoveToTrash(itemId)

  const target = allItems.value.find((i) => i.id === itemId)
  if (!target) return

  target.isTrashed = true
  // di view normal, kita filter isTrashed=false, jadi item otomatis hilang
}
// function moveToTrash(itemId: string) {
//   const now = new Date().toISOString().slice(0, 10)
//   const target = allItems.value.find((i) => i.id === itemId)
//   if (!target || target.isTrashed) return

//   const ids = [itemId, ...getDescendantsIds(itemId)]
//   const itemsToTrash = allItems.value.filter((i) => ids.includes(i.id))

//   for (const item of itemsToTrash) {
//     if (!item.isTrashed) {
//       item.isTrashed = true
//       if (item.originalParentId === undefined) {
//         item.originalParentId = item.parentId
//       }
//       item.deletedAt = now
//     }
//   }

//   // update counter parent hanya untuk target utama
//   const parent = allItems.value.find((i) => i.id === target.parentId)
//   if (parent) {
//     parent.itemsCount = Math.max(0, (parent.itemsCount ?? 1) - 1)
//     parent.modifiedAt = now
//   }

//   // setelah hapus di view normal, pilih folder saat ini
//   if (currentFolderId.value !== TRASH_ID) {
//     selectedItemId.value = currentFolderId.value
//   }
// }

async function restoreFromTrash(itemId: string) {
  const { item } = await apiRestoreFromTrash(itemId)

  const idx = allItems.value.findIndex((i) => i.id === itemId)
  if (idx !== -1) {
    allItems.value[idx] = item
  } else {
    allItems.value.push(item)
  }
}

// function restoreFromTrash(itemId: string) {
//   const now = new Date().toISOString().slice(0, 10)
//   const target = allItems.value.find((i) => i.id === itemId)
//   if (!target || !target.isTrashed) return

//   const ids = [itemId, ...getDescendantsIds(itemId)]
//   const itemsToRestore = allItems.value.filter((i) =>
//     ids.includes(i.id),
//   )

//   for (const item of itemsToRestore) {
//     if (item.isTrashed) {
//       item.isTrashed = false
//       const originalParent =
//         item.originalParentId !== undefined
//           ? item.originalParentId
//           : ROOT_ID
//       item.parentId = originalParent
//       item.modifiedAt = now
//     }
//   }

//   const parentId =
//     target.originalParentId !== undefined
//       ? target.originalParentId
//       : ROOT_ID

//   const parent = allItems.value.find((i) => i.id === parentId)
//   if (parent) {
//     parent.itemsCount = (parent.itemsCount ?? 0) + 1
//     parent.modifiedAt = now
//   }

//   // kalau lagi di Trash, pindah ke folder asal
//   if (currentFolderId.value === TRASH_ID) {
//     openFolder(parentId)
//     selectedItemId.value = target.id
//   }
// }

async function deletePermanently(itemId: string) {
  await apiDeletePermanently(itemId)
  allItems.value = allItems.value.filter((i) => i.id !== itemId)
  if (selectedItemId.value === itemId) {
    selectedItemId.value = currentFolderId.value
  }
}

function formatSize(bytes?: number): string {
  if (!bytes) return '-'
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(1)} MB`
}

async function loadFolderFromApi(folderId: string) {
  isLoading.value = true
  try {
    const { folder, children } = await apiFetchFolder(folderId)

    const map = new Map(allItems.value.map((i) => [i.id, i]))

    map.set(folder.id, folder)
    for (const child of children) {
      map.set(child.id, child)
    }

    allItems.value = Array.from(map.values())

    currentFolderId.value = folder.id
    selectedItemId.value = folder.id
  } finally {
    isLoading.value = false
  }
}

async function initExplorer() {
  await loadFolderFromApi(ROOT_ID)
  history.value = [ROOT_ID]
  historyIndex.value = 0
}

function formatDate(iso?: string | null): string {
  if (!iso) return '-'
  const d = new Date(iso)
  const pad = (n: number) => n.toString().padStart(2, '0')
  const year = d.getFullYear()
  const month = pad(d.getMonth() + 1)
  const day = pad(d.getDate())
  const hours = pad(d.getHours())
  const minutes = pad(d.getMinutes())
  const seconds = pad(d.getSeconds())
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

export function useExplorerStore() {
  return {
    ROOT_ID,
    TRASH_ID,
    allItems,
    currentFolderId,
    selectedItemId,
    currentFolder,
    childrenOfCurrent,
    selectedItem,
    rootChildren,
    breadcrumb,
    selectItem,
    openItem,
    openFolder,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
    createFolder,
    renameItem,
    reloadCurrent,
    moveToTrash,
    restoreFromTrash,
    deletePermanently,
    formatSize,
    initExplorer,
    loadFolderFromApi,
    formatDate,
  }
}
