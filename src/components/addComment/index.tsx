import React, { useState } from 'react'
import { AddCommentProps } from './types'
import { Alert, Button, Grid, TextField, Typography } from '@mui/material'
import useAddArticleComment from '../../hooks/useAddArticleComment'
import { getErrorMessage } from '../../utils/apiError'

// Same limits as in the API
const MAX_NAME_LENGTH = 100
const MAX_TEXT_LENGTH = 2000

export const AddComment: React.FC<AddCommentProps> = ({ id, articleId }) => {
  const [commentName, setCommentName] = useState<string>('')
  const [commentText, setCommentText] = useState<string>('')

  const { mutate, isLoading, isSuccess, error } = useAddArticleComment(articleId)

  const handleSubmit = () => {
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
    <Grid container key={id}>
      <Grid item xs={12}>
        <Typography textAlign={'left'}> Add comment</Typography>
      </Grid>
      <Grid item xs={12}>
        <TextField
          variant="outlined"
          placeholder="name"
          fullWidth={true}
          value={commentName}
          inputProps={{ maxLength: MAX_NAME_LENGTH }}
          onChange={(e) => setCommentName(e.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          sx={{ marginTop: 5 }}
          multiline={true}
          minRows={5}
          fullWidth={true}
          placeholder="text"
          value={commentText}
          inputProps={{ maxLength: MAX_TEXT_LENGTH }}
          helperText={`${commentText.length}/${MAX_TEXT_LENGTH}`}
          onChange={(e) => setCommentText(e.target.value)}
        />
      </Grid>
      {error ? (
        <Grid item xs={12} marginTop={2}>
          <Alert severity="error">{getErrorMessage(error)}</Alert>
        </Grid>
      ) : null}
      {isSuccess && (
        <Grid item xs={12} marginTop={2}>
          <Alert severity="success">Komentár bol pridaný.</Alert>
        </Grid>
      )}
      <Grid item xs={12}>
        <Button
          onClick={() => handleSubmit()}
          disabled={isLoading || commentName.trim() === '' || commentText.trim() === ''}
        >
          Pridaj komentár
        </Button>
      </Grid>
    </Grid>
  )
}
