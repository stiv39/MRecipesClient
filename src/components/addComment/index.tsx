import React, { FormEvent, useState } from 'react'
import { Alert } from '@mui/material'
import { AddCommentProps } from './types'
import useAddArticleComment from '../../hooks/useAddArticleComment'
import { getErrorMessage } from '../../utils/apiError'

// Same limits as in the API
const MAX_NAME_LENGTH = 100
const MAX_TEXT_LENGTH = 2000

export const AddComment: React.FC<AddCommentProps> = ({ articleId }) => {
  const [commentName, setCommentName] = useState<string>('')
  const [commentText, setCommentText] = useState<string>('')

  const { mutate, isLoading, isSuccess, error } = useAddArticleComment(articleId)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    mutate(
      { articleId: articleId, description: commentText, name: commentName },
      {
        // Keep the text when saving fails, so it can be sent again
        onSuccess: () => {
          setCommentName('')
          setCommentText('')
        },
      }
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
      <h3 className="font-display text-[23px] leading-tight font-semibold">Pridaj komentár</h3>
      <div>
        <label htmlFor="comment-name" className="field-label">
          Meno
        </label>
        <input
          id="comment-name"
          className="field"
          value={commentName}
          maxLength={MAX_NAME_LENGTH}
          onChange={(e) => setCommentName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="comment-text" className="field-label">
          Komentár
        </label>
        <textarea
          id="comment-text"
          className="field block resize-y"
          rows={4}
          value={commentText}
          maxLength={MAX_TEXT_LENGTH}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <p className="mt-1.5 text-right text-sm text-muted">{`${commentText.length}/${MAX_TEXT_LENGTH}`}</p>
      </div>
      {error ? <Alert severity="error">{getErrorMessage(error)}</Alert> : null}
      {isSuccess && <Alert severity="success">Komentár bol pridaný.</Alert>}
      <div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || commentName.trim() === '' || commentText.trim() === ''}
        >
          Odoslať komentár
        </button>
      </div>
    </form>
  )
}
