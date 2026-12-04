import { SharedLayout } from '@/app/shared-layout'

export const metadata = {
	metadataBase: new URL('https://iljapanic.com'),
	title: {
		default: 'Ilja Panic',
		template: '%s · Ilja Panic',
	},
	description: 'Software designer',
	keywords:
		'Ilja Panic, information ecologist, information designer, knowledge management, software designer',
	author: 'Ilja Panic',
	openGraph: {
		title: 'Ilja Panic',
		description: 'Software designer',
		type: 'website',
		authors: ['Ilja Panic'],
	},
}

export default function SiteLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <SharedLayout>{children}</SharedLayout>
}
