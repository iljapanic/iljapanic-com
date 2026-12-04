'use client'

import { useEffect, useState } from 'react'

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

	return (
		<time
			aria-label="Current time in Prague"
			className={`font-mono text-sm text-muted-foreground ${time ? '' : 'invisible'}`}
		>
			{time ?? '00:00'}
		</time>
	)
}
