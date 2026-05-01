export interface Work {
	slug: string;
	title: string;
	category: string;
	description: string;
	client: string;
	year: string;
	services: string[];
	images: string[];
	content: string;
	heroTitle?: string;
	heroTitleLight?: string;
	heroSubtitle?: string;
	storyTextArray?: string[];
	goalTitle?: string;
	goalText?: string;
	projectIncludesArray?: string[];
	subProjects?: { title: string; subtitle: string; images: string[] }[];
}

export const works: Work[] = [
	{
		slug: 'thenationsbest',
		title: 'The Nations Best',
		category: 'Brand Identity',
		description:
			'A powerful mascot logo design for a professional esports team featuring aggressive typography and bold iconography.',
		client: 'Titan Gaming',
		year: '2023',
		services: ['Logo Design', 'Mascot Design', 'Brand Identity'],
		images: [
			'/projects/project 1/Hero.png',
			'/projects/project 1/1.png',
			'/projects/project 1/2.gif',
			'/projects/project 1/3.png',
			'/projects/project 1/4.png',
			'/projects/project 1/5.png',
			'/projects/project 1/6.png',
			'/projects/project 1/7.png',
			'/projects/project 1/8.png',
			'/projects/project 1/9.png',
			'/projects/project 1/10.png',
			'/projects/project 1/11.png',
			'/projects/project 1/12.png',
			'/projects/project 1/13.png',
			'/projects/project 1/14.png',
			'/projects/project 1/15.png',
			'/projects/project 1/16.png',
			'/projects/project 1/17.png',
			'/projects/project 1/18.png',
			'/projects/project 1/19.png',
			'/projects/project 1/20.png',
			'/projects/project 1/21.png',
			'/projects/project 1/22.png'
		],
		content:
			'The Titan Warriors project involved creating a powerful, aggressive mascot that would resonate with competitive gamers. The design process focused on conveying strength and dominance through bold geometric shapes and sharp angles.',
		heroTitle: 'THE NATIONS BEST',
		heroSubtitle: 'Rebrand',
		storyTextArray: [
			'"TNB" is one of the biggest gaming clan in the NBA2K community, just like the name suggested, it houses one of the bests in their own field starting from players, content creators and graphic designers.',
			'TNB is also led by a well known content creator/streamer NadeGrinds and I\'m really grateful to have the second opportunity of working with him after his first gaming clan project that we did a few years ago.',
			'I was approached by the team to do a rebrand from their previous Bengal Tiger mascot logo to whatever that I see was fitting the brand, we decided to do the King of the animal kingdom as their main mascot combined with royal aspects such as the crown and the castle as they represent as a "Nation"'
		],
		goalTitle: 'The Goal',
		goalText: 'Capturing the feeling of Majestic & Royality was very fun for me as they go hand in hand. Separating the hair shapes into thick lines, the slight open mouth and the fierce eyes was all in the direction of achieving that feel.',
		projectIncludesArray: [
			'Branding',
			'Main logo and it\'s alternatives',
			'Apparel & merch design'
		]
	},
	{
		slug: 'dfdc-logofolio',
		title: 'DFDC Lettermark Logofolio',
		category: 'Brand Identity',
		description:
			'A collection of freestyle lettermark designs created for the Dedicated Forever design contest.',
		client: 'Dedicated Forever',
		year: '2026',
		services: ['Logo Design', 'Lettermark', 'Brand Identity'],
		images: [
			'/projects/project 2/Hero.jpg',
			'/projects/project 2/1.png',
			'/projects/project 2/2.png',
			'/projects/project 2/3.png',
			'/projects/project 2/4.png',
			'/projects/project 2/5.png',
			'/projects/project 2/6.png',
			'/projects/project 2/7.png',
			'/projects/project 2/8.png',
			'/projects/project 2/9.png',
			'/projects/project 2/10.png',
			'/projects/project 2/11.png',
			'/projects/project 2/12.png',
			'/projects/project 2/13.png',
			'/projects/project 2/14.png',
			'/projects/project 2/15.png',
			'/projects/project 2/16.png',
			'/projects/project 2/17.png',
			'/projects/project 2/18.png',
			'/projects/project 2/19.png',
			'/projects/project 2/20.png',
			'/projects/project 2/21.png',
			'/projects/project 2/22.png',
			'/projects/project 2/23.png',
			'/projects/project 2/24.png',
			'/projects/project 2/25.png',
			'/projects/project 2/26.png',
			'/projects/project 2/27.png',
			'/projects/project 2/28.png',
			'/projects/project 2/29.png',
			'/projects/project 2/30.png',
			'/projects/project 2/31.png',
			'/projects/project 2/32.png',
			'/projects/project 2/33.png'
		],
		content: 'A series of freestyle lettermark designs for the #DFDC2 contest.',
		heroTitle: 'ATHAYA X',
		heroTitleLight: 'DEDICATED FOREVER',
		storyTextArray: [
			'Here are my entries for #DFDC2 on Twitter, it was a design contest hosted by a gaming clan called Dedicated Forever, the theme that they held was a freestyle design so they gave you creativity freedom.'
		],
		goalTitle: 'The Goal',
		goalText: 'Winning first place by giving the most valuable entry, as the contest was organized by a group, I realized that the best way to win is by providing the most value to it\'s members and since most of the members are my past clients that commissioned me for their personal mascot logos, I decided to make an alternate simplified version to 12 members.'
	},
	{
		slug: 'azn-draco',
		title: 'AZN Draco Font',
		category: 'Typography',
		description:
			'A bold racing/sports font designed with speed and unique edge geometry in mind.',
		client: 'Personal Project',
		year: '2022',
		services: ['Font Design', 'Typography'],
		images: [
			'/projects/project 3/Hero.png',
			'/projects/project 3/1.png',
			'/projects/project 3/2.png',
			'/projects/project 3/3.png',
			'/projects/project 3/4.png',
			'/projects/project 3/5.png'
		],
		content: 'A bold, singlestyled racing/sports font.',
		heroTitle: 'AZN DRACO',
		heroSubtitle: 'Typography',
		storyTextArray: [
			'Draco is a bold singlestyled racing/sports font that has multiple edges and corners that adds to it\'s uniqueness and modern feel. Draco comes with an all caps alphabets, numbers and punctuations, I may add more characters in the future. Even though Draco is made purely for speed, Draco can be used for a header, stream graphics designs as well. It would be really cool for me if I see someone using Draco as a part of vehicle wrap design or anything really.'
		],
		projectIncludesArray: [
			'3 Corners',
			'Singletyle (Italic)',
			'Sharp rounded corners (Not just straight rounded, but I adjusted the curve to match with the whole "fast" feel)',
			'Sharp serif tails'
		]
	},
	{
		slug: 'azn-unified',
		title: 'AZN Unified Font',
		category: 'Typography',
		description:
			'A sharp Sans/Serif display font collection.',
		client: 'Personal Project',
		year: '2026',
		services: ['Font Design', 'Typography'],
		images: [
			'/projects/project 4/hero.png',
			'/projects/project 4/1.png',
			'/projects/project 4/2.png',
			'/projects/project 4/3.png',
			'/projects/project 4/4.png',
			'/projects/project 4/5.png',
			'/projects/project 4/6.png',
			'/projects/project 4/7.png',
			'/projects/project 4/8.png',
			'/projects/project 4/9.png',
			'/projects/project 4/10.png',
			'/projects/project 4/11.png'
		],
		content: 'A sharp Sans/Serif Display Font Collection.'
	},
	{
		slug: 'azn-knuckles',
		title: 'AZN Knuckles Font',
		category: 'Typography',
		description:
			'Modernized Slab Serif athletic varsity style font.',
		client: 'Personal Project',
		year: '2023',
		services: ['Font Design', 'Typography'],
		images: [
			'/projects/project 5/Hero.png',
			'/projects/project 5/1.png',
			'/projects/project 5/2.png',
			'/projects/project 5/3.png',
			'/projects/project 5/4.png',
			'/projects/project 5/5.png',
			'/projects/project 5/6.png',
			'/projects/project 5/7.png',
			'/projects/project 5/8.png',
			'/projects/project 5/9.png',
			'/projects/project 5/10.png',
			'/projects/project 5/11.png',
			'/projects/project 5/12.png',
			'/projects/project 5/13.png',
			'/projects/project 5/14.png'
		],
		content: 'A modernized Slab Serif athletic varsity style font.'
	},
	{
		slug: 'quick-showcase',
		title: 'Quick Showcase',
		category: 'Mascot Logo',
		description: 'A compilation of 23 design projects.',
		client: 'Various',
		year: '2022-2026',
		services: ['Mascot logo', 'Brand Identity'],
		images: ['/projects/project 6/Hero.png'],
		content: 'A compilation of design work.',
		subProjects: [
			{ title: 'Quick Floods', subtitle: 'NBA 2K Gaming Clan.', images: ['/projects/project 6/1/1.jpg', '/projects/project 6/1/2.jpg', '/projects/project 6/1/3.jpg', '/projects/project 6/1/4.jpg'] },
			{ title: 'Stealth Gaming', subtitle: 'Multi-game Organization.', images: ['/projects/project 6/2/1.jpg', '/projects/project 6/2/2.jpg', '/projects/project 6/2/3.jpg', '/projects/project 6/2/4.jpg'] },
			{ title: 'Randii', subtitle: 'Personal branding for a Gaming Content Creator.', images: ['/projects/project 6/3/1.jpg', '/projects/project 6/3/2.jpg', '/projects/project 6/3/3.jpg', '/projects/project 6/3/4.jpg'] },
			{ title: 'Texoma Basketball Academy', subtitle: 'Junior Baseball Team based in Texas.', images: ['/projects/project 6/4/1.jpg', '/projects/project 6/4/2.jpg', '/projects/project 6/4/3.jpg', '/projects/project 6/4/4.jpg'] },
			{ title: 'Orbital Gaming', subtitle: 'Multi-game Organization.', images: ['/projects/project 6/5/1.jpg', '/projects/project 6/5/2.jpg', '/projects/project 6/5/3.jpg', '/projects/project 6/5/4.jpg'] },
			{ title: 'SesoHQ\'s Design Royale', subtitle: 'Online Design Event Branding.', images: ['/projects/project 6/6/1.jpg'] },
			{ title: 'Boxout', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/7/1.jpg'] },
			{ title: '0Ballout0', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/8/FGunnL2VcAA11-F.jpg'] },
			{ title: 'Trigga', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/9/1.jpg'] },
			{ title: 'Drew', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/11/1.jpg'] },
			{ title: 'Fiji', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/12/1.jpg'] },
			{ title: 'Jbend', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/13/1.jpg'] },
			{ title: 'KFR', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/14/1.jpg', '/projects/project 6/14/2.jpg', '/projects/project 6/14/3.jpg'] },
			{ title: 'KP', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/17/1.jpg', '/projects/project 6/17/2.jpg'] },
			{ title: 'FF', subtitle: 'Multi-game Organization.', images: ['/projects/project 6/18/1.jpg'] },
			{ title: 'TPA Cuts', subtitle: 'Barbershop based in Miami.', images: ['/projects/project 6/19/1.jpg'] },
			{ title: 'Can\'t Stop', subtitle: 'Multi-game Organization.', images: ['/projects/project 6/20/21.jpg'] },
			{ title: 'Grinds', subtitle: 'Personalized Gamer Logo.', images: ['/projects/project 6/21/1.jpg'] },
			{ title: 'Zoned-in Podcast', subtitle: 'Gaming Organization Podcast Division.', images: ['/projects/project 6/22/1.jpg'] },
			{ title: 'Rugby Bully', subtitle: 'Multi-game Organization.', images: ['/projects/project 6/23/1.jpg'] },
			{ title: 'Jackson Crime Family', subtitle: 'Roleplay Gaming Clan.', images: ['/projects/project 6/24/1.jpg'] }
		]
	}
];

export const testimonials = [
	{
		id: 1,
		name: 'Troy Clavell',
		role: 'CEO',
		company: 'Ozone Group LLC',
		projectTitle: 'Ozone Group Branding',
		projectSubtitle: 'Brand Identity',
		logo: '/testimonials/testimonial 1/Client pic.png',
		quote:
			'Been working with Athaya since early 2019 and never been disappointed or let down. Always working to get you exactly what we are looking for, fast and reliable while being able to work to a tight schedule. Sends you updates during the design phase so you can make changes if required. Would highly recommend working with Athaya.',
		avatar: 'https://picsum.photos/seed/avatar1/100/100'
	},
	{
		id: 2,
		name: 'Achillies Arcadian',
		role: 'Online Content Creator',
		company: '',
		projectTitle: 'Achillies Arcadian Mascot Logo',
		projectSubtitle: 'Logo Design',
		logo: '/testimonials/testimonial 2/Client pic.png',
		quote: 'Athaya has been nothing short of AMAZING! He is the most skilled and Professional person i\'ve ever had the pleasure of doing business with. I admire his communication and just how he kept me in the loop with how the project was going as he worked on my logo. Athaya will ALWAYS have my love and support.. This man is a W!',
		avatar: 'https://picsum.photos/seed/avatar2/100/100'
	},
	{
		id: 3,
		name: 'PowerGotNow',
		role: 'Gaming Clan Leader, Online Content Creator',
		company: '',
		projectTitle: 'Dedicated Forever Branding',
		projectSubtitle: 'Brand Identity, Personal Branding',
		logo: '/testimonials/testimonial 3/Client pic.png',
		quote: 'Working with Athaya was a breath of fresh air he helped me come up with an idea from scratch when I wasn\'t sure exactly what I wanted to do & gave me constant updates as he went through the process so you could make changes at any point. Extremely professional and the best I\'ve ever worked with.',
		avatar: 'https://picsum.photos/seed/avatar3/100/100'
	},
	{
		id: 4,
		name: 'Dylan "Dilly"',
		role: 'Competitive Paintball Team Leader',
		company: '',
		projectTitle: 'RIOT Paintball Team',
		projectSubtitle: 'Logo Design',
		logo: '/testimonials/testimonial 4/Client pic.png',
		quote: 'I loved working with Athaya. He were incredibly receptive of any idea I had and also offered your own experience and expertise on how to improve those ideas. There is no doubt in my mind that we will work together again in the future.',
		avatar: 'https://picsum.photos/seed/avatar4/100/100'
	},
];

export const resources = {
	fonts: [
		{
			name: 'AZN Draco',
			description: 'Modern racing style typography system, 100% free.',
			url: 'https://payhip.com/b/j6y9w',
			image: '/font previews/AZN Draco.png'
		},
		{
			name: 'AZN Unified',
			description: 'Sharp Sans/Serif Display Font Collection.',
			url: 'https://payhip.com/b/YRsDi',
			image: '/font previews/AZN Unified.png'
		},
		{
			name: 'AZN Knuckles',
			description: 'Modernized Slab Serif athletic varsity style font.',
			url: 'https://payhip.com/b/W6XNY',
			image: '/font previews/AZN Knuckles.png'
		},
		{
			name: 'AZN Malibu Sunrise',
			description: 'Textured dreamy and nostalgic vibe display typeface.',
			url: 'https://payhip.com/b/PrY3B',
			image: '/font previews/AZN Malibu Sunrise.jpg'
		}
	]
};
