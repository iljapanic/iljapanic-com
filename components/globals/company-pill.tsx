import fs from 'fs'
import path from 'path'

import notes from '@/data/company-notes.json'
import { CompanyPopover } from '@/components/globals/company-popover'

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
	'resolve.global': { file: 'resolve.svg' },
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

// the text of each popover, by the host of the website: a few sentences, and the
// years of the work ("2021", "2019–2022" or "2025–now")
const companyNotes: Record<string, { description?: string; years?: string }> =
	notes

// a pill that reads like the text around it, and opens a popover about the work
export function CompanyPill({
	href,
	logo,
	children,
}: {
	href: string
	logo: Logo
	children: React.ReactNode
}) {
	const host = new URL(href).hostname
	const description = companyNotes[host]?.description
	if (!description) {
		throw new Error(`No description for ${host} in data/company-notes.json`)
	}
	const years = companyNotes[host]?.years
	if (!years) {
		throw new Error(`No years for ${host} in data/company-notes.json`)
	}

	return (
		<CompanyPopover
			href={href}
			description={description}
			years={years}
			logo={
				<span
					aria-hidden="true"
					className={`mr-[0.25em] inline-block size-[0.875em] align-[-0.1em] opacity-75 grayscale-35 transition-[opacity,filter] duration-150 ease-(--ease-out) *:block *:size-full group-focus-visible:opacity-100 group-focus-visible:filter-none group-data-[state=open]:opacity-100 group-data-[state=open]:filter-none group-data-[state=open]:duration-180 group-hover-fine:opacity-100 group-hover-fine:filter-none ${logo.className ?? ''}`}
					dangerouslySetInnerHTML={{ __html: readLogo(logo.file) }}
				/>
			}
		>
			{children}
		</CompanyPopover>
	)
}
