export type Author = {
  name: string
  avatar: string
  role: string
}

export type Post = {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: Author
  image: string
  date: string
  readTime: string
  featured: boolean
  tags: string[]
}

export type CategoryInfo = {
  name: string
  count: number
  color: string
}

export type SiteInfo = {
  name: string
  tagline: string
  description: string
  email: string
  social: {
    twitter: string
    github: string
    linkedin: string
    youtube: string
  }
}

export type BlogData = {
  posts: Post[]
  categories: CategoryInfo[]
  siteInfo: SiteInfo
}
