declare module 'virtual:content-index' {
  type Entry = {
    file: string
    slug: string
    frontmatter: Record<string, unknown>
    words: number
    headings: { depth: 2 | 3; text: string; id: string }[]
  }
  const index: Record<'projects' | 'writing' | 'garden' | 'workshops', Entry[]>
  export default index
}
