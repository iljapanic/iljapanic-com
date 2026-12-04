import Image from 'next/image'
import Link from 'next/link'

import profilePic from '@/public/images/iljapanic.jpg'

export function Header() {
	return (
		<header className="container">
			<div className="stagger post-wrapper mx-auto pt-16 pb-12">
				<Link href="/" aria-label="Go to the homepage" className="inline-block">
					<Image
						src={profilePic}
						alt="Ilja Panic"
						priority
						className="h-10 w-10 rounded-full"
					/>
				</Link>
				<p className="mt-10 font-medium">Ilja Panic</p>
				<p className="mt-0 text-muted-foreground">
					Software designer
				</p>
			</div>
		</header>
	)
}
