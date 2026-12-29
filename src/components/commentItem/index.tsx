import React from 'react'
import { CommentProps } from './types'
import { FormatDate } from '../../utils/utils'

export const CommentItem: React.FC<CommentProps> = ({ text, name, date }) => (
  <li className="flex gap-3.5">
    <span
      aria-hidden
      className="flex size-11 flex-none items-center justify-center rounded-full bg-saffron font-bold uppercase"
    >
      {name.trim().charAt(0)}
    </span>
    <div className="min-w-0">
      <p className="font-semibold break-words">{name}</p>
      <p className="text-sm text-muted">{FormatDate(date)}</p>
      <p className="mt-1.5 break-words whitespace-pre-line">{text}</p>
    </div>
  </li>
)
