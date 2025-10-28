import { DuplicateSet } from '@/lib/types'
import { ImageCard } from './ImageCard'

interface DuplicateComparisonProps {
  duplicateSet: DuplicateSet
  onUpdateDecision: (imageType: 'original' | 'duplicate', decision: 'keep' | 'delete') => void
}

export function DuplicateComparison({ duplicateSet, onUpdateDecision }: DuplicateComparisonProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ImageCard
        image={duplicateSet.original}
        label="Original"
        keyboardHint="Press 1"
        onKeep={() => onUpdateDecision('original', 'keep')}
        onDelete={() => onUpdateDecision('original', 'delete')}
      />
      <ImageCard
        image={duplicateSet.duplicate}
        label="Duplicate"
        keyboardHint="Press 2"
        onKeep={() => onUpdateDecision('duplicate', 'keep')}
        onDelete={() => onUpdateDecision('duplicate', 'delete')}
      />
    </div>
  )
}
