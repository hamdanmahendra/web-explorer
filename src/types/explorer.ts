
export type ExplorerItemType = 'folder' | 'file'

export interface ExplorerItem {
  id: string
  name: string
  type: ExplorerItemType
  parentId: string | null
  sizeBytes?: number           
  itemsCount?: number          
  modifiedAt?: string
  createdAt?: string
  isTrashed?: boolean
  originalParentId?: string | null
  deletedAt?: string
}
