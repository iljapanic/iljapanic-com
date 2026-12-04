import { PragueTime } from '@/components/globals/prague-time'

export function Footer() {
	return (
		<footer className="container mt-20 pb-0 print:hidden">
			{/* starts after the header and the three paragraphs of the home page */}
			<div className="stagger post-wrapper mx-auto flex items-center justify-between [--stagger-start:540ms]">
				<div className="text-muted-foreground">
					With care and gusto, from Prague
				</div>
				<PragueTime />
			</div>
		</footer>
	)
}
