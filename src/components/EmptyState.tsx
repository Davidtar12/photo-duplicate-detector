import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Upload } from '@phosphor-icons/react'

interface EmptyStateProps {
  onLoadSample: () => void
  onUploadCSV: (file: File) => void
}

export function EmptyState({ onLoadSample, onUploadCSV }: EmptyStateProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onUploadCSV(file)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">No Duplicates Loaded</h2>
            <p className="text-muted-foreground">
              Upload a duplicates.csv file from your photo organizer script, or load sample data to explore the interface.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <input
                type="file"
                id="csv-upload"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="csv-upload">
                <Button asChild className="w-full">
                  <span>
                    <Upload size={16} weight="bold" className="mr-2" />
                    Upload duplicates.csv
                  </span>
                </Button>
              </label>
            </div>

            <Button variant="outline" onClick={onLoadSample} className="w-full">
              Load Sample Data
            </Button>
          </div>

          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              The CSV should have columns: <code className="font-mono bg-muted px-1 py-0.5 rounded">original,duplicate</code>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
