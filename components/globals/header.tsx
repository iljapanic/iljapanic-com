import Image from 'next/image'
import Link from 'next/link'

import profilePic from '@/public/images/iljapanic.jpg'

export function Header() {
	return (
		<header className="container">
			<div className="stagger post-wrapper mx-auto pt-(--space-s) pb-(--space-s)">
				<Link href="/" aria-label="Go to the homepage" className="block w-fit">
					<Image
						src={profilePic}
						alt="Ilja Panić"
						priority
						className="block size-(--space-m) rounded-full"
					/>
				</Link>
				<p className="mt-(--space-s) font-medium">Ilja Panić</p>
				<p className="mt-0 text-muted-foreground">
					Software designer
				</p>
			</div>
		</header>
	)
}
