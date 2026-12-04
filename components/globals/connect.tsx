import { cn } from '@/lib/utils'

export function Connect({ className }: { className?: string }) {
	return (
		<div className={cn(className)}>
			<h2>Connect</h2>
			<p>
				Reach me at{' '}
				<a href="https://twitter.com/iljapanic" target="_blank">
					@iljapanic
				</a>{' '}
				or <a href="mailto:hey@iljapanic.com">hey@iljapanic.com</a>
			</p>
		</div>
	)
}
