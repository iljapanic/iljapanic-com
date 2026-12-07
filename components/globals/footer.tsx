import { PragueTime } from '@/components/globals/prague-time'

const colophon = 'With care and gusto, from Prague'

/*
  The row writes itself after the reveal of the page has settled (the last
  paragraph starts at 420 ms and runs 900 ms): first the colophon, then the
  time, like one hand that writes the row. The caret of the colophon goes
  away when the time starts, and the caret of the time fades out after it.
  The animation is the .type rule in utilities.css.
*/
const typeStart = 1300
const typeStep = 22
// the time types a little slower than the colophon
const timeTypeStep = 40
// a moment of thought between the colophon and the time
const typePause = 500
const timeStart = typeStart + colophon.length * typeStep + typePause

export function Footer() {
	return (
		<footer className="container mt-(--space-l) pb-(--space-s) print:hidden">
			{/* with reduced motion, the row starts after the header and the four paragraphs of the home page */}
			<div
				className="stagger post-wrapper mx-auto flex items-baseline justify-between gap-4 [--stagger-offset:7]"
				style={{ '--type-step': `${typeStep}ms` } as React.CSSProperties}
			>
				<div
					className="type font-mono text-footer text-muted-foreground"
					style={
						{
							'--chars': colophon.length,
							'--type-delay': `${typeStart}ms`,
							'--caret-hold': `${typePause}ms`,
							'--caret-fade': '0ms',
						} as React.CSSProperties
					}
				>
					<span>{colophon}</span>
				</div>
				<PragueTime typeDelay={timeStart} typeStep={timeTypeStep} />
			</div>
		</footer>
	)
}
