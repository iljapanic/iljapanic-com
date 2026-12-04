import { PragueTime } from '@/components/globals/prague-time'
import { ThemeToggle } from '@/components/globals/theme-toggle'

export function Footer() {
	return (
		<footer className="container mt-20 pb-0 print:hidden">
			{/* starts after the header and the three paragraphs of the home page */}
			<div className="stagger post-wrapper mx-auto flex items-center gap-1 [--stagger-start:540ms]">
				<div className="mr-auto text-sm text-muted-foreground">
					With care and gusto, from Prague
				</div>
				<PragueTime />
				<div className="-mr-2">
					<ThemeToggle />
				</div>
			</div>
		</footer>
	)
}
