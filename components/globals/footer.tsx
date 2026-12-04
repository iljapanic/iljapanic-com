import { PragueTime } from '@/components/globals/prague-time'
import { ThemeToggle } from '@/components/globals/theme-toggle'

export function Footer() {
	return (
		<footer className="container mt-20 pb-0 print:hidden">
			{/* starts after the header, the three paragraphs and the sign-off of the home page */}
			<div className="stagger post-wrapper mx-auto flex items-center justify-between [--stagger-start:630ms]">
				<PragueTime />
				<div className="-mr-2">
					<ThemeToggle />
				</div>
			</div>
		</footer>
	)
}
