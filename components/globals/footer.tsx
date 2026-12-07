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
const typePause = 120
const timeStart = typeStart + colophon.length * typeStep + typePause

/*
  TEMPORARY: a switch to compare a softer variant on the real page.
  No parameter: each character appears at once, at the caret.
  ?type=2: each character fades in behind the caret (type-fade in utilities.css).
  The script runs while the page loads, before the typing starts, and adds
  the rule of the variant to the head. Remove it after the choice. If the
  choice is ?type=2, put its rule in .type > span in utilities.css.
*/
const typeFadeRule =
	'@media (prefers-reduced-motion: no-preference){.type>span{animation:type-fade calc((var(--chars) + 4) * var(--type-step)) steps(calc(var(--chars) + 4), jump-end) var(--type-delay) backwards}}'
const typeVariantScript = `(function(){if(new URLSearchParams(location.search).get('type')!=='2')return;var s=document.createElement('style');s.textContent=${JSON.stringify(typeFadeRule)};document.head.append(s)})()`

export function Footer() {
	return (
		<footer className="container mt-(--space-l) pb-(--space-s) print:hidden">
			{/* TEMPORARY: the switch of the typing variant, see above */}
			<script dangerouslySetInnerHTML={{ __html: typeVariantScript }} />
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
				<PragueTime typeDelay={timeStart} />
			</div>
		</footer>
	)
}
