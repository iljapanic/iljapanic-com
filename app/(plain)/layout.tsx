import { SharedLayout } from '@/app/shared-layout'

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
	return <SharedLayout>{children}</SharedLayout>
}
