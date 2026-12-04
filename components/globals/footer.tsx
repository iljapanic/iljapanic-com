import { PragueTime } from '@/components/globals/prague-time'
import { ThemeToggle } from '@/components/globals/theme-toggle'

export function Footer() {
	return (
		<footer className="container mt-20 pb-0 print:hidden">
			<div className="post-wrapper mx-auto flex items-center justify-between">
				<div className="text-sm text-muted-foreground">
					With care and gusto, from Prague
				</div>
				<div className="-mr-2 flex items-center gap-1">
					<PragueTime />
					<ThemeToggle />
				</div>
			</div>
		</footer>
	)
}
