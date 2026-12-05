export type PortfolioCategory =
  | 'All'
  | 'Sports Graphics'
  | 'Social Media Posts'
  | 'Thumbnails'
  | 'Branding'
  | 'Posters'
  | 'Esports Works'
  | 'Merch Design';

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  confirmedFocus: string[];
  /**
   * Leave empty or add confirmed software/tools you personally use.
   * No invented proficiency percentages are displayed.
   */
  toolsNote: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  featured: boolean;
  /**
   * Set to false once replaced with real published client or personal work.
   */
  isConceptPlaceholder: boolean;
  statusLabel: string;
  yearLabel: string;
  shortDescription: string;
  brief: string;
  objective: string;
  creativeApproach: string;
  deliverables: string[];
  toolsPlaceholder: string;
  /**
   * Place real artwork inside `/public/work/` and set e.g. `"/work/matchday-01.jpg"`.
   * Leave empty (`""`) to render the built-in studio concept artboard preview.
   */
  image: string;
  imageAlt: string;
  externalUrl?: string;
  /**
   * Controls which bespoke SVG/CSS demonstration artboard renders when `image` is empty.
   */
  artboardTheme:
    | 'sports-matchday'
    | 'social-campaign'
    | 'thumbnail-creator'
    | 'brand-identity'
    | 'event-poster'
    | 'sports-lineup'
    | 'esports-works'
    | 'merch-design';
  aspectClass: string;
  visualFit?: 'cover' | 'contain' | 'cover-center';
  visualSurface?: 'dark' | 'light';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  categoryKey: Exclude<PortfolioCategory, 'All'>;
  description: string;
  deliverableExamples: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  statusNote: string;
  focusSummary: string;
}

export interface CreatorReview {
  id: string;
  name: string;
  initials: string;
  creatorRole: string;
  location: string;
  category: Exclude<PortfolioCategory, 'All'>;
  rating: number;
  quote: string;
}

