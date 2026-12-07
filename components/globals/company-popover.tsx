'use client'

import { useRef, useSyncExternalStore } from 'react'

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
// the open popover follows the mouse: it opened on hover, and no click pinned it
let hoverOpen = false
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
	listeners.add(listener)
	return () => {
		listeners.delete(listener)
	}
}

function setOpenHref(next: string | null, byHover = false) {
	clearHoverTimers()
	switching = openHref !== null && next !== null
	openHref = next
	hoverOpen = next !== null && byHover
	listeners.forEach((listener) => listener())
}

/*
  With a mouse, a company popover opens on hover. Touch keeps the tap, because
  only a pointer of the type "mouse" (also a trackpad) starts these timers.
  - The open waits 180 ms, the duration of the open motion, so that a pointer
    that only crosses a pill on its way through the text opens nothing.
  - While a popover is open, a hover on another pill switches at once.
  - The close waits 300 ms after the pointer leaves the pill and the popover,
    so that the pointer can go into the popover, or on to the next pill.
  - A popover that a click or the keyboard opened does not follow the mouse.
*/
const hoverOpenDelay = 180
const hoverCloseDelay = 300
let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined

function clearHoverTimers() {
	clearTimeout(openTimer)
	clearTimeout(closeTimer)
}

function hoverPill(href: string) {
	clearHoverTimers()
	if (openHref === href) return
	if (openHref !== null && !hoverOpen) return
	if (openHref !== null) setOpenHref(href, true)
	else openTimer = setTimeout(() => setOpenHref(href, true), hoverOpenDelay)
}

function hoverPopover(href: string) {
	if (openHref === href) clearTimeout(closeTimer)
}

function leavePill() {
	clearTimeout(openTimer)
	if (!hoverOpen) return
	clearTimeout(closeTimer)
	closeTimer = setTimeout(() => setOpenHref(null), hoverCloseDelay)
}

// a click on a pill that the hover opened keeps the popover open, until a click outside or Escape
function pinPill(href: string) {
	if (openHref !== href || !hoverOpen) return false
	clearHoverTimers()
	hoverOpen = false
	return true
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
	years,
	logo,
	children,
}: {
	href: string
	description: string
	// "2021", "2019–2022" or "2025–now"
	years: string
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

	// the popover opened on hover: the focus stays where it is, on the open and on the close
	const openedByHover = useRef(false)

	const onOpenChange = (next: boolean) => {
		if (next) setOpenHref(href)
		// a popover that another pill replaced does not close the new one
		else if (openHref === href) setOpenHref(null)
	}

	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			{/*
				While open, the pill sits above the overlay. After a close it stays
				there until the overlay has faded out (120 ms), so that it does not
				go soft under the fading overlay. A switch drops it at once.
			*/}
			<PopoverTrigger
				onPointerDownCapture={pressPill}
				onPointerEnter={(event) => {
					if (event.pointerType === 'mouse') hoverPill(href)
				}}
				onPointerLeave={(event) => {
					if (event.pointerType === 'mouse') leavePill()
				}}
				onClick={(event) => {
					// stop the toggle of Radix, which closes the popover
					if (pinPill(href)) {
						openedByHover.current = false
						event.preventDefault()
					}
				}}
				data-switch={switching ? '' : undefined}
				className={`${pillTriggerClass} relative z-0 transition-[z-index] delay-120 duration-0 data-switch:delay-0 data-[state=open]:z-45 data-[state=open]:delay-0`}
			>
				{/* the pill changes to its open state with the popover and the overlay, in 180 ms */}
				<span className={`${pillClass} group-data-[state=open]:duration-180`}>
					{logo}
					<span
						className={`${pillNameClass} group-data-[state=open]:after:duration-180`}
					>
						{children}
					</span>
				</span>
			</PopoverTrigger>
			{/*
				The surface of the email menu. The motion of the email menu, with a soft
				focus added, and no motion on a switch.
				The padding is optical: the first line has no top margin, so that the
				space to the capital letters at the top, to the text at the left and to
				the baseline at the bottom is the same.
			*/}
			<PopoverContent
				align="start"
				collisionPadding={16}
				data-switch={switching ? '' : undefined}
				onPointerEnter={(event) => {
					if (event.pointerType === 'mouse') hoverPopover(href)
				}}
				onPointerLeave={(event) => {
					if (event.pointerType === 'mouse') leavePill()
				}}
				onInteractOutside={(event) => {
					if (pillPressed) event.preventDefault()
				}}
				onOpenAutoFocus={(event) => {
					openedByHover.current = hoverOpen
					if (hoverOpen) event.preventDefault()
				}}
				onCloseAutoFocus={(event) => {
					// on a switch, the focus goes to the new popover, not back to this pill
					if (switching || openedByHover.current) event.preventDefault()
				}}
				className="menu-content popover-content w-max max-w-[min(24rem,calc(100vw-32px))] rounded-[calc(var(--radius)+var(--rhythm)/8)] border bg-popover px-[calc(var(--rhythm)*5/8)] py-[calc(var(--rhythm)*3/8)] text-sm text-foreground shadow-md dark:bg-[hsl(var(--sand-4))]"
			>
				{/*
					The years, the description and the website, in this order, also for
					a screen reader. The years and the website have the type of the
					footer. The link keeps the solid underline of a link to another page.
					The row of dots is for the pills, which open on this page.
					The smaller type sits higher in a full line, so its rows have 7/8 of
					the line height. The description has a smaller top margin than the
					link, because the figures of the years sit lower in their line. So
					the space at the top, at the bottom and between the rows is the same
					as the padding.
				*/}
				<p className="mt-0 font-mono text-footer leading-[calc(var(--rhythm)*7/8)] text-muted-foreground tabular-nums">
					{years}
				</p>
				<p className="mt-[calc(var(--rhythm)/16)]">{description}</p>
				<p className="mt-[calc(var(--rhythm)/8)] font-mono text-footer leading-[calc(var(--rhythm)*7/8)] text-muted-foreground">
					<a
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						className="focus-visible:text-foreground focus-visible:decoration-foreground hover-fine:text-foreground"
					>
						{site}
					</a>
				</p>
			</PopoverContent>
		</Popover>
	)
}
