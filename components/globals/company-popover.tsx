'use client'

import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	pillClass,
	pillNameClass,
	pillTriggerClass,
} from '@/components/globals/pill-style'

// a company pill that opens a few sentences about the work, and a link to the website
export function CompanyPopover({
	href,
	description,
	logo,
	children,
}: {
	href: string
	description: string
	// the logo mark, rendered on the server
	logo: React.ReactNode
	children: React.ReactNode
}) {
	// the address without the protocol, without www. and without a trailing slash
	const site = href
		.replace(/^https:\/\//, '')
		.replace(/^www\./, '')
		.replace(/\/$/, '')

	return (
		<Popover>
			<PopoverTrigger className={pillTriggerClass}>
				<span className={pillClass}>
					{logo}
					<span className={pillNameClass}>{children}</span>
				</span>
			</PopoverTrigger>
			{/* the surface and the motion of the email menu */}
			<PopoverContent
				align="start"
				collisionPadding={16}
				className="menu-content w-max max-w-[min(24rem,calc(100vw-32px))] rounded-[calc(var(--radius)+var(--rhythm)/8)] border bg-popover px-[calc(var(--rhythm)*5/8)] py-[calc(var(--rhythm)*3/8)] text-sm text-foreground shadow-md dark:bg-[hsl(var(--sand-4))]"
			>
				<p>{description}</p>
				<p className="mt-(--space-xs)">
					<a href={href} target="_blank" rel="noopener noreferrer">
						{site}
					</a>
				</p>
			</PopoverContent>
		</Popover>
	)
}
