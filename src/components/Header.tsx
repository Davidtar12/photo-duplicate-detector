import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Upload,
  Keyboard,
} from '@phosphor-icons/react'
import { DuplicateSet } from '@/lib/types'

interface HeaderProps {
  currentIndex: number
  totalSets: number
  reviewedCount: number
  onPrevious: () => void
  onNext: () => void
  onExport: () => void
  onUploadCSV: (file: File) => void
}

export function Header({
  currentIndex,
  totalSets,
  reviewedCount,
  onPrevious,
  onNext,
  onExport,
  onUploadCSV,
}: HeaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onUploadCSV(file)
    }
  }

  return (
    <div className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight">Photo Duplicate Checker</h1>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm text-muted-foreground">
                Set {currentIndex + 1} of {totalSets}
              </p>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{reviewedCount} Reviewed</Badge>
                <Badge variant="outline">{totalSets - reviewedCount} Remaining</Badge>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div>
              <input
                type="file"
                id="csv-upload-header"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="csv-upload-header">
                <Button variant="outline" size="sm" asChild>
                  <span>
                    <Upload size={16} weight="bold" />
                  </span>
                </Button>
              </label>
            </div>

            <Button variant="outline" size="sm" onClick={onExport}>
              <Download size={16} weight="bold" className="mr-2" />
              Export
            </Button>

            <Separator orientation="vertical" className="h-8" />

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={onPrevious}
                disabled={currentIndex === 0}
              >
                <ArrowLeft size={16} weight="bold" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onNext}
                disabled={currentIndex >= totalSets - 1}
              >
                <ArrowRight size={16} weight="bold" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-muted/50 rounded-md border border-border hidden md:block">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Keyboard size={16} />
            <span className="font-medium">Keyboard Shortcuts:</span>
            <code className="bg-background px-1.5 py-0.5 rounded">←→</code>
            <span>Navigate</span>
            <Separator orientation="vertical" className="h-3" />
            <code className="bg-background px-1.5 py-0.5 rounded">1</code>
            <span>Keep Original</span>
            <Separator orientation="vertical" className="h-3" />
            <code className="bg-background px-1.5 py-0.5 rounded">2</code>
            <span>Keep Duplicate</span>
          </div>
        </div>
      </div>
    </div>
  )
}
