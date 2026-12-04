import bookSections from '@/data/books.json'

export type Book = {
	slug: string
	title: string
	author: string | null
	url: string
	coverUrl: string | null
}

export type BookSection = {
	id: number
	title: string
	books: Book[]
}

export function getBookSections(): BookSection[] {
	return bookSections
}
