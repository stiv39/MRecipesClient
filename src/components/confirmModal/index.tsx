import * as React from 'react'
import Dialog from '@mui/material/Dialog'
import { ConfirmModalProps } from './types'

export const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, articleName, handleOpen, onSubmit }) => {
  const handleClose = () => {
    handleOpen(false)
  }

  const handleSubmit = () => {
    handleOpen(false)
    onSubmit()
  }

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      slotProps={{ backdrop: { sx: { backgroundColor: 'rgba(12, 30, 23, 0.6)' } } }}
      PaperProps={{ sx: { borderRadius: '18px', padding: '32px', width: '100%', maxWidth: 440, margin: '20px' } }}
    >
      <h2 id="alert-dialog-title" className="font-display text-[27px] leading-tight font-bold tracking-[-0.02em]">
        Vymazať recept?
      </h2>
      <p id="alert-dialog-description" className="mt-3.5 break-words">
        <strong className="font-semibold">{articleName}</strong> sa natrvalo odstráni aj s komentármi.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <button type="button" onClick={handleClose} className="btn btn-outline flex-1">
          Ponechať
        </button>
        <button type="button" onClick={handleSubmit} className="btn btn-danger flex-1">
          Vymazať
        </button>
      </div>
    </Dialog>
  )
}
