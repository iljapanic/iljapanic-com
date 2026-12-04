import { notFound } from 'next/navigation'

import NowMdx from '@/content/snippets/now.mdx'
import AboutMdx from '@/content/snippets/about.mdx'
import { Tabs } from '@/components/globals/tabs'

export const dynamic = 'force-dynamic'

const tabs = [
	{ id: 'about', label: 'About' },
	{ id: 'commonplace', label: 'Commonplace' },
]

export default async function Page({
	searchParams,
}: {
	searchParams: Promise<{ tab?: string }>
}) {
	const { tab = 'about' } = await searchParams
	if (!tabs.some((t) => t.id === tab)) notFound()

	return (
		<div className="post-wrapper mx-auto">
			<Tabs tabs={tabs} active={tab} />

			<div key={tab} className="stagger mt-10">
				{tab === 'about' && (
					<>
						<p className="mt-0">Crafting intentional software experiences.</p>
						<p className="mt-0">
							Exploring the intersections of technologies and living systems.
						</p>

						<h2 className="mt-12">Now</h2>
						<NowMdx />

						<h2 className="mt-12">About</h2>
						<AboutMdx />
					</>
				)}

				{tab === 'commonplace' && (
					<p className="mt-0 text-muted-foreground">Coming soon.</p>
				)}
			</div>

			{/*<section className="mt-20">
				<h2>Academic writing</h2>
				<div className="mt-4">
					{articles && articles.length > 0 && <PostsList posts={articles} />}
				</div>
			</section>*/}

			{/*<section className="mt-20">
				<h2>Garden</h2>

				<div className="mt-4">
					{garden && garden.length > 0 && (
						<div className="grid grid-cols-2 gap-4">
							{garden.map((note) => (
								<Link
									key={note.slug}
									href={`/${note.slug}`}
									className="-mx-2 inline-block w-fit rounded-md px-2 py-1 no-underline hover:bg-muted"
								>
									{note.title}
								</Link>
							))}
						</div>
					)}
				</div>

				<SectionLink href="/garden">Explore the garden</SectionLink>
			</section>*/}

			{/*<section className="mt-20">
				<h2>Bookshelf</h2>

				<div className="lg:hidden">
					<BooksGrid books={randomBooks} />
				</div>

				<div className="hidden lg:block">
					<BooksGrid books={randomBooks.slice(0, 4)} />
				</div>

				<SectionLink href="/bookshelf">Browse the bookshelf</SectionLink>
			</section>*/}
		</div>
	)
}
