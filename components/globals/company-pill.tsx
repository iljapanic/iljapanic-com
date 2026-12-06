import fs from 'fs'
import path from 'path'

type Logo = {
	file: string
	// the colour of a mark that uses currentColor
	className?: string
}

// the companies of the about text: the host of each website and its logo mark
const logos: Record<string, Logo> = {
	'www.avast.com': { file: 'avast.svg' },
	'www.gooddata.ai': { file: 'gooddata.svg' },
	'phrase.com': { file: 'phrase.svg' },
	'www.understandhq.com': { file: 'understand.svg' },
	'www.explorers.org': { file: 'explorers.svg' },
	// the TAH blue is too dark on the dark background, so there it takes the text colour
	'tah-centre.org': {
		file: 'tah.svg',
		className: 'text-[#0000FF] dark:text-inherit',
	},
}

export function companyLogo(href: string | undefined) {
	if (!href?.startsWith('https://')) return undefined
	return logos[new URL(href).hostname]
}

// the logo is inline SVG, so that a mark of one colour can use the text colour
function readLogo(file: string) {
	return fs
		.readFileSync(path.join(process.cwd(), 'public/images/logos', file), 'utf8')
		.trim()
}

// a link that reads like the text around it, and shows a pill on hover
export function CompanyPill({
	href,
	logo,
	children,
}: {
	href: string
	logo: Logo
	children: React.ReactNode
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="group -mx-[0.3em] rounded-full px-[0.3em] py-[0.1em] whitespace-nowrap no-underline outline-offset-0 transition-[background-color] duration-150 ease-(--ease-out) focus-visible:bg-foreground/6 focus-visible:outline-2 focus-visible:outline-foreground/50 active:bg-foreground/10 hover-fine:bg-foreground/6 hover-fine:active:bg-foreground/10"
		>
			<span
				aria-hidden="true"
				className={`mr-[0.25em] inline-block size-[0.875em] align-[-0.1em] opacity-75 grayscale-35 transition-[opacity,filter] duration-150 ease-(--ease-out) *:block *:size-full group-focus-visible:opacity-100 group-focus-visible:filter-none group-hover-fine:opacity-100 group-hover-fine:filter-none ${logo.className ?? ''}`}
				dangerouslySetInnerHTML={{ __html: readLogo(logo.file) }}
			/>
			{children}
		</a>
	)
}
