export type BookCategory =
  | 'All'
  | 'Time Travel'
  | 'Sci-Fi Comedy'
  | 'Short Stories'
  | 'Upcoming';

export interface BookItem {
  id: string;
  title: string;
  displayTitle?: string;
  subtitle?: string;
  series?: string;
  kickerLabel: string;
  shortBlurb: string;
  genre: string;
  categories: BookCategory[];
  cover: string;
  backgroundImage: string;
  bgPosition?: string;
  bgBaseColor?: string;
  isLightBackground?: boolean;
  cropMockupMargin?: boolean;
  isFeatured?: boolean;
  status: 'Pre-Order' | 'Available' | 'Coming 2027' | 'Coming 2030';
  rating?: number;
  ratingNote?: string;
  audience?: string;
  tagline?: string;
  description: string[];
  authorNote?: string;
  amazonUrl?: string;
  samplePdfUrl?: string;
  trailerUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  avatar: string;
}

export const SITE_META = {
  brand: 'Peter D. Tutty',
  heroKicker: 'New Zealand Author · Science Fiction & Time Travel Fantasy',
  heroTitle: 'Discover the World of Peter D. Tutty',
  heroSubtitle: 'Where Imagination Comes to Life',
  heroLead:
    'Travel across the universe and throughout time with the incredible storytelling from this New Zealand author.',
  tagline: 'Your guide to a multiverse beyond the wildest imaginations.',
  email: 'peterdtutty@gmail.com',
  copyright: 'Copyright © 2025 PDT Productions. All rights reserved.',
  developerName: 'Rejuan || RejuanWebCrafts',
  developerUrl: 'https://www.linkedin.com/in/sheikh-rejuan-noor-5aa255171/',
  wistiaTrailerUrl:
    'https://fast.wistia.net/embed/iframe/g8oq92h80j?seo=false&autoplay=true&muted=false&loop=false&videoFoam=true',
  samplePdfUrl: '/pdfs/sydney-sample.pdf',
};

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/PeterDTutty/' },
  { name: 'Twitter', href: 'https://x.com/peterdtutty' },
  { name: 'Instagram', href: 'https://www.instagram.com/peterdtutty/' },
  { name: 'LinkedIn', href: 'http://linkedin.com/in/peter-d-tutty-55a441324/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@peterdtutty' },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Books', href: '#books' },
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Health', href: '#health' },
  { label: 'Contact', href: '#contact' },
];

export const WRITING_PILLARS = [
  {
    index: '01',
    title: 'Innovative Narrative Techniques',
    detail:
      'Layering historical intrigue, speculative physics, and unexpected humor into stories that reward attentive readers.',
  },
  {
    index: '02',
    title: 'Engaging and Relatable Characters',
    detail:
      'From curious young time detectives to hapless cosmic travelers, every cast is anchored by friendship, loyalty, and wit.',
  },
  {
    index: '03',
    title: 'Diverse Literary Genres',
    detail:
      'Spanning middle-grade time-travel mystery, satirical adult sci-fi comedy, poetry, poignant short stories, and community nonfiction.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Dedicated Excellence in Publishing',
    description:
      'Peter D. Tutty’s body of work reflects a deep commitment to crafting compelling narratives across a diverse range of genres. From riveting science fiction to captivating historical fantasies, his books invite readers into worlds rich with imagination and intrigue.',
  },
  {
    title: 'Global Reader Base',
    description:
      "Peter's ability to weave complex narratives with universal themes has resonated with a global audience, making his books beloved by readers around the world.",
  },
];