export function resolveAssetUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/.test(src)) return src;
  const normalized = src.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${normalized}` : `${base}/${normalized}`;
}

export const portfolioConfig = {
  personal: {
    fullName: 'Sahil Ranabhat',
    brandName: 'Sahil Design',
    monogram: 'SD',
    role: 'Social Media Designer',
    rotatingRoles: [
      'Social Media Designer',
      'Sports Graphics Creator',
      'Thumbnail Designer',
      'Visual Brand Designer',
      'Poster & Campaign Designer',
    ],
    location: 'Bharatpur, Nepal',
    heroHeadline: "Hi, I'm Sahil Ranabhat.",
    heroIntro:
      'Visual communicator crafting high-impact social media graphics, sports match-day visuals, creator thumbnails, brand identities, and posters under Sahil Design.',
    aboutLead:
      'Sahil Ranabhat, professionally known as Sahil Design, is a creative Social Media Designer from Bharatpur, Nepal, specializing in visual storytelling, sports graphics, and digital content design.',
    aboutBody:
      'With a passion for creativity and impactful visual communication, Sahil has developed expertise in designing sports graphics, social media posts, YouTube thumbnails, branding, and promotional posters. His creative work has contributed to generating 3.7M+ views across multiple digital platforms, reflecting his focus on engaging audiences through compelling visual content.',
    bioHeading: 'Biography of Sahil Ranabhat',
    bioParagraphs: [
      'Sahil Ranabhat, professionally known as Sahil Design, is a creative Social Media Designer from Bharatpur, Nepal, specializing in visual storytelling, sports graphics, and digital content design.',
      'With a passion for creativity and impactful visual communication, Sahil has developed expertise in designing sports graphics, social media posts, YouTube thumbnails, branding, and promotional posters. His creative work has contributed to generating 3.7M+ views across multiple digital platforms, reflecting his focus on engaging audiences through compelling visual content.',
      'Currently pursuing a Bachelor’s degree in BSc IT at ISMT College, Sahil combines his technical knowledge with creative thinking to produce modern, visually striking designs.',
      'He believes great design goes beyond aesthetics — it tells stories, builds identities, captures attention, and creates meaningful connections.',
    ],
    digitalReach: '3.7M+ Views Across Platforms',
    experienceLabel: '4+ Years',
    clientsLabel: '100+ Clients',
    tagline: 'Creative Vision. Bold Designs. Measurable Impact.',
    email: 'Sahildesign1234@gmail.com',
    instagramHandle: '@Creative_sahil_555',
    instagramUrl: 'https://www.instagram.com/Creative_sahil_555/',
    whatsappNumber: '9701197180',
    whatsappDisplay: '+977 9701197180',
    whatsappUrl: 'https://wa.me/9779701197180',
    profileImage: '/assets/aistudio/IMG_3616_7feb3b53.png',
    profileImageAlt: 'Creative Mind portrait artwork of Sahil Ranabhat (Sahil Design), Social Media Designer from Bharatpur, Nepal',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Education', href: '#education' },
  ] as NavItem[],

  categories: [
    'All',
    'Sports Graphics',
    'Social Media Posts',
    'Thumbnails',
    'Branding',
    'Posters',
    'Esports Works',
    'Merch Design',
  ] as PortfolioCategory[],

  skillGroups: [
    {
      id: 'social-media',
      title: 'Social Media Design',
      description: 'Feed carousels, promotional squares, and story layouts built for mobile legibility.',
      confirmedFocus: ['Instagram Carousels', 'Story Formats', 'Campaign Announcements'],
      toolsNote: 'Editable tools slot — add your confirmed software in portfolioConfig.ts',
    },
    {
      id: 'sports-graphics',
      title: 'Sports Graphics',
      description: 'High-energy athletic compositions designed for clarity on fast-moving social feeds.',
      confirmedFocus: ['Match-Day Creatives', 'Player Spotlights', 'Scorecards & Lineups'],
      toolsNote: 'Editable tools slot — add your confirmed software in portfolioConfig.ts',
    },
    {
      id: 'thumbnails',
      title: 'Thumbnails',
      description: 'Focal hierarchy and expressive framing built to earn attention at small preview sizes.',
      confirmedFocus: ['YouTube Thumbnails', 'Creator Concepts', 'Title Contrast & Framing'],
      toolsNote: 'Editable tools slot — add your confirmed software in portfolioConfig.ts',
    },
    {
      id: 'branding',
      title: 'Branding',
      description: 'Cohesive marks, typography pairings, and visual systems for emerging creators and brands.',
      confirmedFocus: ['Wordmarks & Monograms', 'Color & Type Systems', 'Social Brand Kits'],
      toolsNote: 'Editable tools slot — add your confirmed software in portfolioConfig.ts',
    },
    {
      id: 'posters-campaigns',
      title: 'Posters & Campaigns',
      description: 'Editorial and event poster layouts balancing dramatic type with clear information flow.',
      confirmedFocus: ['Event Posters', 'Promotional Key Visuals', 'Print & Digital Formats'],
      toolsNote: 'Editable tools slot — add your confirmed software in portfolioConfig.ts',
    },
    {
      id: 'design-tools',
      title: 'Design Tools & Workflow',
      description: 'Centralized placeholder ready for confirmed applications, plugins, and export pipelines.',
      confirmedFocus: ['Add confirmed design tools', 'Raster & Vector workflows', 'Social export presets'],
      toolsNote: 'No unconfirmed proficiency bars or scores shown — update when ready',
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'featured-sports-matchday',
      title: 'Chitwan Rhinos vs Karnali Yaks — Match Day',
      category: 'Sports Graphics',
      featured: true,
      isConceptPlaceholder: false,
      statusLabel: 'Featured Sports Graphic',
      yearLabel: 'Match Day',
      shortDescription:
        'Cricket match-day announcement graphic featuring layered player portraits, team crests, and TU Cricket Stadium fixture details.',
      brief:
        'Match-day sports graphic designed for Chitwan Rhinos vs Karnali Yaks (Nov 15, 12:30 at TU Cricket Stadium).',
      objective:
        'Spotlight key players, team crests, and match timing clearly while keeping high visual energy across social feeds.',
      creativeApproach:
        'Warm amber radial lighting, multi-player cutout layering, bold Match Day display typography, and an organized partner strip along the base.',
      deliverables: ['Match-Day Social Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/image__11__123d6e87.png',
      imageAlt: 'Chitwan Rhinos vs Karnali Yaks Match Day sports graphic by Sahil Design',
      artboardTheme: 'sports-matchday',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'featured-social-thumbnails',
      title: 'Sikandar Raza — Player Spotlight Post',
      category: 'Social Media Posts',
      featured: true,
      isConceptPlaceholder: false,
      statusLabel: 'Featured Social Media Post',
      yearLabel: 'Player Spotlight',
      shortDescription:
        'Dramatic photo-manipulation player spotlight combining framed portrait layering, team flags, and dynamic foreground depth.',
      brief:
        'Social media player feature visual for Chitwan Rhinos spotlighting Sikandar Raza.',
      objective:
        'Create a scroll-stopping player reveal post blending national and franchise pride with bold visual storytelling.',
      creativeApproach:
        'Ornate gold portrait framing, dual flag integration, layered action silhouette with lion and rhino symbolism, and deep crimson-amber lighting.',
      deliverables: ['Instagram Player Spotlight Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/_2Fuploads_2Fgallery_2F1790563018972-Sikandar-Raza-abi_4fdbc64d.png',
      imageAlt: 'Sikandar Raza Chitwan Rhinos player spotlight graphic by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'featured-scholarship-social',
      title: 'Coventry University — Scholarship Campaign',
      category: 'Social Media Posts',
      featured: true,
      isConceptPlaceholder: false,
      statusLabel: 'Featured Social Media Post',
      yearLabel: 'Education Campaign',
      shortDescription:
        'Clean promotional social media post highlighting 12,000 GBP scholarship eligibility, key requirements, and application deadline.',
      brief:
        'Promotional social media graphic created for Right & Associates highlighting Coventry University scholarship opportunities.',
      objective:
        'Organize academic criteria, test scores, and urgency cues into a bright, scannable square feed layout.',
      creativeApproach:
        'Bilingual headline lockup, icon-led requirement checklist, high-contrast green callout bar, and grounded campus photography.',
      deliverables: ['Instagram / Facebook Promotional Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/448719017_856282763186389_8060079344510068901_n_731925ca.png',
      imageAlt: 'Coventry University 12,000 GBP Scholarship social media post designed by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-piano-vs-thumbnail',
      title: 'Piano App vs Playground Sessions — Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Comparison 16:9',
      shortDescription:
        'High-contrast split-color comparison thumbnail framing creator expression between two music app icons and a bold VS badge.',
      brief:
        'YouTube comparison video thumbnail designed for instant visual clarity on mobile and desktop feeds.',
      objective:
        'Communicate a head-to-head app comparison at a glance using opposing warm-yellow and electric-blue color separation.',
      creativeApproach:
        'Diagonal split lighting, crisp rim outline around the presenter, angled app icon framing, and central VS focal anchor.',
      deliverables: ['16:9 YouTube Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/TEST_1_WITH_COLOUR_GRADE_b367fd34.jpeg',
      imageAlt: 'Piano App vs Playground Sessions YouTube comparison thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-chitwan-victory-poster',
      title: 'Chitwan Rhinos Victory — Celebration Poster',
      category: 'Posters',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Victory Poster',
      yearLabel: 'Sports Poster',
      shortDescription:
        'Vibrant 3D-styled victory celebration poster pairing mascot storytelling with iconic regional heritage architecture.',
      brief:
        'Post-match victory graphic celebrating Chitwan Rhinos triumph with dynamic mascot action.',
      objective:
        'Capture celebratory energy and regional pride in a bold vertical poster built for high social sharing.',
      creativeApproach:
        'Saturated daylight sky contrast, condensed two-tone victory typography, dynamic motion dust, and layered background landmark framing.',
      deliverables: ['Victory Celebration Poster'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/CHITWAN_REHINOS.png_CR_55bc764a.png',
      imageAlt: 'Chitwan Rhinos Victory celebration poster by Sahil Design',
      artboardTheme: 'event-poster',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-ravi-bopara-welcome',
      title: 'Welcome Back Ravi Bopara — Chitwan Rhinos',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Player Signing Graphic',
      yearLabel: 'Sports Visual',
      shortDescription:
        'Dramatic orange-crimson player return graphic featuring warm studio rim light, batting silhouette, and condensed display type.',
      brief:
        'Player return announcement poster for Chitwan Rhinos welcoming Ravi Bopara.',
      objective:
        'Present a cinematic, confident player reveal balancing team identity colors and sponsor placements.',
      creativeApproach:
        'Deep burgundy-to-orange atmospheric gradient, clean jersey color grading, and bold two-tone condensed name typography.',
      deliverables: ['Player Announcement Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/_2Fuploads_2Fgallery_2F1790397365662-769736257_28094226116881795_7158808237152423067_n_61608172.png',
      imageAlt: 'Welcome Back Ravi Bopara Chitwan Rhinos sports graphic by Sahil Design',
      artboardTheme: 'sports-lineup',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-mattress-brand-thumbnail',
      title: 'Best Mattress Brand — Review Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Review 16:9',
      shortDescription:
        'Product roundup thumbnail stacking five mattress brands cleanly alongside presenter reaction and bottom brand bar.',
      brief:
        'YouTube product comparison thumbnail showcasing five leading mattress brands in one cohesive frame.',
      objective:
        'Keep the headline and five distinct brand identities readable at small YouTube preview sizes without visual clutter.',
      creativeApproach:
        'Clean cool-blue studio grade, crisp layered product stack, high-contrast yellow-white headline banner, and uniform bottom brand badges.',
      deliverables: ['16:9 YouTube Review Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/TEST_2_WITH_COLOUR_GRADE_c80865cd.jpeg',
      imageAlt: 'Best Mattress Brand YouTube review thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-tata-documentary-thumbnail',
      title: 'TATA "THE END??" — Documentary Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Storytelling 16:9',
      shortDescription:
        'Dramatic business commentary thumbnail featuring a cracked metallic emblem, dual-subject color grading, and fiery city skyline.',
      brief:
        'Documentary and business analysis YouTube thumbnail exploring dramatic corporate storytelling.',
      objective:
        'Create immediate curiosity and emotional tension using high-contrast red rim lighting and symbolic emblem framing.',
      creativeApproach:
        'Split-tone dual portrait compositing, fractured 3D emblem centerpiece, bold distressed red banner, and glowing skyline depth.',
      deliverables: ['16:9 Documentary YouTube Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/TATA_THE_END_328770f6.png',
      imageAlt: 'TATA The End documentary style YouTube thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-bagmati-derby',
      title: 'Bagmati Derby — Chitwan Rhinos vs Kathmandu Gorkhas',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Match-Day Poster',
      yearLabel: 'Bagmati Derby',
      shortDescription:
        'High-energy cricket derby poster uniting multi-player portraits, team crests, and T.U. Cricket Stadium fixture details.',
      brief:
        'Bagmati Derby sports poster for Chitwan Rhinos vs Kathmandu Gorkhas (9 Nov, 5 PM at T.U. Cricket Stadium).',
      objective:
        'Build rivalry hype for the derby fixture while maintaining clean legibility across crests, date/venue metadata, and sponsor logos.',
      creativeApproach:
        'Fiery stadium backdrop, multi-scale player portrait compositing, bold condensed orange-white derby typography, and structured sponsor lockup.',
      deliverables: ['Derby Match-Day Social Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_2.39.50_PM_2dfdb4a2.jpeg',
      imageAlt: 'Bagmati Derby Chitwan Rhinos vs Kathmandu Gorkhas sports graphic by Sahil Design',
      artboardTheme: 'sports-matchday',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-thumbnail-slot-4',
      title: 'Soch Band "Bhulna Sakdina" — Music Video Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Music Video 16:9',
      shortDescription:
        'Warm rustic music video thumbnail blending Devanagari calligraphy, textured parchment border, and ensemble character framing.',
      brief:
        'Official music video thumbnail for Soch Band — Bhulna Sakdina.',
      objective:
        'Evoke nostalgic rural storytelling while keeping artist faces and Nepali title typography crisp at thumbnail scale.',
      creativeApproach:
        'Warm sepia-to-teal atmosphere, subtle paper grain frame, layered cast cutouts, and expressive crimson Devanagari lettering.',
      deliverables: ['16:9 YouTube Music Video Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/image__12__8ffe1326.png',
      imageAlt: 'Soch Band Bhulna Sakdina Official Music Video YouTube thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-thumbnail-slot-5',
      title: 'Kataav "Maya Ke Ho?" — Music Video Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Music Video 16:9',
      shortDescription:
        'Romantic golden-hour music video thumbnail featuring sunlit hill backdrop, floating rose petals, and brush script typography.',
      brief:
        'Music video thumbnail for Kataav — Maya Ke Ho?',
      objective:
        'Capture emotional warmth and cinematic romance with clean visual balance between subject embrace and title placement.',
      creativeApproach:
        'Sun-drenched rim flare, shallow foreground floral depth, expressive red-and-black Devanagari brush lettering, and subtle crest ornamentation.',
      deliverables: ['16:9 YouTube Music Video Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/kataav_music_video__final_4a02163d.png',
      imageAlt: 'Kataav Maya Ke Ho music video YouTube thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-thumbnail-slot-6',
      title: 'GTA VI Tropical Livestream — Gaming Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Livestream 16:9',
      shortDescription:
        'Vibrant tropical gaming livestream thumbnail uniting creator portrait integration with GTA VI characters and coastal palms.',
      brief:
        'YouTube gaming livestream thumbnail featuring tropical action framing for @CARRYISLIVE.',
      objective:
        'Drive livestream click appeal with bright sunlit contrast, recognizable GTA VI branding, and clear LIVE indicator.',
      creativeApproach:
        'Seamless three-character boat composition, matched tropical color grading on the creator portrait, and punchy saturated sky tones.',
      deliverables: ['16:9 YouTube Livestream Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/Tropical_GTA_V_Livestream_Action_6e4318ae.png',
      imageAlt: 'GTA VI Tropical Livestream YouTube gaming thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-thumbnail-slot-7',
      title: 'Yeti Airlines "What\'s Went Wrong?" — Documentary',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Documentary 16:9',
      shortDescription:
        'Aviation documentary thumbnail pairing dramatic storm clouds, aircraft profile, crowd depth, and stark red-white headline contrast.',
      brief:
        'Investigative storytelling thumbnail examining the Yeti Airlines 9N-AMN story.',
      objective:
        'Establish immediate narrative weight and curiosity using stark typographic contrast against moody skies.',
      creativeApproach:
        'Dark storm cloud composite, sharp aircraft isolation, blurred foreground crowd for scale, and bold red highlight block.',
      deliverables: ['16:9 Documentary YouTube Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/THUMBNAIL_ea77a2db.png',
      imageAlt: 'Yeti Airlines Whats Went Wrong documentary YouTube thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-thumbnail-slot-8',
      title: 'The Nepal Richest City — Documentary Thumbnail',
      category: 'Thumbnails',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'YouTube Thumbnail',
      yearLabel: 'Storytelling 16:9',
      shortDescription:
        'Regional documentary thumbnail combining Boudhanath Stupa over currency texture, Kathmandu map callout, and emerald studio lighting.',
      brief:
        'YouTube feature thumbnail exploring Nepal\'s economic center and Kathmandu Valley.',
      objective:
        'Visualize wealth, geography, and cultural identity immediately through layered landmarks and crisp map framing.',
      creativeApproach:
        'Vibrant green backdrop contrast, distressed red-black headline blocks, Boudhanath Stupa cutout over banknotes, and directional map arrow.',
      deliverables: ['16:9 YouTube Feature Thumbnail'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/CR_dd9623b6.png',
      imageAlt: 'The Nepal Richest City documentary YouTube thumbnail by Sahil Design',
      artboardTheme: 'thumbnail-creator',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'gallery-sports-slot-4',
      title: 'Chitwan Rhinos vs Pokhara Avengers — Matchday',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Match-Day Graphic',
      yearLabel: '6 Nov · 5 PM',
      shortDescription:
        'Atmospheric dark-teal matchday poster featuring tri-player portrait hierarchy, team crests, and T.U. Cricket Stadium fixture info.',
      brief:
        'Matchday graphic for Chitwan Rhinos vs Pokhara Avengers (6 Nov, 5 PM at T.U. Cricket Stadium).',
      objective:
        'Create dramatic pre-match anticipation while balancing orange team jerseys against cool waterfall cave lighting.',
      creativeApproach:
        'Deep teal atmospheric backdrop, layered player sizing for visual hierarchy, clean Matchday typography, and structured sponsor bar.',
      deliverables: ['Match-Day Social Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/image__13__11197c86.png',
      imageAlt: 'Chitwan Rhinos vs Pokhara Avengers Matchday sports graphic by Sahil Design',
      artboardTheme: 'sports-matchday',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-sports-slot-5',
      title: 'Chitwan Rhinos Starting XI — Squad Lineup',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Starting XI Graphic',
      yearLabel: 'Match Lineup',
      shortDescription:
        'Structured eleven-player squad lineup card combining vertical RHINOS display type, toss update, and crisp player portrait cards.',
      brief:
        'Official Starting XI lineup graphic for Chitwan Rhinos vs Sudurpaschim Royals.',
      objective:
        'Present all eleven squad members, toss decision, and opponent matchup cleanly in one scannable social frame.',
      creativeApproach:
        'Modular 3-column player portrait grid, oversized vertical RHINOS watermark typography, and warm orange-charcoal depth.',
      deliverables: ['Starting XI Social Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/916226706_959110010390632_2401031751344710484_n_225e0c0a.png',
      imageAlt: 'Chitwan Rhinos Starting XI squad lineup sports graphic by Sahil Design',
      artboardTheme: 'sports-lineup',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-sports-slot-6',
      title: 'Rijan Dhakal — Golden Cap & Player of the Tournament',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Player Award Graphic',
      yearLabel: 'Tournament Honors',
      shortDescription:
        'Achievement celebration graphic honoring Rijan Dhakal with foreground cricket ball focus, ghosted celebration layer, and bold award titles.',
      brief:
        'Congratulatory sports poster highlighting Rijan Dhakal\'s Golden Cap, Highest Wicket Taker, and Player of the Tournament honors.',
      objective:
        'Celebrate multiple tournament accolades in a crisp, memorable vertical tribute.',
      creativeApproach:
        'Shallow depth-of-field cricket ball foreground, subtle background celebration silhouette, and strong white-orange typographic hierarchy.',
      deliverables: ['Player Achievement Social Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/920963436_3732314970264717_7371502714077164692_n_3ab3f296.png',
      imageAlt: 'Congratulations Rijan Dhakal Golden Cap Winner sports graphic by Sahil Design',
      artboardTheme: 'sports-matchday',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-sports-slot-7',
      title: 'Kamil Mishara — Energetic Player of the Tournament',
      category: 'Sports Graphics',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Player Award Graphic',
      yearLabel: 'Tournament Honors',
      shortDescription:
        'Dynamic cricket award poster pairing a full-swing batting silhouette with a sunlit portrait and bold condensed player typography.',
      brief:
        'Congratulatory social poster celebrating Kamil Mishara as Energetic Player of the Tournament.',
      objective:
        'Blend high-energy batting motion with clean portrait presence and team sponsor visibility.',
      creativeApproach:
        'Warm stadium light streaks, dual-scale portrait and action cutout layering, and high-contrast white condensed player name.',
      deliverables: ['Player Award Social Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/916013219_2465290777547297_3804322366605401903_n_b8a77702.png',
      imageAlt: 'Kamil Mishara Energetic Player of the Tournament sports graphic by Sahil Design',
      artboardTheme: 'sports-lineup',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-3',
      title: 'Nepal Will Rise Again — Relief & Awareness Visual',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Campaign Visual',
      yearLabel: 'Social Awareness',
      shortDescription:
        'Editorial relief campaign artwork blending Himalayan mountain photography, double-exposure typography, and torn-paper foreground depth.',
      brief:
        'Social awareness and relief support campaign visual centered on resilience and community action.',
      objective:
        'Communicate urgency, solidarity, and hope through atmospheric visual storytelling and restrained warm accent cues.',
      creativeApproach:
        'Double-exposure mountain and stupa masking inside NEPAL display letters, textured parchment grain, and rescue helicopter focal point.',
      deliverables: ['Social Awareness Campaign Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/Artboard_fsfsdfv__1__c32ab082.png',
      imageAlt: 'Nepal Will Rise Again social awareness campaign graphic by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-4',
      title: 'Sri Dwaraka — Special Andhra Thali Promo',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Restaurant Social Post',
      yearLabel: 'Food & Hospitality',
      shortDescription:
        'Appetizing restaurant promotional flyer pairing overhead thali photography with clean pricing callouts and warm spice-inspired tones.',
      brief:
        'Social media promotional design for Sri Dwaraka highlighting Special Andhra Thali menu options.',
      objective:
        'Showcase the variety of thali dishes while keeping menu prices, phone number, and location immediately readable.',
      creativeApproach:
        'Split warm-cream and textured-crimson layout, directional hand-drawn arrow cue, and bold price list banner.',
      deliverables: ['Instagram / Facebook Promotional Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/crr_93f1bc1a.png',
      imageAlt: 'Sri Dwaraka Special Andhra Thali restaurant social media post by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-5',
      title: 'Kataav "Jhamaka Sajh Haru" — Cover Artwork',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Cover & Release Post',
      yearLabel: 'Music Release',
      shortDescription:
        'Atmospheric nocturnal music cover combining silhouette framing, full-moon flight motif, and expressive Devanagari calligraphy.',
      brief:
        'Single cover and social release artwork for Kataav — Jhamaka Sajh Haru.',
      objective:
        'Establish an evocative twilight mood that resonates across streaming platforms and social feed announcements.',
      creativeApproach:
        'Teal-indigo ambient light wash, vintage distressed edge framing, glowing valley bokeh, and bespoke Devanagari title treatment.',
      deliverables: ['Square Cover Art & Social Release Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/katav_cover_f48fb532.png',
      imageAlt: 'Kataav Jhamaka Sajh Haru cover art and social post by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-6',
      title: 'ISMT College Chitwan — BSc.IT Admission Post',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Education Social Post',
      yearLabel: 'Admission Campaign',
      shortDescription:
        'High-contrast college admission graphic pairing student portraits and campus architecture with electric-blue gradients and course badges.',
      brief:
        'Admission promotional creative for ISMT College Chitwan featuring the BSc.IT program.',
      objective:
        'Capture prospective students\' attention while presenting degree options, scholarship availability, and contact details clearly.',
      creativeApproach:
        'Deep royal-blue backdrop, diagonal Admission Ongoing tape accents, layered student portraits, and structured bottom contact strip.',
      deliverables: ['Social Media Admission Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/ismt.png_cr_b354e21c.png',
      imageAlt: 'ISMT College Chitwan BSc.IT admission social media post by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-7',
      title: 'Ranju Darshana — Congratulatory Social Post',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Public Figure Post',
      yearLabel: 'Social Graphic',
      shortDescription:
        'Clean cobalt-blue congratulatory post balancing bold Nepali headline lettering, subject portrait cutout, and vote count callout.',
      brief:
        'Congratulatory social media graphic for Ranju Darshana (Kathmandu Constituency 1).',
      objective:
        'Deliver a crisp, dignified announcement layout with immediate typographic readability across mobile feeds.',
      creativeApproach:
        'Smooth blue radial gradient, balanced white-yellow Nepali typography, clean portrait integration, and centered vote count lockup.',
      deliverables: ['Social Announcement Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/POLITICS_4c1e6621.png',
      imageAlt: 'Ranju Darshana Hardik Badhai social media post by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-social-slot-8',
      title: 'Greenland Public School — +2 Pre-Registration',
      category: 'Social Media Posts',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Education Social Post',
      yearLabel: 'Admissions',
      shortDescription:
        'Structured academic admission social card integrating stream listings, QR registration code, and Chitwan enquiry details.',
      brief:
        'Pre-registration social media flyer for Greenland Public School (+2 Science, Management & Hotel Management).',
      objective:
        'Make academic streams and direct QR registration effortless to scan on mobile screens.',
      creativeApproach:
        'Diagonal emerald-white split layout, dotted halftone texture, clear stream typography, and prominent QR scan box.',
      deliverables: ['Square Admission Social Post'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/g_c_85deb74b.png',
      imageAlt: 'Greenland Public School +2 Pre-Registration social media post by Sahil Design',
      artboardTheme: 'social-campaign',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-kataav-premiere-poster',
      title: 'Kataav "Swakhyat" — Music Video Premiere Poster',
      category: 'Posters',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Event Premiere Poster',
      yearLabel: 'Music Event',
      shortDescription:
        'Torn-paper collage event poster announcing the Swakhyat music video premiere in Bharatpur with gold display lettering.',
      brief:
        'Live event premiere poster for Chitwan Rocks Presents Kataav — The Escarpment ("Swakhyat").',
      objective:
        'Highlight the band, song title, venue, and date cleanly while conveying an indie live-music aesthetic.',
      creativeApproach:
        'Deep royal-blue backdrop, monochrome band cutout framed inside torn paper textures, ornate gold KATAAV logotype, and clear schedule footer.',
      deliverables: ['Event Premiere Poster'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/H_e61840f0.png',
      imageAlt: 'Kataav Swakhyat Music Video Premiere event poster by Sahil Design',
      artboardTheme: 'event-poster',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-blone-gallery-branding',
      title: 'Blone Gallery — Multi-Variant Logo System',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Brand Identity',
      yearLabel: 'Photography',
      shortDescription:
        'Modular aperture-inspired wordmark presented across six high-contrast light, dark, gold, and orange brand applications.',
      brief:
        'Multi-surface logo and wordmark identity system created for Blone Gallery.',
      objective:
        'Build a recognizable photography-themed mark whose center aperture icon adapts cleanly across white, black, yellow, and orange backgrounds.',
      creativeApproach:
        'Replaced the letter O with framed camera aperture, lens, and camera silhouettes paired with bold geometric sans typography and balanced tagline rules.',
      deliverables: ['Primary Wordmark', 'Multi-Surface Variants', 'Icon System'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/WhatsApp_Image_2026-08-21_at_5.19.19_PM_7497adb3.jpeg',
      imageAlt: 'Blone Gallery multi-variant camera lens logo sheet by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-ss-krishi-farm-logo',
      title: 'S.S Krishi Farm — Agricultural Brand Logo',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Brand Logo',
      yearLabel: 'Agriculture',
      shortDescription:
        'Organic monogram and typographic emblem blending botanical leaves, rising sun warmth, and cultivated soil forms.',
      brief:
        'Brand logo identity designed for S.S Krishi Farm.',
      objective:
        'Express natural farming roots and growth in a clean, approachable mark suited for packaging, signage, and digital profiles.',
      creativeApproach:
        'Interlocked S.S letterforms shaped with leaf veins and tilled earth curves around a centered sun emblem, grounded by balanced green and earth-brown typography.',
      deliverables: ['Primary Brand Logo', 'Monogram Emblem'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/logo__3__a482018e.png',
      imageAlt: 'S.S Krishi Farm agricultural brand logo by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'light',
    },
    {
      id: 'gallery-dirt-modification-crest',
      title: 'The Dirt Modification — Motorsports Crest',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Mascot Emblem',
      yearLabel: 'Motorsports',
      shortDescription:
        'Illustrated motocross rider crest combining mud-splash motion, custom orange dirt bike detail, and beveled display typography.',
      brief:
        'Custom illustrated emblem and sticker badge for The Dirt Modification.',
      objective:
        'Capture off-road speed and garage modification attitude in a bold badge that stands out on apparel, decals, and social avatars.',
      creativeApproach:
        'Paired a high-detail green rider and orange dirt bike illustration above heavy beveled orange lettering framed inside an angular black shield.',
      deliverables: ['Illustrated Mascot Logo', 'Die-Cut Sticker Crest'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/logo_1_bb3c0249.png',
      imageAlt: 'The Dirt Modification motocross mascot logo by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'light',
    },
    {
      id: 'gallery-pub-projects-studio',
      title: 'PUB Projects Studio — Architecture Identity',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Studio Identity',
      yearLabel: 'Architecture',
      shortDescription:
        'Deep-teal architectural identity uniting a geometric P-roofline skyline monogram with Planning, Utility & Building typography.',
      brief:
        'Visual identity and logo lockup for PUB Projects Studio ("Planning with Purpose, Building with Precision").',
      objective:
        'Communicate architectural discipline and structural clarity through a minimal monochrome mark set on a refined dark-teal field.',
      creativeApproach:
        'Integrated multi-tower silhouettes rising from a pitched roof frame enclosing the P monogram, balanced beside bold uppercase wordmark and clean descriptor lines.',
      deliverables: ['Architectural Emblem', 'Primary Wordmark Lockup'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/architecture_copy-Recovered__e-Recovered77__1__84e67528.png',
      imageAlt: 'PUB Projects Studio architecture brand identity on deep teal by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'cover-center',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-nepali-cricket-scoreboard',
      title: 'Nepali Cricket Scoreboard — Shield Crest',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Sports Media Brand',
      yearLabel: 'Cricket Media',
      shortDescription:
        'Patriotic shield crest uniting Himalayan peaks, Nepal flag motif, cricket bat silhouette, and crisp scoreboard numerals.',
      brief:
        'Channel identity crest for Nepali Cricket Scoreboard ("123/6").',
      objective:
        'Establish an immediately recognizable Nepali cricket brand icon tailored for live match updates, avatars, and broadcast graphics.',
      creativeApproach:
        'Combined snow-capped mountain ridges, crimson-and-navy shield geometry, sun-and-moon flag emblems, angled bat strokes, and stacked condensed typography.',
      deliverables: ['Channel Shield Logo', 'Typography Lockup'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/LOGO22__1___1__3b1cf001.png',
      imageAlt: 'Nepali Cricket Scoreboard 123/6 shield crest logo by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'light',
    },
    {
      id: 'gallery-roj-nish-horizontal-logo',
      title: 'Roj & Nish Pty Ltd — Horizontal Brand Lockup',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Commercial Brand',
      yearLabel: 'Laundry Service',
      shortDescription:
        'Fresh blue-to-green RN water-droplet monogram paired with a crisp horizontal corporate wordmark and ESTD 2024 mark.',
      brief:
        'Primary horizontal logo lockup designed for Roj & Nish Pty Ltd Laundry Service.',
      objective:
        'Convey cleanliness, freshness, and modern commercial reliability across invoices, uniforms, storefronts, and social headers.',
      creativeApproach:
        'Blended a crisp water droplet and sparkle bubbles directly into a fluid RN ribbon inside a sweeping blue-green ring beside structured uppercase typography.',
      deliverables: ['Horizontal Brand Lockup', 'Watermark Version'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/logo_watermark_1d8612ad.jpg',
      imageAlt: 'Roj & Nish Pty Ltd Laundry Service horizontal logo lockup by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'light',
    },
    {
      id: 'gallery-roj-nish-circular-badge',
      title: 'Roj & Nish Pty Ltd — Circular Badge Variant',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Badge Identity',
      yearLabel: 'Laundry Service',
      shortDescription:
        'Self-contained circular badge lockup adapting the RN water-droplet monogram for seals, profile avatars, and garment tags.',
      brief:
        'Compact circular seal identity variant for Roj & Nish Pty Ltd Laundry Service.',
      objective:
        'Give the brand a versatile 1:1 emblem that stays sharp inside circular social avatars, van decals, and embroidered uniform patches.',
      creativeApproach:
        'Centered the gradient RN monogram above the corporate title and ESTD 2024 rules inside overlapping dynamic aqua-to-emerald orbital rings.',
      deliverables: ['Circular Brand Badge', 'Avatar & Seal System'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/logo_laundry__1___2__bb7ba1d5.png',
      imageAlt: 'Roj & Nish Pty Ltd Laundry Service circular badge logo by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'light',
    },
    {
      id: 'gallery-winter-showdown-tournament',
      title: 'Winter Showdown — Pause Events Tournament Crest',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Tournament Identity',
      yearLabel: 'Esports & Events',
      shortDescription:
        'Beveled metallic shield emblem featuring electric-blue angular wings and bold 3D Winter Showdown event lettering.',
      brief:
        'Official tournament crest designed for The Pause Series — Winter Showdown, presented by Pause Events (Pause For Cause).',
      objective:
        'Deliver high-impact competitive broadcast authority for tournament brackets, stream overlays, and promotional posters.',
      creativeApproach:
        'Constructed an armored hexagonal crest with icy silver-white extruded display type, electric-blue bevels, and integrated Pause Events sub-branding.',
      deliverables: ['Tournament Crest', 'Broadcast Identity Badge'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/tournament_logo_58227cee.png',
      imageAlt: 'The Pause Series Winter Showdown tournament crest logo by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-himalaya-moms-brand-identity',
      title: 'Himalaya Moms — Full Brand Identity & Collateral',
      category: 'Branding',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Brand Identity System',
      yearLabel: 'Hospitality',
      shortDescription:
        'Complete visual identity for Himalaya Moms ("Taste of Home from the Himalayas") across mascot crest, signage, menus, and merch.',
      brief:
        'Comprehensive logo and collateral system designed for Himalaya Moms restaurant and café.',
      objective:
        'Unite authentic Nepalese warmth, Himalayan scenery, and momo/thukpa comfort food into a cohesive badge that translates across signage, menus, caps, and social icons.',
      creativeApproach:
        'Illustrated a welcoming Nepalese host over Boudhanath Stupa, temple silhouettes, and snow peaks inside an arched emblem, supported by menu, wall sign, badge, and monochrome lockups.',
      deliverables: ['Primary Illustrated Crest', 'Signage & Menu Lockups', 'App Icons & Merch'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/THIRD_KIT_b7ecd362.png',
      imageAlt: 'Himalaya Moms brand identity concept sheet with logo, signage, menu, and cap mockups by Sahil Design',
      artboardTheme: 'brand-identity',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'cover',
      visualSurface: 'light',
    },
    {
      id: 'gallery-kazi-expert-lan-prize',
      title: 'Kazi Esports — Expert LAN Season-1 Prize Pool',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Tournament Flyer',
      yearLabel: 'Free Fire LAN',
      shortDescription:
        'High-energy Free Fire LAN tournament poster featuring a 1,00,000 NPR prize pool, character cutouts, and venue details.',
      brief:
        'Tournament announcement poster for Kazi Esports × Expert LAN Season-1 at Valmiki Shiksha Sadan (72 Slots).',
      objective:
        'Highlight the 1,00,000 NPR prize pool, slot capacity, venue, and full sponsor strip clearly in one frame.',
      creativeApproach:
        'Royal-blue arena backdrop with gold-outlined Free Fire characters, flame-textured prize numerals, and a structured partner bar.',
      deliverables: ['Tournament Poster', 'Sponsor Strip Layout'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/2_fd_4b49f889.png',
      imageAlt: 'Kazi Esports Expert LAN Season-1 1,00,000 NPR Free Fire tournament poster by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-pause-events-battlefield',
      title: 'Pause Events — "The Battlefield Is Calling You"',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Teaser Key Visual',
      yearLabel: 'PUBG Tournament',
      shortDescription:
        'Cinematic teaser artwork for Pause Events combining a convertible cruiser scene, skyline horizon, and angled display title.',
      brief:
        'Pre-launch tournament teaser poster presented by Pause Events ("Coming Soon — The battlefield is calling you").',
      objective:
        'Build pre-event anticipation with cinematic color grading, bold perspective type, and clean brand presentation.',
      creativeApproach:
        'Golden sunset-to-cyan sky contrast framing the helmeted driver, transport plane silhouette, and angled flame-orange Coming Soon headline.',
      deliverables: ['Teaser Poster', 'Key Visual'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/motiobn_blur_cg_3a48bee4.png',
      imageAlt: 'Pause Events Coming Soon PUBG tournament teaser key visual by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-kazi-lan-reveal-teaser',
      title: 'Kazi Esports — LAN Event Reveal Teaser',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Event Teaser',
      yearLabel: 'Esports LAN',
      shortDescription:
        'Reveal teaser post combining a draped mystery silhouette, pinned regional map outline, and character render.',
      brief:
        'Pre-announcement social graphic for Kazi Esports ("GET READY — LAN EVENT").',
      objective:
        'Spark community curiosity around the upcoming regional LAN location and tournament reveal.',
      creativeApproach:
        'Deep cobalt backdrop anchoring high-contrast yellow display typography, a crimson-draped mystery object, and regional pin graphic.',
      deliverables: ['Social Teaser Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/COPY_TOUR_562f1233.png',
      imageAlt: 'Kazi Esports LAN Event get ready teaser graphic by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-expert-lan-crown-logo',
      title: 'Expert LAN Season-1 — Tournament Crown Emblem',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Esports Crest',
      yearLabel: 'Brand Identity',
      shortDescription:
        'Faceted gold crown and electric-blue typographic shield created as the official crest for Expert LAN Season-1.',
      brief:
        'Official tournament emblem designed for Expert LAN Season-1.',
      objective:
        'Create a metallic competitive shield mark scalable across tournament posters, stage banners, and broadcast overlays.',
      creativeApproach:
        'Razor-edged gold bevel trim framing a polygonal golden crown, gradient blue EXPERT lettering, and stacked Season-1 lockup.',
      deliverables: ['Tournament Crest', 'Esports Badge'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/Expert_LAN_Season-1_Logo_Design__1__1c86d2d3.png',
      imageAlt: 'Expert LAN Season-1 faceted crown esports crest by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-mlbb-golden-hour-closed',
      title: 'MLBB Golden Hour Cup — Registration Closed',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Tournament Notice',
      yearLabel: 'Mobile Legends',
      shortDescription:
        'Radiant gold Mobile Legends tournament post announcing Golden Hour Cup registration closure with violet halftone display text.',
      brief:
        'Official registration status announcement for Mobile Legends: Bang Bang — Golden Hour Cup (WinTheStage).',
      objective:
        'Communicate registration closure clearly while maintaining vibrant hero energy and official Golden Month branding.',
      creativeApproach:
        'Layered golden hero key art, intricate corner filigree borders, purple dotted display typography, and repeating bottom ticker strip.',
      deliverables: ['Tournament Status Post', 'Broadcast Frame'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/REG_END_52139183.png',
      imageAlt: 'Mobile Legends Bang Bang Golden Hour Cup Registration Closed graphic by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-mlbb-golden-hour-quiz',
      title: 'MLBB Golden Hour Cup — Interactive Quiz Post',
      category: 'Esports Works',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Community Post',
      yearLabel: 'Mobile Legends',
      shortDescription:
        'Interactive multiple-choice community engagement graphic matching the Golden Hour Cup visual identity system.',
      brief:
        'Social engagement quiz post for Mobile Legends: Bang Bang — Golden Hour Cup.',
      objective:
        'Drive comments and reactions with scannable four-option banners while staying cohesive with the tournament gold-and-violet palette.',
      creativeApproach:
        'Side-framed hero illustration paired with centered violet headline type and four high-contrast orange answer banners.',
      deliverables: ['Community Engagement Graphic'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/QUIZ_6532b5fd.png',
      imageAlt: 'Mobile Legends Bang Bang Golden Hour Cup interactive quiz post by Sahil Design',
      artboardTheme: 'esports-works',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'contain',
      visualSurface: 'dark',
    },
    {
      id: 'gallery-merch-heritage-nepal',
      title: 'Nepal "Where Heritage Meets Himalaya" — Streetwear Tee',
      category: 'Merch Design',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Apparel Graphic',
      yearLabel: 'Streetwear Tee',
      shortDescription:
        'Monochrome panelled chest print combining topographic contours, pagoda architecture, Himalayan peaks, and Nepali script.',
      brief:
        'Oversized white streetwear T-shirt graphic celebrating Nepalese heritage and mountain culture.',
      objective:
        'Create a detailed editorial screen-print layout blending Devanagari typography, architectural heritage, and alpine scenery.',
      creativeApproach:
        'Topographic Nepal header band, vertical Devanagari caption along the left margin, and multi-panel monochrome woodcut frames.',
      deliverables: ['Apparel Graphic', 'Chest Print Mockup'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/7_0130e6b1.png',
      imageAlt: 'White oversized streetwear tee featuring Nepal Where Heritage Meets Himalaya print by Sahil Design',
      artboardTheme: 'merch-design',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'cover-center',
    },
    {
      id: 'gallery-merch-kumari-tee',
      title: 'KUMARI — Illustrated Heritage Apparel Tee',
      category: 'Merch Design',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Illustration Print',
      yearLabel: 'Streetwear Tee',
      shortDescription:
        'Crimson-and-gold illustrated Living Goddess Kumari portrait framed inside ornate temple borders on a cream oversized tee.',
      brief:
        'Cultural graphic apparel piece centered on the Living Goddess Kumari motif.',
      objective:
        'Honor traditional Nepalese iconography in a crisp contemporary streetwear palette suited for screen printing.',
      creativeApproach:
        'Symmetric ornamental headdress and patterned border rendered in vermilion, warm gold, and charcoal ink beneath bold KUMARI block lettering.',
      deliverables: ['Character Print Graphic', 'Apparel Mockup'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/5_7546dace.png',
      imageAlt: 'Cream oversized tee featuring illustrated Kumari portrait graphic by Sahil Design',
      artboardTheme: 'merch-design',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'cover-center',
    },
    {
      id: 'gallery-merch-laligurans-tee',
      title: 'Laligurans "Nepal\'s Floral Gem" — Botanical Tee',
      category: 'Merch Design',
      featured: false,
      isConceptPlaceholder: false,
      statusLabel: 'Editorial Print',
      yearLabel: 'Streetwear Tee',
      shortDescription:
        'Botanical Rhododendron (Laligurans) illustration paired with vertical English title, Devanagari label, and editorial field notes.',
      brief:
        'Botanical streetwear tee graphic inspired by Nepal\'s national flower, the Laligurans (Rhododendron).',
      objective:
        'Balance delicate hand-drawn floral cluster artwork with structured modern poster typography on cream garment stock.',
      creativeApproach:
        'Anchored the blooming scarlet cluster against a muted terracotta block framed by bold vertical LALIGURANS lettering and compact story copy.',
      deliverables: ['Botanical Apparel Print', 'Garment Mockup'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '/assets/aistudio/8.2_4566aa64.png',
      imageAlt: 'Cream oversized tee featuring Laligurans botanical illustration by Sahil Design',
      artboardTheme: 'merch-design',
      aspectClass: 'aspect-[4/3]',
      visualFit: 'cover-center',
    },
    {
      id: 'gallery-merch-slot-4',
      title: 'Merch Design Slot 04 — Ready for Artwork',
      category: 'Merch Design',
      featured: false,
      isConceptPlaceholder: true,
      statusLabel: 'Merch Placeholder · Slot 04',
      yearLabel: 'Merch Design',
      shortDescription:
        'Ready-to-replace merch design slot. Upload jersey concepts, hoodie graphics, streetwear tees, or apparel mockups here.',
      brief:
        'Editable placeholder slot prepared for Sahil Design apparel, jersey, and merchandise artwork.',
      objective:
        'Present custom apparel graphics, jersey kits, and wearable merchandise concepts with clean visual clarity.',
      creativeApproach:
        'Replace this placeholder in src/config/portfolioConfig.ts or by uploading your merch artwork directly.',
      deliverables: ['Merch & Apparel Design'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '',
      imageAlt: 'Placeholder artboard for Merch Design Slot 04',
      artboardTheme: 'merch-design',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gallery-merch-slot-5',
      title: 'Merch Design Slot 05 — Ready for Artwork',
      category: 'Merch Design',
      featured: false,
      isConceptPlaceholder: true,
      statusLabel: 'Merch Placeholder · Slot 05',
      yearLabel: 'Merch Design',
      shortDescription:
        'Ready-to-replace merch design slot. Upload jersey concepts, hoodie graphics, streetwear tees, or apparel mockups here.',
      brief:
        'Editable placeholder slot prepared for Sahil Design apparel, jersey, and merchandise artwork.',
      objective:
        'Present custom apparel graphics, jersey kits, and wearable merchandise concepts with clean visual clarity.',
      creativeApproach:
        'Replace this placeholder in src/config/portfolioConfig.ts or by uploading your merch artwork directly.',
      deliverables: ['Merch & Apparel Design'],
      toolsPlaceholder: 'Editable tools slot (add confirmed software in portfolioConfig.ts)',
      image: '',
      imageAlt: 'Placeholder artboard for Merch Design Slot 05',
      artboardTheme: 'merch-design',
      aspectClass: 'aspect-[4/3]',
    },
  ] as PortfolioProject[],

  services: [
    {
      id: 'service-sports',
      number: '01',
      title: 'Sports Graphics',
      categoryKey: 'Sports Graphics',
      description:
        'Match-day announcements, player highlights, scorecards, and squad lineup graphics crafted for crisp mobile feed impact.',
      deliverableExamples: ['Match-Day Posts', 'Scorecards', 'Player Spotlights'],
    },
    {
      id: 'service-social',
      number: '02',
      title: 'Social Media Design',
      categoryKey: 'Social Media Posts',
      description:
        'Cohesive Instagram posts, carousels, and story visuals designed to communicate brand messages clearly and consistently.',
      deliverableExamples: ['Carousel Posts', 'Story Kits', 'Campaign Visuals'],
    },
    {
      id: 'service-thumbnails',
      number: '03',
      title: 'Thumbnail Design',
      categoryKey: 'Thumbnails',
      description:
        'Focused widescreen compositions with bold visual hierarchy and clean typography built for YouTube and video creators.',
      deliverableExamples: ['YouTube Thumbnails', 'Series Templates', 'Focal Framing'],
    },
    {
      id: 'service-branding',
      number: '04',
      title: 'Branding',
      categoryKey: 'Branding',
      description:
        'Logo marks, color palettes, typography pairings, and social visual guidelines tailored for emerging creators and businesses.',
      deliverableExamples: ['Logo & Monogram', 'Visual Identity', 'Brand Assets'],
    },
    {
      id: 'service-posters',
      number: '05',
      title: 'Poster Design',
      categoryKey: 'Posters',
      description:
        'Event posters, promotional key visuals, and campaign prints combining expressive typography with structured layout clarity.',
      deliverableExamples: ['Event Posters', 'Promotional Flyers', 'Digital Key Visuals'],
    },
  ] as ServiceItem[],

  testimonialsNote:
    'Sample feedback reflecting collaborations with Nepali YouTubers, esports organizers, musicians, and creators — replace or update any quote in src/config/portfolioConfig.ts.',

  testimonials: [
    {
      id: 'review-aarav',
      name: 'Aarav Adhikari',
      initials: 'AA',
      creatorRole: 'YouTube Gaming & Esports Creator',
      location: 'Kathmandu, Nepal',
      category: 'Thumbnails',
      rating: 5,
      quote:
        'Sahil understands YouTube click psychology better than anyone I have worked with. Every gaming and livestream thumbnail stands out cleanly even on tiny mobile screens.',
    },
    {
      id: 'review-prabesh',
      name: 'Prabesh Gurung',
      initials: 'PG',
      creatorRole: 'Indie Music Creator & Filmmaker',
      location: 'Pokhara, Nepal',
      category: 'Posters',
      rating: 5,
      quote:
        'From song cover art to premiere posters, he nails the exact atmosphere from a short brief. Quick turnarounds, sharp typography, and zero hassle on revisions.',
    },
    {
      id: 'review-sushant',
      name: 'Sushant Thapa',
      initials: 'ST',
      creatorRole: 'Nepali Cricket & Sports Creator',
      location: 'Chitwan, Nepal',
      category: 'Sports Graphics',
      rating: 5,
      quote:
        'Match-day schedules move fast in cricket, and Sahil delivers crisp lineup cards and player spotlights right on time before every big clash.',
    },
    {
      id: 'review-kritika',
      name: 'Kritika Shrestha',
      initials: 'KS',
      creatorRole: 'Tech & Lifestyle YouTuber',
      location: 'Lalitpur, Nepal',
      category: 'Branding',
      rating: 5,
      quote:
        'I wanted my channel banner, thumbnails, and social posts to feel like one cohesive brand. Working with Sahil elevated my entire visual presence overnight.',
    },
    {
      id: 'review-bibek',
      name: 'Bibek Magar',
      initials: 'BM',
      creatorRole: 'Esports Tournament Organizer & Streamer',
      location: 'Butwal, Nepal',
      category: 'Esports Works',
      rating: 5,
      quote:
        'Our LAN prize-pool posters, tournament crests, and registration announcements looked championship-level. Easily our go-to designer for every season.',
    },
    {
      id: 'review-nisha',
      name: 'Nisha Karki',
      initials: 'NK',
      creatorRole: 'Travel & Cultural Storyteller',
      location: 'Bharatpur, Nepal',
      category: 'Merch Design',
      rating: 5,
      quote:
        'His Nepal heritage tee artwork blended traditional motifs with modern streetwear balance. Our community loved the drop from the very first preview.',
    },
  ] as CreatorReview[],

  education: [
    {
      id: 'bsc-it-ismt',
      degree: 'Bachelor in BSc IT',
      institution: 'ISMT College',
      location: 'Nepal',
      graduationYear: '2028',
      statusNote: 'Expected Graduation: 2028',
      focusSummary:
        'Undergraduate Information Technology studies building analytical problem-solving, digital systems understanding, and technical precision alongside creative visual design practice.',
    },
  ] as EducationEntry[],

  contact: {
    heading: "Have a project in mind? Let's create something impactful.",
    subheading:
      'Available for creative collaborations, social media visual campaigns, sports graphics, thumbnails, and poster design inquiries.',
    /**
     * Optional: Add a Formspree or Web3Forms endpoint URL (e.g. "https://formspree.io/f/your-id").
     * When empty, the contact form runs in validated front-end preview mode and offers
     * direct pre-filled Email and WhatsApp handoff buttons.
     */
    contactFormEndpoint: '',
    projectTypes: [
      'Sports Graphics',
      'Social Media Design',
      'Thumbnail Design',
      'Branding',
      'Poster Design',
      'Esports Works',
      'Merch Design',
      'Other Creative Inquiry',
    ],
  },
} as const;
