// src/components/FavoriteButton.tsx
'use client'

import { useSyncExternalStore } from 'react'
import type { Movie } from "@/types";
import { useFavoriteStore } from '@/store/favoriteStore'
import { Button } from '@/components/ui/button'

interface FavoriteButtonProps {
  movie: Movie
  iconOnly?: boolean
}

export default function FavoriteButton({ movie, iconOnly }: FavoriteButtonProps) {
  // localStorage 기반 Zustand store는 클라이언트에서 동기적으로 읽혀
  // 서버 렌더 결과(favorites:[])와 달라지므로 hydration mismatch가 발생한다.
  // mounted 이후에만 실제 store 값을 반영해 서버/클라이언트 초기 렌더를 일치시킨다.
  const isClient = useSyncExternalStore(
    () => () => {},  // 구독 불필요
    () => true,      // 브라우저 스냅샷
    () => false,     // 서버 스냅샷
  )

  const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore()
  const favorited = isClient && isFavorite(movie.id)

  function handleClick(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (favorited) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
  }

  if (iconOnly) {
    return (
      <button
        onClick={handleClick}
        className="text-xl text-yellow-400 drop-shadow bg-white rounded-full py-1 px-2"
        aria-label={favorited ? '즐겨찾기 해제' : '즐겨찾기 추가'}
      >
        {favorited ? '★' : '☆'}
      </button>
    )
  }

  return (
    <Button
      onClick={handleClick}
      variant={favorited ? 'default' : 'outline'}
    >
      {favorited ? '★ 즐겨찾기 해제' : '☆ 즐겨찾기 추가'}
    </Button>
  )
}