import type { MDXComponents } from 'mdx/types'

import AboutMdx from '@/content/snippets/about.mdx'
import { CompanyPill, companyLogo } from '@/components/globals/company-pill'
import { CompanyPopoverOverlay } from '@/components/globals/company-popover'
import { EmailMenu } from '@/components/globals/email-menu'
import { mdxComponents } from '@/components/mdx/mdx-components'

const DefaultLink = mdxComponents.a as React.ComponentType<
	React.ComponentProps<'a'>
>

// a mailto: link in the about text opens the email menu,
// and a link to a company website becomes a pill with its logo
const aboutComponents: MDXComponents = {
	a: ({ href, children, ...props }) => {
		if (href?.startsWith('mailto:')) {
			return (
				<EmailMenu email={href.slice('mailto:'.length)}>{children}</EmailMenu>
			)
		}
		const logo = companyLogo(href)
		if (href && logo) {
			return (
				<CompanyPill href={href} logo={logo}>
					{children}
				</CompanyPill>
			)
		}
		return (
			<DefaultLink href={href} {...props}>
				{children}
			</DefaultLink>
		)
	},
}

export default function Page() {
	return (
		<div className="post-wrapper mx-auto">
			<div className="stagger [--stagger-offset:3]">
				<AboutMdx components={aboutComponents} />
			</div>
			{/* one overlay for all the company popovers, outside the appear animation */}
			<CompanyPopoverOverlay />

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
