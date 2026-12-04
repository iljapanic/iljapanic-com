import PlausibleProvider from 'next-plausible'

import { ThemeProvider } from '@/components/globals/theme-provider'
import { Toaster } from '@/components/ui/sonner'

import '@/styles/globals.css'

export function SharedLayout({ children }: { children: React.ReactNode }) {
	const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC

	return (
		<html lang="en" suppressHydrationWarning>
			<head>{plausibleSrc && <PlausibleProvider src={plausibleSrc} />}</head>
			<body>
				<ThemeProvider>
					{children}
					<Toaster />
				</ThemeProvider>
			</body>
		</html>
	)
}
