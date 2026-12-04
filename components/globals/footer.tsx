import { PragueTime } from '@/components/globals/prague-time'

export function Footer() {
	return (
		<footer className="container mt-(--space-l) pb-(--space-s) print:hidden">
			{/* starts after the header and the three paragraphs of the home page */}
			<div className="stagger post-wrapper mx-auto flex items-baseline justify-between gap-4 [--stagger-start:540ms]">
				<div className="font-mono text-footer text-muted-foreground">
					With care and gusto, from Prague
				</div>
				<PragueTime />
			</div>
		</footer>
	)
}
