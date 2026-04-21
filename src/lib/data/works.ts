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
}

export const works: Work[] = [
	{
		slug: 'titan-warriors',
		title: 'Titan Warriors',
		category: 'Mascot Logo',
		description:
			'A powerful mascot logo design for a professional esports team featuring aggressive typography and bold iconography.',
		client: 'Titan Gaming',
		year: '2025',
		services: ['Logo Design', 'Mascot Design', 'Brand Identity'],
		images: [
			'https://picsum.photos/seed/work1a/1200/800',
			'https://picsum.photos/seed/work1b/1200/800',
			'https://picsum.photos/seed/work1c/1200/800'
		],
		content:
			'The Titan Warriors project involved creating a powerful, aggressive mascot that would resonate with competitive gamers. The design process focused on conveying strength and dominance through bold geometric shapes and sharp angles.'
	},
	{
		slug: 'velocity-sports',
		title: 'Velocity Sports',
		category: 'Sports Logo',
		description:
			'Dynamic sports logo featuring motion elements and modern typography for a track and field organization.',
		client: 'Velocity Athletics',
		year: '2025',
		services: ['Logo Design', 'Typography', 'Brand Identity'],
		images: [
			'https://picsum.photos/seed/work2a/1200/800',
			'https://picsum.photos/seed/work2b/1200/800',
			'https://picsum.photos/seed/work2c/1200/800'
		],
		content:
			'Velocity Sports needed a logo that captured speed and precision. The design incorporates dynamic motion lines and a sleek letterform that suggests forward momentum and athletic excellence.'
	},
	{
		slug: 'forest-eagles',
		title: 'Forest Eagles',
		category: 'Mascot Logo',
		description:
			'Nature-inspired mascot logo combining eagle imagery with forest elements for an outdoor adventure brand.',
		client: 'Forest Adventures Co.',
		year: '2024',
		services: ['Mascot Design', 'Illustration', 'Brand Identity'],
		images: [
			'https://picsum.photos/seed/work3a/1200/800',
			'https://picsum.photos/seed/work3b/1200/800',
			'https://picsum.photos/seed/work3c/1200/800'
		],
		content:
			'The Forest Eagles mascot blends majestic eagle imagery with organic forest elements. The result is a powerful yet natural brand mark that resonates with outdoor enthusiasts and adventure seekers.'
	},
	{
		slug: 'iron-forge',
		title: 'Iron Forge',
		category: 'Logo Design',
		description:
			'Industrial-inspired logo design for a metalworking company with bold typography and forge imagery.',
		client: 'Iron Forge Industries',
		year: '2024',
		services: ['Logo Design', 'Typography', 'Brand Identity'],
		images: [
			'https://picsum.photos/seed/work4a/1200/800',
			'https://picsum.photos/seed/work4b/1200/800',
			'https://picsum.photos/seed/work4c/1200/800'
		],
		content:
			'Iron Forge required a mark that conveyed strength, craftsmanship, and industrial heritage. The design uses heavy typography and an abstract anvil motif to create a timeless brand identity.'
	},
	{
		slug: 'cyber-knights',
		title: 'Cyber Knights',
		category: 'Mascot Logo',
		description:
			'Futuristic esports mascot combining medieval knight imagery with cyberpunk aesthetics.',
		client: 'Cyber Knights Gaming',
		year: '2024',
		services: ['Mascot Design', 'Illustration', 'Logo Design'],
		images: [
			'https://picsum.photos/seed/work5a/1200/800',
			'https://picsum.photos/seed/work5b/1200/800',
			'https://picsum.photos/seed/work5c/1200/800'
		],
		content:
			'Cyber Knights merges medieval heraldry with futuristic cyberpunk elements. The mascot features a knight helmet with glowing neon accents and digital circuit patterns for a unique esports brand.'
	},
	{
		slug: 'nordic-storm',
		title: 'Nordic Storm',
		category: 'Sports Logo',
		description:
			'Bold winter sports team logo inspired by Norse mythology featuring storm and lightning motifs.',
		client: 'Nordic Storm Ski Team',
		year: '2024',
		services: ['Logo Design', 'Brand Identity', 'Illustration'],
		images: [
			'https://picsum.photos/seed/work6a/1200/800',
			'https://picsum.photos/seed/work6b/1200/800',
			'https://picsum.photos/seed/work6c/1200/800'
		],
		content:
			'The Nordic Storm logo draws inspiration from Norse mythology and Scandinavian design traditions. Lightning bolts and angular shapes create a dynamic mark that captures the power and intensity of winter sports.'
	}
];

export const testimonials = [
	{
		id: 1,
		name: 'Marcus Chen',
		role: 'CEO',
		company: 'Titan Gaming',
		quote:
			'Athaya delivered an exceptional mascot logo that perfectly captured our brand essence. The attention to detail and creative vision exceeded all expectations.',
		avatar: 'https://picsum.photos/seed/avatar1/100/100'
	},
	{
		id: 2,
		name: 'Sarah Williams',
		role: 'Brand Director',
		company: 'Velocity Athletics',
		quote:
			'Working with Athaya was a seamless experience. The logo designs were polished, professional, and delivered ahead of schedule.',
		avatar: 'https://picsum.photos/seed/avatar2/100/100'
	},
	{
		id: 3,
		name: 'James Rodriguez',
		role: 'Founder',
		company: 'Forest Adventures Co.',
		quote:
			'The Forest Eagles mascot has become the cornerstone of our brand identity. Our customers absolutely love it.',
		avatar: 'https://picsum.photos/seed/avatar3/100/100'
	},
	{
		id: 4,
		name: 'Emily Park',
		role: 'Marketing Head',
		company: 'Iron Forge Industries',
		quote:
			'Athaya understood our industrial heritage and created a logo that feels both timeless and modern. Exceptional work.',
		avatar: 'https://picsum.photos/seed/avatar4/100/100'
	},
	{
		id: 5,
		name: 'David Kim',
		role: 'Team Manager',
		company: 'Cyber Knights Gaming',
		quote:
			'The cyberpunk mascot design was exactly what our esports team needed. Athaya is a true professional.',
		avatar: 'https://picsum.photos/seed/avatar5/100/100'
	}
];

export const resources = {
	fonts: [
		{
			name: 'Space Grotesk',
			description: 'Modern geometric sans-serif with distinctive character',
			url: '#'
		},
		{
			name: 'Bebas Neue',
			description: 'Bold display font perfect for headlines and sports',
			url: '#'
		},
		{ name: 'Montserrat', description: 'Versatile geometric sans-serif for any project', url: '#' },
		{ name: 'Oswald', description: 'Strong condensed fonts for impactful typography', url: '#' }
	],
	assets: [
		{ name: 'Icon Packs', description: 'Sports and esports icon collections', url: '#' },
		{ name: 'Texture Packs', description: 'Premium textures for print and digital', url: '#' },
		{ name: 'Mockup Templates', description: 'Professional logo presentation mockups', url: '#' },
		{ name: 'Design Elements', description: 'Decorative elements and borders', url: '#' }
	]
};
