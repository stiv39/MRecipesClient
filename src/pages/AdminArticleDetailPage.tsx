import { Alert, Skeleton } from '@mui/material'
import { ArrowLeft, Image, Plus, Trash2 } from 'lucide-react'
import { ChangeEvent, FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { RecipeImage } from '../components'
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

  const { data, isLoading, error: loadError } = useArticle(articleId!)
  const { data: categories } = useCategories()

  const [title, setTitle] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [steps, setSteps] = useState<string[]>([''])
  const [tags, setTags] = useState<string[]>([])
  const [ingredients, setIngredients] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')

  const ingredientList = ingredients
    .split('\n')
    .map((ingredient) => ingredient.trim())
    .filter((ingredient) => ingredient.length > 0)

  const { mutate: create, isLoading: isCreating, error: createError } = useAddNewArticle()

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

  // Show the chosen photo before it is saved
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl('')
      return
    }

    const url = URL.createObjectURL(selectedFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [selectedFile])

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
    // Closing the file dialog without a choice keeps the current photo
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleTagChange = (tag: string, checked: boolean) => {
    setTags(checked ? [...tags, tag] : tags.filter((t) => t !== tag))
  }

  const handleStepChange = (index: number, value: string) => {
    setSteps(steps.map((step, i) => (i === index ? value : step)))
  }

  const isEdit = !!articleId && articleId.length > 0
  const hasPhoto = previewUrl !== '' || !!data?.image

  const handleSave = (e: FormEvent) => {
    e.preventDefault()

    if (isEdit) {
      handleEdit()
    } else {
      handleSubmit()
    }
  }

  return (
    <div className="wrap flex flex-col gap-9 pt-12 pb-20">
      <div className="flex flex-col gap-2">
        <Link
          to="/admin/articles"
          className="inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold hover:underline"
        >
          <ArrowLeft aria-hidden size={18} />
          Späť na recepty
        </Link>
        <h1 className="title-lg">{isEdit ? 'Upraviť recept' : 'Pridať recept'}</h1>
      </div>

      {isLoading ? (
        <div aria-busy className="flex flex-col gap-7">
          <Skeleton variant="rounded" height={50} />
          <Skeleton variant="rounded" height={200} />
          <Skeleton variant="rounded" height={300} />
        </div>
      ) : isEdit && !data ? (
        <Alert severity="error">{loadError ? getErrorMessage(loadError) : 'Tento recept sa nenašiel.'}</Alert>
      ) : (
        <form onSubmit={handleSave} className="flex flex-wrap items-start gap-x-14 gap-y-10">
          <div className="flex min-w-0 flex-[2_1_min(500px,100%)] flex-col gap-7">
            <div>
              <label htmlFor="recipe-title" className="field-label">
                Názov
              </label>
              <input
                id="recipe-title"
                className="field text-lg"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="recipe-description" className="field-label">
                Popis
              </label>
              <textarea
                id="recipe-description"
                className="field block field-sizing-content min-h-48 resize-y"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="recipe-ingredients" className="field-label">
                Ingrediencie, každá na nový riadok
              </label>
              <textarea
                id="recipe-ingredients"
                className="field block field-sizing-content min-h-48 resize-y"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
              />
            </div>
            <div role="group" aria-label="Postup" className="flex flex-col gap-3.5">
              <p className="text-base font-semibold">Postup</p>
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-[7px] flex size-9 flex-none items-center justify-center rounded-full bg-leaf font-display text-base font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <textarea
                    aria-label={`Krok ${i + 1}`}
                    className="field block field-sizing-content min-h-28 min-w-0 flex-1 resize-y"
                    value={step}
                    onChange={(e) => handleStepChange(i, e.target.value)}
                  />
                  <button
                    type="button"
                    aria-label={`Odstrániť krok ${i + 1}`}
                    className="btn btn-outline mt-[3px] min-h-11 w-11 flex-none p-0 text-tomato"
                    onClick={() => setSteps(steps.filter((_, index) => index !== i))}
                  >
                    <Trash2 aria-hidden size={18} />
                  </button>
                </div>
              ))}
              <div className="pl-12">
                <button type="button" onClick={() => setSteps([...steps, ''])} className="btn btn-outline">
                  <Plus aria-hidden size={18} />
                  Pridať krok
                </button>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_min(320px,100%)] flex-col gap-7">
            <div className="flex flex-col gap-2.5">
              <p className="text-base font-semibold">Fotka</p>
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Nová fotka receptu"
                  className="aspect-[3/2] w-full rounded-[14px] object-cover"
                />
              ) : (
                <RecipeImage
                  image={data?.image}
                  alt="Aktuálna fotka receptu"
                  className="aspect-[3/2] w-full rounded-[14px]"
                />
              )}
              <label className="btn btn-outline cursor-pointer focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-saffron">
                <Image aria-hidden size={20} />
                {hasPhoto ? 'Vymeniť fotku' : 'Pridať fotku'}
                <input
                  type="file"
                  className="sr-only"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleFileChange}
                />
              </label>
              <p className="text-sm break-words text-muted">{selectedFile?.name ?? 'JPEG, PNG, GIF alebo WebP'}</p>
            </div>

            <div role="group" aria-label="Kategórie" className="flex flex-col gap-2.5">
              <p className="text-base font-semibold">Kategórie</p>
              <div className="flex flex-wrap gap-2">
                {categories?.map(({ tagId, name }) => (
                  <button
                    key={tagId}
                    type="button"
                    className="chip"
                    aria-pressed={tags.includes(name)}
                    onClick={() => handleTagChange(name, !tags.includes(name))}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-line pt-6">
              <button type="submit" disabled={isSaveDisabled} className="btn btn-primary min-h-[52px]">
                Uložiť recept
              </button>
              {saveError ? <Alert severity="error">{getErrorMessage(saveError)}</Alert> : null}
              {isUpdated && <Alert severity="success">Recept bol uložený.</Alert>}
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
