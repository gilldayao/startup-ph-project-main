import { useDialogState } from '../../hooks/useDialogState'
import MultipleArchiveDialog from '../Dialog/MultipleArchiveDialog'
import MultipleRestoreDialog from '../Dialog/MultipleRestoreDialog'
import { Button } from '../ui/button'

import { ActionService } from '@/types/types'

type DataTableMultipleSelectionProps = {
  selectedIds: string[]
  isArchiveMode: boolean
  actionService: ActionService
  setRowSelection: React.Dispatch<React.SetStateAction<any>>
}

export function DataTableMultipleSelection(props: DataTableMultipleSelectionProps) {
  const { selectedIds, isArchiveMode, actionService, setRowSelection } = props

  const {
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
  } = useDialogState()

  return (
    <div className="mb-4 flex items-center justify-between rounded-md bg-neutral-900 px-5 py-4">
      <p className="text-sm font-semibold text-neutral-100">{selectedIds.length} rows selected</p>
      {isArchiveMode ? (
        <>
          <Button variant="accent" onClick={openRestoreDialog}>
            Restore
          </Button>
          <MultipleRestoreDialog
            open={isRestoreDialogOpen}
            recordIds={selectedIds}
            onClose={closeRestoreDialog}
            onRestore={actionService.restore}
            setRowSelection={setRowSelection}
          />
        </>
      ) : (
        <>
          <Button variant="destructive" onClick={openDeleteDialog}>
            Archive
          </Button>
          <MultipleArchiveDialog
            open={isDeleteDialogOpen}
            recordIds={selectedIds}
            onClose={closeDeleteDialog}
            onDelete={actionService.delete}
            setRowSelection={setRowSelection}
          />
        </>
      )}
    </div>
  )
}
