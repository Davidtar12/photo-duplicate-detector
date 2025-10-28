import { useState, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import { DuplicateSet, ExportData } from '@/lib/types'
import { parseDuplicatesCSV, generateSampleData } from '@/lib/helpers'
import { useKeyboard } from '@/hooks/use-keyboard'
import { Header } from '@/components/Header'
import { DuplicateComparison } from '@/components/DuplicateComparison'
import { EmptyState } from '@/components/EmptyState'
import { toast } from 'sonner'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Info } from '@phosphor-icons/react'

function App() {
  const [duplicateSets, setDuplicateSets] = useKV<DuplicateSet[]>('duplicate-sets', [])
  const [currentIndex, setCurrentIndex] = useState(0)

  const sets = duplicateSets || []
  const currentSet = sets[currentIndex]

  const reviewedCount = sets.filter(
    (set) => set.original.decision !== 'undecided' || set.duplicate.decision !== 'undecided'
  ).length

  const handleUpdateDecision = useCallback(
    (imageType: 'original' | 'duplicate', decision: 'keep' | 'delete') => {
      setDuplicateSets((currentSets) => {
        const workingSets = currentSets || []
        const newSets = [...workingSets]
        const set = newSets[currentIndex]
        
        if (imageType === 'original') {
          set.original.decision = decision
          if (decision === 'keep') {
            set.duplicate.decision = 'delete'
          }
        } else {
          set.duplicate.decision = decision
          if (decision === 'keep') {
            set.original.decision = 'delete'
          }
        }
        
        return newSets
      })
    },
    [currentIndex, setDuplicateSets]
  )

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }, [currentIndex])

  const handleNext = useCallback(() => {
    if (currentIndex < sets.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }, [currentIndex, sets.length])

  const handleKeepOriginal = useCallback(() => {
    handleUpdateDecision('original', 'keep')
    toast.success('Original marked to keep', { duration: 1500 })
  }, [handleUpdateDecision])

  const handleKeepDuplicate = useCallback(() => {
    handleUpdateDecision('duplicate', 'keep')
    toast.success('Duplicate marked to keep', { duration: 1500 })
  }, [handleUpdateDecision])

  useKeyboard({
    onLeft: handlePrevious,
    onRight: handleNext,
    onOne: handleKeepOriginal,
    onTwo: handleKeepDuplicate,
  })

  const handleLoadSample = useCallback(() => {
    const sampleData = generateSampleData()
    setDuplicateSets(sampleData)
    setCurrentIndex(0)
    toast.success('Sample data loaded')
  }, [setDuplicateSets])

  const handleUploadCSV = useCallback(
    (file: File) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string
          const sets = parseDuplicatesCSV(text)
          if (sets.length === 0) {
            toast.error('No valid duplicate pairs found in CSV')
            return
          }
          setDuplicateSets(sets)
          setCurrentIndex(0)
          toast.success(`Loaded ${sets.length} duplicate sets`)
        } catch (error) {
          toast.error('Failed to parse CSV file')
          console.error(error)
        }
      }
      reader.readAsText(file)
    },
    [setDuplicateSets]
  )

  const handleExport = useCallback(() => {
    const undecidedCount = sets.filter(
      (set) => set.original.decision === 'undecided' && set.duplicate.decision === 'undecided'
    ).length

    if (undecidedCount > 0) {
      toast.warning(`${undecidedCount} sets are still undecided`, {
        description: 'These will not be included in the export',
        duration: 3000,
      })
    }

    const exportData: ExportData = {
      timestamp: new Date().toISOString(),
      totalSets: sets.length,
      reviewed: reviewedCount,
      decisions: sets
        .filter((set) => set.original.decision !== 'undecided' || set.duplicate.decision !== 'undecided')
        .map((set) => ({
          original: set.original.path,
          duplicate: set.duplicate.path,
          keepOriginal: set.original.decision === 'keep',
          keepDuplicate: set.duplicate.decision === 'keep',
        })),
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `duplicate-decisions-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)

    toast.success('Decisions exported successfully')
  }, [sets, reviewedCount])

  if (sets.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Photo Duplicate Checker</h1>
          </div>
          <EmptyState onLoadSample={handleLoadSample} onUploadCSV={handleUploadCSV} />
        </div>
      </div>
    )
  }

  const hasConflict =
    currentSet &&
    currentSet.original.decision === 'keep' &&
    currentSet.duplicate.decision === 'keep'

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentIndex={currentIndex}
        totalSets={sets.length}
        reviewedCount={reviewedCount}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onExport={handleExport}
        onUploadCSV={handleUploadCSV}
      />

      <div className="container mx-auto px-4 py-8">
        {hasConflict && (
          <Alert className="mb-6 border-destructive/50 bg-destructive/10">
            <Info size={16} weight="bold" />
            <AlertDescription>
              Both images are marked to keep. Typically, you should delete one to remove the duplicate.
            </AlertDescription>
          </Alert>
        )}

        {currentSet && (
          <DuplicateComparison
            duplicateSet={currentSet}
            onUpdateDecision={handleUpdateDecision}
          />
        )}
      </div>
    </div>
  )
}

export default App
