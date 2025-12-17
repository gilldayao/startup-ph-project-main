import { useState } from 'react'

export const useDialogState = () => {
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isRestoreDialogOpen, setIsRestoreDialogOpen] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const openViewDialog = () => {
    setIsViewDialogOpen(true)
  }

  const closeViewDialog = () => {
    setIsViewDialogOpen(false)
  }

  const openEditDialog = () => {
    setIsEditDialogOpen(true)
  }

  const closeEditDialog = () => {
    setIsEditDialogOpen(false)
  }

  const openDeleteDialog = () => {
    setIsDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => {
    setIsDeleteDialogOpen(false)
  }

  const openRestoreDialog = () => {
    setIsRestoreDialogOpen(true)
  }

  const closeRestoreDialog = () => {
    setIsRestoreDialogOpen(false)
  }

  const openAddDialog = () => {
    setIsAddDialogOpen(true)
  }

  const closeAddDialog = () => {
    setIsAddDialogOpen(false)
  }

  return {
    isViewDialogOpen,
    isEditDialogOpen,
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    isAddDialogOpen,
    openViewDialog,
    closeViewDialog,
    openEditDialog,
    closeEditDialog,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
    openAddDialog,
    closeAddDialog,
  }
}
