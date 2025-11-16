
import type { ExplorerItem } from '../types/explorer'

export const mockItems: ExplorerItem[] = [
  {
    id: 'root',
    name: 'My Drive',
    type: 'folder',
    parentId: null,
    itemsCount: 2,
    createdAt: '2023-09-15',
    modifiedAt: '2023-10-26',
  },

  {
    id: 'annual-report',
    name: 'Annual Report',
    type: 'folder',
    parentId: 'root',
    itemsCount: 3,
    createdAt: '2023-09-15',
    modifiedAt: '2023-10-26',
  },
  {
    id: 'marketing-assets',
    name: 'Marketing Assets',
    type: 'folder',
    parentId: 'root',
    itemsCount: 12,
    createdAt: '2023-08-01',
    modifiedAt: '2023-10-10',
  },

  {
    id: 'dashboard-png',
    name: 'dashboard_view.png',
    type: 'file',
    parentId: 'annual-report',
    sizeBytes: 2_100_000,
    createdAt: '2023-09-20',
    modifiedAt: '2023-09-21',
  },
  {
    id: 'project-brief-doc',
    name: 'Project Brief.docx',
    type: 'file',
    parentId: 'annual-report',
    sizeBytes: 15_000,
    createdAt: '2023-09-19',
    modifiedAt: '2023-09-19',
  },
  {
    id: 'financials-xlsx',
    name: 'Financials.xlsx',
    type: 'file',
    parentId: 'annual-report',
    sizeBytes: 128_000,
    createdAt: '2023-09-18',
    modifiedAt: '2023-09-18',
  },
]
