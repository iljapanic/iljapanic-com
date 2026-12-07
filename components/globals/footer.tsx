import { PragueTime } from '@/components/globals/prague-time'

const colophon = 'With care and gusto, from Prague'

/*
  TEMPORARY: a switch to compare three typing variants on the real page.
  No parameter: a soft edge of 6 characters with the reveal ease.
  ?type=2: a narrow edge of 3 characters, linear, at the speed of typing.
  ?type=3: a wide edge of 10 characters, slower, with a soft blur.
  The script runs while the page loads, before the typing starts, and adds
  the values of the variant to the head. Remove it after the choice, and
  put the values of the chosen variant in .type-row in utilities.css.
*/
const typeVariants: Record<string, string> = {
	'2': '--type-step:22ms;--type-edge:3;--type-ease:linear;--type-pause:120ms',
	'3': '--type-step:36ms;--type-edge:10;--type-pause:-450ms;--type-blur:2px',
}
const typeVariantScript = `(function(){var v=${JSON.stringify(typeVariants)}[new URLSearchParams(location.search).get('type')];if(!v)return;var s=document.createElement('style');s.textContent=':root .type-row{'+v+'}';document.head.append(s)})()`

export function Footer() {
	return (
		<footer className="container mt-(--space-l) pb-(--space-s) print:hidden">
			{/* TEMPORARY: the switch of the typing variants, see above */}
			<script dangerouslySetInnerHTML={{ __html: typeVariantScript }} />
			{/*
				The row writes itself after the reveal of the page has settled: first
				the colophon, then the time (.type-row in utilities.css). With reduced
				motion, it starts after the header and the four paragraphs of the home page.
			*/}
			<div
				className="type-row stagger post-wrapper mx-auto flex items-baseline justify-between gap-4 [--stagger-offset:7]"
				style={{ '--colophon-chars': colophon.length } as React.CSSProperties}
			>
				<div className="type font-mono text-footer text-muted-foreground">
					<span>{colophon}</span>
				</div>
				<PragueTime />
			</div>
		</footer>
	)
}
