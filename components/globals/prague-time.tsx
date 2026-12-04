'use client'

import { useEffect, useState } from 'react'

// 24-hour "HH:MM", also used for the dateTime attribute
const format = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Europe/Prague',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23',
})

export function PragueTime() {
	const [time, setTime] = useState<string>()

	useEffect(() => {
		const tick = () => setTime(format.format(new Date()))
		tick()
		const id = setInterval(tick, 1000)
		return () => clearInterval(id)
	}, [])

	const [hours, minutes] = (time ?? '12:00').split(':')
	const hour = Number(hours)

	return (
		<time
			dateTime={time}
			aria-label="Current time in Prague"
			className={`font-mono text-[0.875rem] text-muted-foreground ${time ? '' : 'invisible'}`}
		>
			{hour % 12 || 12}
			<span className="blink">:</span>
			{minutes} {hour < 12 ? 'AM' : 'PM'}
		</time>
	)
}
