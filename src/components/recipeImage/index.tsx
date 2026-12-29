import React from 'react'
import { Image } from 'lucide-react'

type RecipeImageProps = {
  image?: string
  alt: string
  className?: string
}

// Images come from the API as base64
export const RecipeImage: React.FC<RecipeImageProps> = ({ image, alt, className = '' }) =>
  image ? (
    <img src={`data:image/jpeg;base64,${image}`} alt={alt} className={`block object-cover ${className}`} />
  ) : (
    <span className={`flex items-center justify-center bg-mint text-edge ${className}`}>
      <Image aria-hidden size={32} strokeWidth={1.5} />
    </span>
  )
