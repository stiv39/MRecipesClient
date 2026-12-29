import { Alert, Button, Grid, TextField, Typography, Input, Box, Checkbox, Stack } from '@mui/material'
import { ChangeEvent, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import useAddNewArticle from '../hooks/useAddNewArticle'
import useArticle from '../hooks/useArticle'
import useUpdateArticle from '../hooks/useUpdateArticle'
import useCategories from '../hooks/useCategories'
import { getErrorMessage } from '../utils/apiError'

export const AdminArticleDetailPage: React.FC = () => {
  const navigate = useNavigate()

  const { articleId } = useParams()

  const token = localStorage.getItem('mrecipestoken')

  useEffect(() => {
    if (!token || token.length === 0) {
      navigate('/admin/login')
    }
  }, [token])

  const { data, isLoading } = useArticle(articleId!)
  const { data: categories } = useCategories()

  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [steps, setSteps] = useState<string[]>([''])
  const [tags, setTags] = useState<string[]>([])
  const [ingredients, setIngredients] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const ingredientList = ingredients
    .split('\n')
    .map((ingredient) => ingredient.trim())
    .filter((ingredient) => ingredient.length > 0)

  const { mutate: create, isLoading: isCreating, error: createError } = useAddNewArticle({
    title: title,
    description: description,
    steps: steps,
    ingredients: ingredientList,
    tags: tags,
  })

  const { mutate: update, isLoading: isUpdating, isSuccess: isUpdated, error: updateError } = useUpdateArticle()

  const saveError = createError ?? updateError
  const isSaveDisabled =
    isCreating ||
    isUpdating ||
    title.trim() === '' ||
    description.trim() === '' ||
    !steps.some((step) => step.trim() !== '') ||
    tags.length === 0 ||
    ingredientList.length === 0

  useEffect(() => {
    if (data) {
      setTitle(data.title)
      setDescription(data.description)
      setTags(data.tags)
      setIngredients(data.ingredients.join('\n'))
      setSteps(data.steps)
    }
  }, [data])

  useEffect(() => {
    console.log('file path: ', setSelectedFile)
  }, [setSelectedFile])

  const handleSubmit = () => {
    const formData = new FormData()

    formData.append(
      'dto',
      JSON.stringify({
        title: title,
        description: description,
        steps: steps,
        ingredients: ingredientList,
        tags: tags,
      })
    )

    if (selectedFile != null) {
      formData.append('image', selectedFile)
    }

    create(
      {
        article: {
          title: title,
          description: description,
          steps: steps,
          ingredients: ingredientList,
          tags: tags,
          image: formData,
        },
        token: token ?? '',
      },
      { onSuccess: () => navigate('/admin/articles') }
    )
  }

  const handleEdit = () => {
    let formData
    formData = new FormData()
    formData.append(
      'dto',
      JSON.stringify({
        id: data?.id,
        title: title,
        description: description,
        steps: steps,
        ingredients: ingredientList,
        tags: tags,
      })
    )

    if (selectedFile != null) {
      formData.append('image', selectedFile)
    }

    update({
      article: {
        title: title,
        description: description,
        steps: steps,
        ingredients: ingredientList,
        tags: tags,
        id: data?.id,
        image: formData,
      },
      token: token ?? '',
    })
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleTagChange = (tag: string, checked: boolean) => {
    setTags(checked ? [...tags, tag] : tags.filter((t) => t !== tag))
  }

  const goBack = () => navigate('/admin')

  return (
    <Grid container>
      <Grid item xs={12} display={'flex'} justifyContent={'space-between'}>
        <Typography>Pridaj novy recept</Typography>
        <Button onClick={goBack}>Back</Button>
      </Grid>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <>
          <Grid item xs={12} marginTop={4}>
            <Typography>Nazov</Typography>
            <TextField placeholder="" fullWidth value={title} onChange={(e) => setTitle(e?.target.value)} />
          </Grid>
          <Grid item xs={12} marginTop={4}>
            <Typography>Popis</Typography>
            <TextField
              placeholder=""
              multiline
              minRows={10}
              fullWidth
              value={description}
              onChange={(e) => setDescription(e?.target.value)}
            />
          </Grid>

          <Grid item xs={12} marginTop={4}>
            <Typography>{'Postup'}</Typography>
            {steps.map((step, i) => (
              <div key={i + 100} style={{ display: 'flex', marginTop: 15 }}>
                <TextField
                  placeholder=""
                  multiline
                  minRows={5}
                  fullWidth
                  value={step}
                  onChange={(event) => {
                    const newSteps = [...steps]
                    newSteps[i] = event.target.value
                    setSteps(newSteps)
                  }}
                />
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => setSteps([...steps.filter((_, index) => index !== i)])}
                >
                  Delete
                </Button>
              </div>
            ))}
            <Button onClick={() => setSteps([...steps, ''])}>Add step</Button>
          </Grid>

          <Grid item xs={12} marginTop={4}>
            <Typography>{'Tags'}</Typography>
            <Stack direction={'row'} spacing={'20px'}>
              {categories?.map((x) => (
                <Box component={'div'} key={x.tagId}>
                  <Typography variant="subtitle1">{x.name}</Typography>
                  <Checkbox checked={tags.includes(x.name)} value={x.name} onChange={(e) => handleTagChange(x.name, e.target.checked)} />
                </Box>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} marginTop={4}>
            <Typography>{'Ingrediencie (kazda na novy riadok)'}</Typography>
            <TextField
              placeholder=""
              fullWidth
              value={ingredients}
              onChange={(e) => setIngredients(e?.target.value)}
              multiline
              minRows={5}
            />
          </Grid>
          <Grid item xs={12} marginTop={4}>
            <Input
              type="file"
              inputProps={{ accept: 'image/jpeg,image/png,image/gif,image/webp' }}
              onChange={handleFileChange}
            />
            <p>{selectedFile?.name}</p>
          </Grid>
          <Grid item xs={12} marginTop={4}>
            {saveError ? <Alert severity="error">{getErrorMessage(saveError)}</Alert> : null}
            {isUpdated && <Alert severity="success">Recept bol uložený.</Alert>}
            {articleId && articleId.length > 0 ? (
              <Button
                onClick={handleEdit}
                disabled={isSaveDisabled}
              >
                Edit
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSaveDisabled}
              >
                Pridaj clanok
              </Button>
            )}
          </Grid>
        </>
      )}
    </Grid>
  )
}
