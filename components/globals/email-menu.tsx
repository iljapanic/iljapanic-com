'use client'

import { useState } from 'react'

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function EmailMenu({
	email,
	children,
}: {
	email: string
	children: React.ReactNode
}) {
	const [open, setOpen] = useState(false)
	const [copied, setCopied] = useState(false)

	const onOpenChange = (next: boolean) => {
		if (next) setCopied(false)
		setOpen(next)
	}

	const copy = async (event: Event) => {
		// keep the menu open, so that the label can confirm the copy
		event.preventDefault()
		await navigator.clipboard.writeText(email)
		setCopied(true)
		setTimeout(() => setOpen(false), 1000)
	}

	return (
		<DropdownMenu modal={false} open={open} onOpenChange={onOpenChange}>
			<DropdownMenuTrigger className="underline decoration-muted-foreground underline-offset-2 transition-colors duration-200 hover:decoration-foreground">
				{children}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				<DropdownMenuItem onSelect={copy}>
					{copied ? 'Copied' : 'Copy address'}
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<a href={`mailto:${email}`} className="no-underline">
						Open mail app
					</a>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
