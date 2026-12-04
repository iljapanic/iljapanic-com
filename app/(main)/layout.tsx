import { SharedLayout } from '@/app/shared-layout'
import { Footer } from '@/components/globals/footer'
import { Header } from '@/components/globals/header'

export const metadata = {
	metadataBase: new URL('https://iljapanic.com'),
	title: {
		default: 'Ilja Panić',
		template: '%s · Ilja Panić',
	},
	description: 'Software designer',
	keywords:
		'Ilja Panic, Ilja Panić, information ecologist, information designer, knowledge management, software designer',
	author: 'Ilja Panić',
	openGraph: {
		title: 'Ilja Panić',
		description: 'Software designer',
		type: 'website',
		authors: ['Ilja Panić'],
	},
}

export default function SiteLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<SharedLayout>
			{/* at least as tall as the screen, so the footer sits at the bottom of a short page */}
			<div className="flex min-h-svh flex-col">
				{/* top gradient  */}
				<div className="sticky top-0 z-20 h-(--space-l) w-full bg-gradient-to-b from-background from-10% to-transparent"></div>

				{/* header */}
				<Header />

				{/* main content */}
				<main className="container flex-1">{children}</main>

				{/* footer */}
				<Footer />

				{/* bottom gradient  */}
				<div className="sticky bottom-0 z-20 h-(--space-s) w-full bg-gradient-to-t from-background from-10% to-transparent"></div>
			</div>
		</SharedLayout>
	)
}
