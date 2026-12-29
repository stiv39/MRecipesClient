import React from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import { ArticleCardProps } from './types'
import { RecipeImage } from '../recipeImage'

export const ArticleCard: React.FC<ArticleCardProps> = ({ article: { id, title, image, tags } }) => (
  <Link to={`/articles/${id}`} className="group flex flex-col gap-3.5">
    <span className="block overflow-hidden rounded-[14px]">
      <RecipeImage
        image={image}
        alt=""
        className="aspect-[4/3] w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
      />
    </span>
    <span className="flex flex-col gap-1">
      <span className="font-display text-[21px] leading-tight font-semibold tracking-[-0.01em] text-balance group-hover:underline">
        {title}
      </span>
      <span className="text-[15px] text-muted">{tags.join(', ')}</span>
    </span>
  </Link>
)

export const ArticleCardSkeleton: React.FC = () => (
  <div aria-hidden className="flex flex-col gap-3.5">
    <Skeleton variant="rounded" height="auto" sx={{ aspectRatio: '4 / 3', borderRadius: '14px' }} />
    <Skeleton variant="text" width="70%" sx={{ fontSize: 21 }} />
  </div>
)
