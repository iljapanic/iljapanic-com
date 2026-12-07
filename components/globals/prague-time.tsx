'use client'

import { useEffect, useState } from 'react'

// 24-hour "HH:MM", also used for the dateTime attribute
const format = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Europe/Prague',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23',
})

// typeDelay: when the typing of the time starts, in ms after the load
// typeStep: the time of one character, in ms
export function PragueTime({
	typeDelay,
	typeStep,
}: {
	typeDelay: number
	typeStep: number
}) {
	const [time, setTime] = useState<string>()

	useEffect(() => {
		const tick = () => setTime(format.format(new Date()))
		tick()
		const id = setInterval(tick, 1000)
		return () => clearInterval(id)
	}, [])

	const [hours, minutes] = (time ?? '12:00').split(':')
	const hour = Number(hours)
	const shownHour = String(hour % 12 || 12)
	const period = hour < 12 ? 'AM' : 'PM'
	// "2:49 PM" or "12:49 PM"
	const chars = `${shownHour}:${minutes} ${period}`.length

	return (
		<time
			dateTime={time}
			aria-label="Current time in Prague"
			className={`type font-mono text-footer text-muted-foreground ${time ? '' : 'invisible'}`}
			style={
				{
					'--chars': chars,
					'--type-delay': `${typeDelay}ms`,
					'--type-step': `${typeStep}ms`,
					'--caret-hold': '300ms',
					'--caret-fade': '200ms',
				} as React.CSSProperties
			}
		>
			<span>
				{shownHour}
				<span className="blink">:</span>
				{minutes} {period}
			</span>
		</time>
	)
}
