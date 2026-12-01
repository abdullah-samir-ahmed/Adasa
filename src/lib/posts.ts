import rawData from "@/data.json"
import type { BlogData, CategoryInfo, Post } from "@/types/blog"

export const blogData = rawData as BlogData

export type ParsedSection = {
  id: string
  heading: string
  paragraphs: string[]
}

export type ParsedArticleContent = {
  intro: string[]
  sections: ParsedSection[]
}

export function parseArticleContent(content: string): ParsedArticleContent {
  const blocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)

  const intro: string[] = []
  const sections: ParsedSection[] = []
  let currentSection: ParsedSection | null = null

  for (const block of blocks) {
    if (block.startsWith("## ")) {
      const heading = block.slice(3).trim()
      currentSection = {
        id: `section-${sections.length + 1}`,
        heading,
        paragraphs: [],
      }
      sections.push(currentSection)
    } else if (currentSection) {
      currentSection.paragraphs.push(block)
    } else {
      intro.push(block)
    }
  }

  return { intro, sections }
}

export function getCategoriesWithCounts(
  posts: Post[] = blogData.posts,
  categories: CategoryInfo[] = blogData.categories
): CategoryInfo[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1)
  }

  return categories.map((cat) => ({
    ...cat,
    count: counts.get(cat.name) ?? cat.count,
  }))
}

export function getRelatedPosts(
  posts: Post[],
  currentPost: Post,
  limit = 3
): Post[] {
  const sameCategory = posts.filter(
    (p) => p.id !== currentPost.id && p.category === currentPost.category
  )
  const otherPosts = posts.filter(
    (p) => p.id !== currentPost.id && p.category !== currentPost.category
  )
  return [...sameCategory, ...otherPosts].slice(0, limit)
}

export function formatArabicDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) {
    return isoDate
  }

  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed)
}

export function getUniqueAuthorsCount(posts: Post[] = blogData.posts): number {
  return new Set(posts.map((post) => post.author.name)).size
}