export const BOOKS: BookItem[] = [
  {
    id: 'sydney',
    title: 'Sydney',
    displayTitle: 'Sydney: The Time Detectives Club',
    subtitle: 'The Time Detectives Club',
    series: 'The Time Detectives Club · Book 2',
    kickerLabel: 'New · Time Detectives Club · Book 2',
    shortBlurb:
      "Back to 1833 Sydney, where a rogue plot threatens to rewrite the city's future.",
    genre: 'Fantasy / Time Travel Mystery',
    categories: ['All', 'Time Travel'],
    cover: '/assets/aistudio/Sydney_07cf4431.jpg',
    backgroundImage: '/assets/aistudio/Sydney_Enchanted_Forest_Clock_and_Serpent_fea68ed8.png',
    bgPosition: '50% 42%',
    bgBaseColor: '#0A1C16',
    isFeatured: true,
    status: 'Pre-Order',
    audience: 'Ages 9–14 · NZ English Edition',
    tagline: 'A twisted timeline. A dying city. Five kids with one chance to save the future.',
    description: [
      'The Time Detectives Club—Lincoln, Willow, Jaxon, Ezra, and their dragon companion Shihou—are no strangers to history’s mysteries. But when they’re summoned to Sydney, Australia in 1833, they discover a city teetering on the edge of collapse. Nature is failing. The parks are gone. And someone, or something, has poisoned the timeline itself.',
      'When the teens uncover a hidden journal buried beneath a plaque and a bottle of herbicide from the future, they know something is deeply wrong. Time has been tampered with, and it’s up to them to repair it.',
      'Guided by clues from the past and aided by awakening powers, the Time Detectives must battle snakes, time fractures, and a future where nature never recovered. As cracks form in the fabric of reality and the future begins to unravel, the team races to reverse the damage, before time runs out.',
      'But time travel has its price. Can they restore Sydney’s future without losing themselves in the past? Fast-paced, magical, and full of heart, Sydney is a thrilling time-travel adventure perfect for readers aged 9–14 who love fantasy, history, and saving the world.',
    ],
    amazonUrl:
      'https://www.amazon.com/Sydney-Time-Detectives-Peter-Tutty-ebook/dp/B0FTNWX6QN?ref_=ast_author_mpb',
    samplePdfUrl: '/pdfs/sydney-sample.pdf',
    trailerUrl: SITE_META.wistiaTrailerUrl,
  },
  {
    id: 'arrowtown',
    title: 'Arrowtown',
    displayTitle: 'Arrowtown: The Time Detectives Club',
    subtitle: 'The Time Detectives Club',
    series: 'The Time Detectives Club · Book 1',
    kickerLabel: 'Time Detectives Club · Book 1',
    shortBlurb:
      "Four friends hurled into New Zealand's 1866 gold rush with only a time dragon as their guide.",
    genre: 'Fantasy / Time Travel Mystery',
    categories: ['All', 'Time Travel'],
    cover: '/assets/aistudio/Arrowtown_98b59abc.jpg',
    backgroundImage: '/assets/aistudio/Arrowtown_Golden_Serpent_Around_the_Clock_374664b2.png',
    bgPosition: '52% 40%',
    bgBaseColor: '#1B1107',
    status: 'Available',
    rating: 4.8,
    ratingNote: '37 global ratings on Amazon',
    audience: 'Ages 9–14 · NZ English Edition',
    tagline: 'Gold rush intrigue, a lost golden dragon, and a race back to the present.',
    description: [
      'Join Lincoln, Willow, Jaxon, and Ezra as they stumble upon a lost golden dragon statue and find themselves transported back to the bustling gold rush era of Arrowtown in 1866.',
      'Trapped in time and armed only with their wits and friendship, they embark on a thrilling quest to solve the mysteries that will lead them back home. Navigate through hidden treasures, historical intrigue, and the perils of a town where every choice can change the future.',
      'Will they manage to unravel the secrets of the past before time runs out, or will Arrowtown become their new permanent residence? Discover this enthralling adventure where history and fantasy merge in the race against time.',
    ],
    amazonUrl:
      'https://www.amazon.com/dp/1067029451?ref=cm_sw_r_ffobk_mwn_dp_AYPNB8DK5NQRBEMHY2TK_1&ref_=cm_sw_r_ffobk_mwn_dp_AYPNB8DK5NQRBEMHY2TK_1&social_share=cm_sw_r_ffobk_mwn_dp_AYPNB8DK5NQRBEMHY2TK_1&language=en-US&bestFormat=true',
  },
  {
    id: 'this-mortal-star',
    title: 'This Mortal Star',
    series: 'The Jack Parson Series · Book 1',
    kickerLabel: 'Jack Parsons Series · Book 1',
    shortBlurb:
      'A witty, satirical collision of alien intervention, cosmic chaos, and very human absurdity.',
    genre: 'Sci-fi / Comedy',
    categories: ['All', 'Sci-Fi Comedy'],
    cover: '/assets/aistudio/This_Mortal_Star_4907ae60.jpg',
    backgroundImage: '/assets/aistudio/This_Mortal_Star_Cosmic_Sunrise_Rocket_Launch_6c21d0b9.png',
    bgPosition: '50% 45%',
    bgBaseColor: '#071222',
    status: 'Available',
    rating: 3.7,
    audience: 'Adult Sci-Fi Comedy',
    tagline: 'Sometimes what you really need to fight covid is a full box of chocolates — and 27 cats.',
    description: [
      'Explore one of Peter D. Tutty’s classic novels. This adult, sci-fi/comedy offers a unique look at the origins of Covid-19 and just how it reached Earth.',
      'This novel is pure fiction and pure silliness as the armies of clones arrive on Earth and go head-to-head with Mother Nature, the abducted masses, and even a few Asgardians!',
      'This is the first book in the Jack Parson series. The story continues in In Case Of Emergency.',
    ],
    authorNote:
      'It was my first book to receive a 1-star review and I am proud of that review to this day. You can’t make everybody laugh, but you can try to tickle a few funny ones along the way. Luckily it received enough 5-star reviews to balance it out!',
    amazonUrl: 'https://www.amazon.com/gp/product/B09RHZBJ9P/',
  },
  {
    id: 'in-case-of-emergency',
    title: 'In Case Of Emergency',
    series: 'The Jack Parson Series · Book 2',
    kickerLabel: 'Jack Parsons Series · Book 2',
    shortBlurb:
      'The cosmic misadventures escalate in the direct sequel to This Mortal Star.',
    genre: 'Sci-fi / Comedy',
    categories: ['All', 'Sci-Fi Comedy'],
    cover: '/assets/aistudio/In_Case_Of_Emergency_8fdf043e.jpg',
    backgroundImage: '/assets/aistudio/In_Case_of_Emergency_Levitating_Ruins_Beneath_Stormlight_fe53efe4.png',
    bgPosition: '50% 42%',
    bgBaseColor: '#0E1721',
    status: 'Available',
    rating: 3.7,
    audience: 'Adult Sci-Fi Comedy',
    tagline: 'If you had one chance to save the multiverse, would you trust Jack?',
    description: [
      'The cosmic chaos continues in the second installment of the Jack Parson sci-fi comedy series, following the hilarious, clone-filled mayhem of This Mortal Star.',
      'With the fate of the multiverse hanging by a thread and absurd predicaments waiting around every star system, Jack Parson is once again Earth’s least likely—and most entertaining—hope for survival.',
    ],
    amazonUrl: 'https://www.amazon.com/gp/product/B09TM8HV6T/',
  },
  {
    id: 'aardvark',
    title: 'Aardvark is an Unusual Word',
    kickerLabel: 'Best Short Stories',
    shortBlurb:
      'A thoughtful collection showcasing eccentric humor and sharp observations on modern life.',
    genre: 'Best Short Stories',
    categories: ['All', 'Short Stories'],
    cover: '/images/book-3.jpg',
    backgroundImage: '/assets/aistudio/Gothic_Moonlit_Aardvark_Moonlit_Gothic_Castle_and_Enchanted_Tome_616f9f5e.png',
    bgPosition: '50% 38%',
    bgBaseColor: '#101520',
    isLightBackground: false,
    cropMockupMargin: true,
    status: 'Available',
    rating: 4.1,
    audience: 'Short Fiction Collection',
    tagline: 'A collection of his finest works, all in one tome.',
    description: [
      'A thoughtful and wide-ranging collection showcasing Peter D. Tutty’s sharpest short fiction, eccentric humor, and reflective observations on modern life.',
      'Praised by readers for exploring relevant themes that mirror the world today while keeping every story engaging, surprising, and memorable.',
    ],
    amazonUrl: 'https://www.amazon.com/gp/product/B0B4N352R8/',
  },
  {
    id: 'sounds-of-silence',
    title: 'Sounds Of Silence',
    series: 'Jack Parson & Time Detectives Horizon',
    kickerLabel: 'Sci-fi / Comedy · Coming 2027',
    shortBlurb:
      'Jack is back just in time to save music as timelines collide from 1833 to the present.',
    genre: 'Sci-fi / Comedy',
    categories: ['All', 'Sci-Fi Comedy', 'Upcoming'],
    cover: '/assets/aistudio/Sounds_of_Silence_0c650b3c.png',
    backgroundImage: '/assets/aistudio/Sounds_of_Silence__Cream_Music_Notes_and_Trumpet_Background_923eb9d6.png',
    bgPosition: '50% 50%',
    bgBaseColor: '#FFF5DD',
    isLightBackground: true,
    status: 'Coming 2027',
    tagline: 'Jack is back — and just in time to save music.',
    description: [
      'The Time Detectives Club returns, whisked away to an unrecognizable Sydney. As they unravel the mystery of time tampering from 1833 to the present, they must navigate history to save their future.',
      'Currently underway and scheduled for release in 2027.',
    ],
  },
  {
    id: 'nova',
    title: 'Nova',
    kickerLabel: 'Standalone Fantasy · Coming 2030',
    shortBlurb:
      'When stars end, worlds sometimes are born anew—an ambitious standalone cosmic fantasy.',
    genre: 'Fantasy / Standalone Novel',
    categories: ['All', 'Upcoming'],
    cover: '/assets/aistudio/Nova_c3f626f9.png',
    backgroundImage: '/assets/aistudio/Nova_Crimson_Cosmic_Nebula_Vista_003cc2ca.png',
    bgPosition: '50% 50%',
    bgBaseColor: '#13050C',
    status: 'Coming 2030',
    tagline: 'When stars end, worlds sometimes are born anew.',
    description: [
      'An ambitious standalone fantasy novel from Peter D. Tutty exploring creation, endings, and the rebirth of worlds across the cosmos.',
      'In early development for an anticipated 2030 release.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'james-masters',
    name: 'James Masters',
    location: 'USA',
    quote:
      'Tutty delivers again with a clever, amusing sci-fi comedy. I enjoyed the story’s progression and especially the ending. Can’t wait for book three!',
    avatar: '/images/client-1.jpg',
  },
  {
    id: 'bruce-hudson',
    name: 'Bruce Hudson',
    location: 'USA',
    quote:
      'A superb debut! Like a mix of Hitchhiker’s Guide and Ben Elton’s Popcorn. I laughed out loud so often, even my cat was annoyed.',
    avatar: '/images/client-2.jpg',
  },
  {
    id: 'devannon-hubert',
    name: "De'Vannon Hubert",
    location: 'USA',
    quote:
      'A thoughtful and meaningful collection of stories. The author explores relevant issues that reflect our world today, making the read both engaging and impactful.',
    avatar: '/images/client-3.jpg',
  },
];

export const MS_PROJECT = {
  title: 'My Story',
  kicker: 'Health · Community Anthology Project',
  headline: 'Take part in an upcoming project from Peter D. Tutty',
  subtitle:
    'A collection of life experiences from people with MS, caregivers and businesses involved with Multiple Sclerosis.',
  cover: '/images/ms-project.jpg',
  paragraphs: [
    {
      strongLead: 'This is not my story.',
      underlineLead: 'This is our story:',
      body: 'those of us fighting Multiple Sclerosis on a daily basis, caring for people with MS and businesses helping with the battle. This book will tell the story of our struggles, our victories, our wins and our losses. As a guide to people with MS that there is a bigger community sharing the issues we face, as well as an information source to help normalise the experience faced by the newly diagnosed. This book seeks to help MS.',
    },
    {
      strongLead: 'We are seeking individuals in Auckland,',
      body: 'to begin with, to share some of their best tips, stories and anecdotes around MS. Make us laugh, make us cry, make us a part of your journey as we share in your voyage through a life with MS. A straightforward questionnaire has been created to allow you to easily and quickly tell your story and by doing so, help others. Sign up today and I promise to help in every way I can.',
    },
  ],
  disclaimer:
    'This project is being undertaken by myself, Peter D. Tutty, and my technical support person, Sheikh Rejuan Noor in our own time, with no funding. A share of the profits (which I am not expecting) will be donated to Auckland MS to assist in their valuable efforts in assisting those with MS. At the heart of this, I just want to share our stories, with others with MS, with the newly diagnosed, and also, allow this book to educate others outside of our exclusive MS club. If we do not reach our target contributor level in Auckland, we will expand our search. Take part. You won’t regret it. Help others with MS today.',
};
