import { DuplicateSet } from '@/lib/types'

export function parseDuplicatesCSV(csvText: string): DuplicateSet[] {
  const lines = csvText.trim().split('\n')
  const sets: DuplicateSet[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const [original, duplicate] = line.split(',').map(s => s.trim())
    if (original && duplicate) {
      sets.push({
        id: `set-${i}`,
        original: {
          path: original,
          decision: 'undecided',
        },
        duplicate: {
          path: duplicate,
          decision: 'undecided',
        },
      })
    }
  }

  return sets
}

export function generateSampleData(): DuplicateSet[] {
  return [
    {
      id: 'set-1',
      original: {
        path: '/photos/2024/vacation/IMG_1234.jpg',
        resolution: 4032 * 3024,
        fileSize: 3.2,
        dateTaken: '2024-08-15 14:23:00',
        location: 'San Francisco, CA',
        sha256: 'a1b2c3d4e5f6...',
        decision: 'undecided',
      },
      duplicate: {
        path: '/photos/backup/IMG_1234_copy.jpg',
        resolution: 4032 * 3024,
        fileSize: 3.2,
        dateTaken: '2024-08-15 14:23:00',
        location: 'San Francisco, CA',
        sha256: 'a1b2c3d4e5f6...',
        decision: 'undecided',
      },
    },
    {
      id: 'set-2',
      original: {
        path: '/photos/2024/family/DSC_5678.jpg',
        resolution: 6000 * 4000,
        fileSize: 8.5,
        dateTaken: '2024-09-20 10:15:00',
        location: 'New York, NY',
        sha256: 'f6e5d4c3b2a1...',
        decision: 'undecided',
      },
      duplicate: {
        path: '/photos/2024/family/DSC_5678_edited.jpg',
        resolution: 3000 * 2000,
        fileSize: 2.1,
        dateTaken: '2024-09-20 10:15:00',
        location: 'New York, NY',
        sha256: 'f6e5d4c3b2a1...',
        decision: 'undecided',
      },
    },
    {
      id: 'set-3',
      original: {
        path: '/photos/2023/holiday/PXL_9012.jpg',
        resolution: 4080 * 3072,
        fileSize: 4.7,
        dateTaken: '2023-12-25 16:45:00',
        location: 'Seattle, WA',
        sha256: '9876543210ab...',
        decision: 'undecided',
      },
      duplicate: {
        path: '/photos/archive/PXL_9012.jpg',
        resolution: 4080 * 3072,
        fileSize: 4.7,
        dateTaken: '2023-12-25 16:45:00',
        location: 'Seattle, WA',
        sha256: '9876543210ab...',
        decision: 'undecided',
      },
    },
  ]
}

export function formatFileSize(mb?: number): string {
  if (!mb) return 'Unknown'
  return `${mb.toFixed(1)} MB`
}

export function formatResolution(pixels?: number): string {
  if (!pixels) return 'Unknown'
  const mp = (pixels / 1_000_000).toFixed(1)
  return `${mp} MP`
}

export function formatPath(path: string): string {
  const parts = path.split('/')
  if (parts.length > 3) {
    return `.../${parts.slice(-3).join('/')}`
  }
  return path
}
