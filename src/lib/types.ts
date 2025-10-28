export type DuplicateDecision = 'keep' | 'delete' | 'undecided'

export interface DuplicateImage {
  path: string
  resolution?: number
  fileSize?: number
  dateTaken?: string
  location?: string
  sha256?: string
  decision: DuplicateDecision
}

export interface DuplicateSet {
  id: string
  original: DuplicateImage
  duplicate: DuplicateImage
}

export interface ExportData {
  timestamp: string
  totalSets: number
  reviewed: number
  decisions: {
    original: string
    duplicate: string
    keepOriginal: boolean
    keepDuplicate: boolean
  }[]
}
