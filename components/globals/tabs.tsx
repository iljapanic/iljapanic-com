'use client'

import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

export type Tab = { id: string; label: string }

export function Tabs({ tabs, active }: { tabs: Tab[]; active: string }) {
	const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
	const [indicator, setIndicator] = useState<{ left: number; width: number }>()
	const [ready, setReady] = useState(false)

	useLayoutEffect(() => {
		const link = linkRefs.current[active]
		if (!link) return
		setIndicator({ left: link.offsetLeft, width: link.offsetWidth })
	}, [active])

	// enable the slide transition only after the first position is set
	useLayoutEffect(() => {
		if (indicator && !ready) requestAnimationFrame(() => setReady(true))
	}, [indicator, ready])

	return (
		<nav aria-label="Sections" className="relative flex gap-6 pb-1">
			{tabs.map((tab) => (
				<Link
					key={tab.id}
					ref={(el) => {
						linkRefs.current[tab.id] = el
					}}
					href={tab.id === tabs[0].id ? '/' : `/?tab=${tab.id}`}
					scroll={false}
					aria-current={tab.id === active ? 'page' : undefined}
					className={cn(
						'pb-1 no-underline transition-colors duration-200 hover:text-foreground',
						tab.id === active ? 'text-foreground' : 'text-muted-foreground',
					)}
				>
					{tab.label}
				</Link>
			))}
			{indicator && (
				<span
					aria-hidden
					className={cn(
						'absolute bottom-1 left-0 h-px bg-foreground',
						ready &&
							'transition-[transform,width] duration-300 ease-[cubic-bezier(0.2,0,0,1)]',
					)}
					style={{
						width: indicator.width,
						transform: `translateX(${indicator.left}px)`,
					}}
				/>
			)}
		</nav>
	)
}
