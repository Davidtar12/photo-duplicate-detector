import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { DuplicateImage, DuplicateDecision } from '@/lib/types'
import { formatFileSize, formatResolution } from '@/lib/helpers'
import { Check, Trash, Image as ImageIcon } from '@phosphor-icons/react'
import { useState } from 'react'

interface ImageCardProps {
  image: DuplicateImage
  label: string
  onKeep: () => void
  onDelete: () => void
  keyboardHint?: string
}

export function ImageCard({ image, label, onKeep, onDelete, keyboardHint }: ImageCardProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const getBorderColor = (decision: DuplicateDecision) => {
    switch (decision) {
      case 'keep':
        return 'border-accent border-4'
      case 'delete':
        return 'border-destructive border-4'
      default:
        return 'border-border'
    }
  }

  const getDecisionBadge = (decision: DuplicateDecision) => {
    switch (decision) {
      case 'keep':
        return <Badge className="bg-accent text-accent-foreground">Keep</Badge>
      case 'delete':
        return <Badge variant="destructive">Delete</Badge>
      default:
        return <Badge variant="outline">Undecided</Badge>
    }
  }

  return (
    <Card className={`${getBorderColor(image.decision)} transition-all duration-200`}>
      <CardContent className="p-0">
        <div className="relative aspect-square bg-muted flex items-center justify-center overflow-hidden">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          
          {imageError ? (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageIcon size={48} weight="light" />
              <p className="text-sm">Image not found</p>
            </div>
          ) : (
            <img
              src={`file://${image.path}`}
              alt={label}
              className={`w-full h-full object-cover transition-opacity duration-200 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}

          <div className="absolute top-2 left-2 flex gap-2">
            <Badge variant="secondary" className="font-medium">
              {label}
            </Badge>
            {keyboardHint && (
              <Badge variant="secondary" className="font-mono text-xs">
                {keyboardHint}
              </Badge>
            )}
          </div>

          <div className="absolute top-2 right-2">
            {getDecisionBadge(image.decision)}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="space-y-2">
            <div>
              <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">Path</p>
              <p className="text-sm font-mono truncate" title={image.path}>
                {image.path}
              </p>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">Resolution</p>
                <p className="text-sm tabular-nums">{formatResolution(image.resolution)}</p>
              </div>
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">File Size</p>
                <p className="text-sm tabular-nums">{formatFileSize(image.fileSize)}</p>
              </div>
            </div>

            {image.dateTaken && (
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">Date Taken</p>
                <p className="text-sm">{image.dateTaken}</p>
              </div>
            )}

            {image.location && (
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">Location</p>
                <p className="text-sm">{image.location}</p>
              </div>
            )}

            {image.sha256 && (
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground tracking-wide">SHA-256</p>
                <p className="text-xs font-mono text-muted-foreground truncate">{image.sha256}</p>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              onClick={onKeep}
              variant={image.decision === 'keep' ? 'default' : 'outline'}
              className={`flex-1 transition-all ${
                image.decision === 'keep' ? 'bg-accent hover:bg-accent/90' : ''
              }`}
            >
              <Check size={16} weight="bold" className="mr-2" />
              Keep
            </Button>
            <Button
              onClick={onDelete}
              variant={image.decision === 'delete' ? 'destructive' : 'outline'}
              className="flex-1"
            >
              <Trash size={16} weight="bold" className="mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
