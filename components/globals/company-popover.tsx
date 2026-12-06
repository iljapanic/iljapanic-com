'use client'

import { useSyncExternalStore } from 'react'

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

// One company popover is open at a time, shared by all the pills.
// A click on another pill switches in one render: the overlay stays,
// and the two popovers change with no motion.
let openHref: string | null = null
// the last change went from one popover straight to another
let switching = false
// a pill is under a pressed pointer: the open popover waits for its click
let pillPressed = false
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
	listeners.add(listener)
	return () => {
		listeners.delete(listener)
	}
}

function setOpenHref(next: string | null) {
	switching = openHref !== null && next !== null
	openHref = next
	listeners.forEach((listener) => listener())
}

function pressPill() {
	pillPressed = true
	const release = () => {
		pillPressed = false
	}
	window.addEventListener('pointerup', release, { once: true, capture: true })
	window.addEventListener('pointercancel', release, {
		once: true,
		capture: true,
	})
}

// a soft dim and blur of the page while a company popover is open
export function CompanyPopoverOverlay() {
	const open = useSyncExternalStore(
		subscribe,
		() => openHref !== null,
		() => false,
	)
	return (
		<div
			aria-hidden="true"
			data-state={open ? 'open' : 'closed'}
			className="popover-overlay"
		/>
	)
}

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

	const open = useSyncExternalStore(
		subscribe,
		() => openHref === href,
		() => false,
	)

	const onOpenChange = (next: boolean) => {
		if (next) setOpenHref(href)
		// a popover that another pill replaced does not close the new one
		else if (openHref === href) setOpenHref(null)
	}

	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			{/* while open, the pill sits above the overlay */}
			<PopoverTrigger
				onPointerDownCapture={pressPill}
				className={`${pillTriggerClass} data-[state=open]:relative data-[state=open]:z-45`}
			>
				<span className={pillClass}>
					{logo}
					<span className={pillNameClass}>{children}</span>
				</span>
			</PopoverTrigger>
			{/* the surface and the motion of the email menu, with no motion on a switch */}
			<PopoverContent
				align="start"
				collisionPadding={16}
				data-switch={switching ? '' : undefined}
				onInteractOutside={(event) => {
					if (pillPressed) event.preventDefault()
				}}
				onCloseAutoFocus={(event) => {
					// on a switch, the focus goes to the new popover, not back to this pill
					if (switching) event.preventDefault()
				}}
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
