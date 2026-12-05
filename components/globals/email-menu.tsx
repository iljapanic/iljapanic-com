'use client'

import { useRef, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// the icon is decorative: the label stays the accessible name
const iconClass = 'size-[1em] shrink-0 text-muted-foreground'

// the copy icon and the check icon share one cell and swap with a short blur
const swapClass =
	'col-start-1 row-start-1 transition-[opacity,filter,scale] duration-200 ease-(--ease-out)'

export function EmailMenu({
	email,
	children,
}: {
	email: string
	children: React.ReactNode
}) {
	const [open, setOpen] = useState(false)
	const [copied, setCopied] = useState(false)
	const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

	const onOpenChange = (next: boolean) => {
		// a timer from an earlier copy must not close a menu that opened again
		clearTimeout(closeTimer.current)
		if (next) setCopied(false)
		setOpen(next)
	}

	const copy = async (event: Event) => {
		// keep the menu open, so that the row can confirm the copy
		event.preventDefault()
		await navigator.clipboard.writeText(email)
		setCopied(true)
		closeTimer.current = setTimeout(() => setOpen(false), 1000)
	}

	return (
		<DropdownMenu modal={false} open={open} onOpenChange={onOpenChange}>
			<DropdownMenuTrigger className="cursor-pointer rounded-[2px] underline decoration-muted-foreground underline-offset-2 outline-offset-2 transition-[text-decoration-color,scale] duration-150 ease-(--ease-out) focus-visible:outline-2 focus-visible:outline-foreground/50 motion-safe:active:scale-[0.97] data-[state=open]:decoration-foreground hover-fine:decoration-foreground">
				{children}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start" collisionPadding={16}>
				<DropdownMenuItem onSelect={copy}>
					<span className="grid shrink-0" aria-hidden="true">
						<Copy
							className={`${iconClass} ${swapClass} ${copied ? 'opacity-0 blur-[2px] motion-safe:scale-90' : ''}`}
						/>
						<Check
							className={`${iconClass} ${swapClass} ${copied ? '' : 'opacity-0 blur-[2px] motion-safe:scale-90'}`}
						/>
					</span>
					{copied ? 'Copied' : 'Copy address'}
				</DropdownMenuItem>
				{/* duration-0: the base link rule fades colours, but this row must react at once, like the row above */}
				<DropdownMenuItem asChild>
					<a href={`mailto:${email}`} className="no-underline duration-0">
						<Mail className={iconClass} aria-hidden="true" />
						Open mail app
					</a>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
