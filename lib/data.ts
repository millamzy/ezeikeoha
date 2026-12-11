export interface BranchParent {
  name: string;
  title: string;
}

export interface FamilyBranchItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  focus: string;
  imageUrl: string;
  details: string;
  lineageOrder: number;
  generation: string;
  father: BranchParent;
  mother: BranchParent;
  subWings: string[];
}

export interface FamilyTreeRoot {
  name: string;
  fatherName: string;
  fatherTitle: string;
  motherName: string;
  motherTitle: string;
  title: string;
  origin: string;
  era: string;
  creed: string;
  description: string;
}

export interface FamilyEventItem {
  id: string;
  title: string;
  date: string;
  rawDate: string;
  location: string;
  category:
    | "Christmas Feast"
    | "Royal Family Assembly"
    | "Annual Gathering"
    | "Ndefo Day"
    | "Medical Outreach";
  description: string;
  activities?: string[];
  isTentative?: boolean;
  isPublic: boolean;
}

export interface FamilyAnnouncementItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
}

export interface FamilyValueItem {
  id: number;
  title: string;
  tagline: string;
  description: string;
  iconName: "Shield" | "Crown" | "HeartHandshake" | "Flame";
}

export const ANCESTRAL_FOUNDATION = [
  { name: "Nnewi", role: "Origin" },
  { name: "Otolo", role: "Eldest Son of Nnewi" },
  { name: "Nnoffor", role: "Lineage Forebear" },
  { name: "Nnelu", role: "Lineage Forebear" },
  { name: "Ezeagha", role: "Lineage Forebear" },
  { name: "Ezeamoka", role: "Father of Ezeikeoha" },
  { name: "Ezeikeoha Ndefo", role: "Central Family Patriarch (c. 1847)" },
] as const;

export interface WifeLineageBranch {
  id: string;
  order: number;
  wifeOrderLabel: string;
  wifeName: string;
  isNameUnknown: boolean;
  branchLabel: string;
  themeBg: string;
  themeBorder: string;
  themeAccent: string;
  themeBadgeBg: string;
  descendantsNote: string;
}

export const WIVES_LINEAGE: WifeLineageBranch[] = [
  {
    id: "wife-1",
    order: 1,
    wifeOrderLabel: "First Wife",
    wifeName: "Name Unknown",
    isNameUnknown: true,
    branchLabel: "First Wife Lineage",
    themeBg: "bg-[#17352C]",
    themeBorder: "border-[#C6A15B]",
    themeAccent: "text-[#C6A15B]",
    themeBadgeBg: "bg-[#C6A15B]/20 text-[#F3D89A] border-[#C6A15B]/50",
    descendantsNote:
      "Children, spouses, grandchildren, and male/female lineages will be populated from the 'NDEFO FAMILY TREE brochure' PDF.",
  },
  {
    id: "wife-2",
    order: 2,
    wifeOrderLabel: "Second Wife",
    wifeName: "Afuzue",
    isNameUnknown: false,
    branchLabel: "Afuzue Lineage",
    themeBg: "bg-[#5C230D]",
    themeBorder: "border-[#E88C35]",
    themeAccent: "text-[#E88C35]",
    themeBadgeBg: "bg-[#E88C35]/20 text-[#FAD0A1] border-[#E88C35]/50",
    descendantsNote:
      "Children, spouses, grandchildren, and male/female lineages will be populated from the 'NDEFO FAMILY TREE brochure' PDF.",
  },
  {
    id: "wife-3",
    order: 3,
    wifeOrderLabel: "Third Wife",
    wifeName: "Anenechi",
    isNameUnknown: false,
    branchLabel: "Anenechi Lineage",
    themeBg: "bg-[#1E3A5F]",
    themeBorder: "border-[#D8B66B]",
    themeAccent: "text-[#D8B66B]",
    themeBadgeBg: "bg-[#D8B66B]/20 text-[#F6E4B6] border-[#D8B66B]/50",
    descendantsNote:
      "Children, spouses, grandchildren, and male/female lineages will be populated from the 'NDEFO FAMILY TREE brochure' PDF.",
  },
  {
    id: "wife-4",
    order: 4,
    wifeOrderLabel: "Fourth Wife",
    wifeName: "Elizabeth",
    isNameUnknown: false,
    branchLabel: "Elizabeth Lineage",
    themeBg: "bg-[#3B1F2B]",
    themeBorder: "border-[#D4A373]",
    themeAccent: "text-[#E6C29F]",
    themeBadgeBg: "bg-[#D4A373]/20 text-[#F5DFC6] border-[#D4A373]/50",
    descendantsNote:
      "Children, spouses, grandchildren, and male/female lineages will be populated from the 'NDEFO FAMILY TREE brochure' PDF.",
  },
];

export const FAMILY_TREE_ROOT: FamilyTreeRoot = {
  name: "Ezeikeoha Ndefo",
  fatherName: "Ezeikeoha Ndefo (Born c. 1847)",
  fatherTitle: "Son of Ezeamoka • Otolo Nnewi Lineage",
  motherName: "Four Wives from Different Kindreds in Nnewi",
  motherTitle: "Mothers of the Four Branches • 13 Children (7 Sons, 6 Daughters)",
  title: "Founding Patriarch & Nnewi Lineage Origin",
  origin: "Otolo, Nnewi, Anambra State, Nigeria",
  era: "Born c. 1847 – Lived to a Good Old Age",
  creed: "Mberede nyiri dike, mana mberede ka e ji ama dike",
  description:
    "Born around 1847 as the only son of his mother, Ezeikeoha Ndefo was one of the sons of Ezeamoka (born to Ezeagha, son of Nnoffor, son of Otolo, eldest son of Nnewi). A mighty warrior-leader, hardworking farmer, and fearless hunter, he married four wives from different kindreds in Nnewi and was blessed with 13 children (7 sons, 6 daughters) and 69 grandchildren.",
};

export interface BiographySection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export const EZEIKEOHA_BIOGRAPHY = {
  title: "The Biography of Ezeikeoha Ndefo",
  lineageChain: ["Nnewi", "Otolo", "Nnoffor", "Ezeagha", "Ezeamoka", "Ezeikeoha Ndefo"],
  born: "Around 1847",
  stats: {
    wives: 4,
    children: 13,
    sons: 7,
    daughters: 6,
    grandchildren: 69,
  },
  proverb: {
    igbo: "Mberede nyiri dike, mana mberede ka e ji ama dike.",
    english:
      "A sudden attack may overwhelm a strong man, but how he responds to the emergency is the true test of his strength and capability.",
  },
  sections: [
    {
      id: "ancestry",
      heading: "Ancestry & Early Years (c. 1847)",
      paragraphs: [
        "Ezeikeoha Ndefo was one of the sons of Ezeamoka, who was born to Ezeagha, the son of Nnoffor, the son of Otolo, the eldest son of Nnewi.",
        "Ezeikeoha Ndefo was born around 1847. He was the only son of his mother and, from an early age, distinguished himself as a great warrior and a formidable leader among his people. He was bold, brave, courageous, fearless, and renowned for his exceptional strength and valour.",
      ],
    },
    {
      id: "warrior-leader",
      heading: "Mighty Warrior-Leader & Magnanimity",
      paragraphs: [
        "His legendary bravery and exploits in warfare earned him the distinguished name Ezeikeoha, mighty warrior leader of the community. He led his people in several military campaigns, conquering territories and acquiring considerable spoils of war.",
        "As a consequence of his exploits and accomplishments, he inherited extensive tracts of land and had several people in his household who served him, among whom were Efoagui and Adabuche. Owing to Ezeikeoha's exceptional magnanimity and benevolence, these men remained deeply loyal to him throughout their lives.",
      ],
    },
    {
      id: "farmer-hunter",
      heading: "Devotion to the Land & Fearless Hunter",
      paragraphs: [
        "Beyond his great exploits and resounding successes as a warrior-leader who led his people through numerous military campaigns, Ezeikeoha was also a hardworking farmer who had a deep love for the land. He was actively involved in the seasonal cultivation of his many farmlands, producing enough food to sustain his large and growing family.",
        "According to the accounts handed down to us by our forebears, there was hardly ever a shortage of food or bush meat in Ezeikeoha’s household. His hunting gun was always within reach whenever the occasion called for it, for he was not only a great farmer but also an accomplished and fearless hunter.",
      ],
    },
    {
      id: "leopard-account",
      heading: "The Leopard Account & The True Test of Strength",
      paragraphs: [
        "Stories passed down through generations recount the extraordinary physical strength and courage of Ezeikeoha. One particularly remarkable account holds that, at a certain point in his life, he confronted a leopard with his bare hands. The animal had leapt over the fence into their compound and attempted to carry away one of his goats.",
        "Faced with this sudden and dangerous intrusion, Ezeikeoha did not hesitate but rose to the occasion. Rather than reach for his gun and risk giving the leopard the opportunity to escape with its prey, he went after it immediately. According to the family account, he confronted the beast and killed it with his bare hands. Whether viewed as a feat of extraordinary physical strength or as an enduring family tradition celebrating his legendary courage, the story stands as a powerful testament to the fearlessness, bravery and formidable character for which Ezeikeoha was remembered.",
      ],
    },
    {
      id: "ezeugbana",
      heading: "The Brotherly Bond with Ezeugbana",
      paragraphs: [
        "Ezeikeoha also had a very close friend named Ezeugbana, who was said to have been remarkably handsome and exceptionally fair in complexion. In the cool of the evening, Ezeikeoha would often seek out his friend, and the two would spend time together in warm companionship. The bond of friendship between Ezeikeoha and Ezeugbana was so deep and affectionate that people often mistook them for full brothers.",
        "Their closeness was remarkable, and they shared a brotherly bond that transcended the circumstances of their birth. Although they were born to different mothers, they were sons of the same father, Ezeamoka, and their friendship blossomed into a relationship that was as warm, loyal, and enduring as that of biological brothers. Interestingly, that bond of friendship appears to have endured through the generations, and the descendants of both families continue to maintain the cordial relationship established by their illustrious forebears.",
      ],
    },
    {
      id: "descendants",
      heading: "Four Marriages in Nnewi & An Enduring Lineage",
      paragraphs: [
        "Ezeikeoha married four wives from different kindreds in Nnewi. His marriages were blessed with thirteen children—seven sons and six daughters. Their descendants and the various branches of the family are documented in the family tree. He was also blessed with sixty-nine grandchildren and numerous great-grandchildren, thereby establishing a large and enduring lineage.",
        "It is pertinent to note that the resilience, resourcefulness, and enterprising spirit evident among the descendants of Ezeikeoha Ndefo are regarded as a continuation of the God-given talents, virtues, and blessings that characterised his own life. His courage, leadership, generosity, and strength left an enduring legacy that has continued to inspire generations of his descendants.",
        "Ezeikeoha Ndefo was greatly honoured and revered by his people for his leadership and prowess in strategic warfare. He lived a long and impactful life and died at a good old age, leaving behind a remarkable legacy of courage, leadership, and services whose memory continues to live on through his descendants.",
      ],
    },
  ] as BiographySection[],
  acknowledgement:
    "The biographical information contained herein was obtained from the oral accounts and recollections of Ezeikeoha’s descendants and subsequently compiled and documented by Rev. Assoc. Prof. Joseph Ndefo.",
  signatories: [
    {
      name: "Mr Azuka Ndefo",
      role: "The Chairman, Ezeikeoha Ndefo Family",
    },
    {
      name: "Chief Ifeanyi Ndefo",
      role: "Obi-na-Obi, Ezeikeoha Ndefo Family",
    },
  ],
};

// ---------------------------------------------------------------------------
// BRAND DEMONSTRATION DATA (Prepared for PostgreSQL live integration)
// ---------------------------------------------------------------------------

export const FAMILY_BRANCHES: FamilyBranchItem[] = [
  {
    id: "branch-a",
    slug: "family-branch-a",
    name: "Family Branch A",
    lineageOrder: 1,
    generation: "First Branch Lineage",
    father: {
      name: "Branch A Father (Patriarch)",
      title: "Father of Branch A Lineage",
    },
    mother: {
      name: "Branch A Mother (Matriarch)",
      title: "Mother of Branch A Lineage",
    },
    focus: "Elder Leadership & Custodianship",
    description: "Preserving traditional governance, ancestral heritage, and foundational lineage records across our primary kinship lineages.",
    details: "Branch A serves as the principal custodian of ancestral customs, genealogy documentation, and family consensus-building, maintaining deep-rooted ties to the ancestral homeland.",
    imageUrl: "/images/branch-a.svg",
    subWings: [
      "Council of Lineage Elders",
      "Homeland Heritage Grounds",
      "Sacred Customs Archive",
    ],
  },
  {
    id: "branch-b",
    slug: "family-branch-b",
    name: "Family Branch B",
    lineageOrder: 2,
    generation: "Second Branch Lineage",
    father: {
      name: "Branch B Father (Patriarch)",
      title: "Father of Branch B Lineage",
    },
    mother: {
      name: "Branch B Mother (Matriarch)",
      title: "Mother of Branch B Lineage",
    },
    focus: "Community Welfare & Kinship Care",
    description: "Championing mutual assistance, family health outreach, educational support, and solidarity in times of celebration and bereavement.",
    details: "Branch B coordinates family welfare drives, member celebrations, support networks, and community development efforts that ensure no kin is left behind.",
    imageUrl: "/images/branch-b.svg",
    subWings: [
      "Family Welfare Directorate",
      "Umuada & Kinship Assembly",
      "Community Care Outreach",
    ],
  },
  {
    id: "branch-c",
    slug: "family-branch-c",
    name: "Family Branch C",
    lineageOrder: 3,
    generation: "Third Branch Lineage",
    father: {
      name: "Branch C Father (Patriarch)",
      title: "Father of Branch C Lineage",
    },
    mother: {
      name: "Branch C Mother (Matriarch)",
      title: "Mother of Branch C Lineage",
    },
    focus: "Global Chapters & Diaspora Network",
    description: "Connecting family members across continents while fostering continuous homeland engagement and developmental initiatives.",
    details: "Branch C unites family members residing in the diaspora, facilitating cultural exchange, cross-border fellowship, and strategic investment into family ventures.",
    imageUrl: "/images/branch-c.svg",
    subWings: [
      "Diaspora Regional Chapters",
      "Homeland Investment Guild",
      "Global Virtual Fellowship",
    ],
  },
  {
    id: "branch-d",
    slug: "family-branch-d",
    name: "Family Branch D",
    lineageOrder: 4,
    generation: "Fourth Branch Lineage",
    father: {
      name: "Branch D Father (Patriarch)",
      title: "Father of Branch D Lineage",
    },
    mother: {
      name: "Branch D Mother (Matriarch)",
      title: "Mother of Branch D Lineage",
    },
    focus: "NextGen Innovation & Youth Assembly",
    description: "Empowering upcoming generations with career mentorship, academic excellence, leadership development, and technological skills.",
    details: "Branch D focuses on the empowerment of youths and young professionals, curating mentorship programs, tech training, and innovation grants to sustain future legacy.",
    imageUrl: "/images/branch-d.svg",
    subWings: [
      "NextGen Tech & Careers Hub",
      "Academic Scholarship Scholars",
      "Youth Leadership Assembly",
    ],
  },
];

export const FAMILY_VALUES: FamilyValueItem[] = [
  {
    id: 1,
    title: "Unity",
    tagline: "Standing together as one family.",
    description: "We are bound by shared ancestry and an unbroken collective spirit. In harmony, our resolve is unbreakable and our family thrives.",
    iconName: "Shield",
  },
  {
    id: 2,
    title: "Heritage",
    tagline: "Honouring our roots and traditions.",
    description: "Respecting the timeless values, cultural integrity, and noble customs handed down from our ancestors through generations.",
    iconName: "Crown",
  },
  {
    id: 3,
    title: "Mutual Support",
    tagline: "Supporting one another.",
    description: "Uplifting every family member through shared burdens, genuine fellowship, educational empowerment, and compassionate brotherhood.",
    iconName: "HeartHandshake",
  },
  {
    id: 4,
    title: "Legacy",
    tagline: "Building a future for generations to come.",
    description: "Investing today in visionary projects, ethical character, and sustainable resources so our children inherit a proud and resilient heritage.",
    iconName: "Flame",
  },
];

export const FAMILY_EVENTS: FamilyEventItem[] = [
  {
    id: "evt-01",
    title: "Christmas Feast Preparation (Killing of Cow/Cows)",
    date: "December 24, 2026",
    rawDate: "2026-12-24",
    location: "Ezeikeoha Ndefo Family Compound, Otolo Nnewi",
    category: "Christmas Feast",
    description:
      "Traditional slaughtering and preparation of cow or cows in readiness for the Christmas family feast and holiday fellowship.",
    isTentative: true,
    isPublic: true,
  },
  {
    id: "evt-02",
    title: "General Meeting of Ezeamoka Royal Family",
    date: "December 29, 2026",
    rawDate: "2026-12-29",
    location: "Ezeamoka Royal Family Assembly Grounds, Nnewi",
    category: "Royal Family Assembly",
    description:
      "Annual general meeting of the wider Ezeamoka Royal Family bringing together kindred branches for deliberations, unity, and communal progress.",
    isTentative: true,
    isPublic: true,
  },
  {
    id: "evt-03",
    title: "Ezeamoka Royal Family Get-Together / Party",
    date: "December 31, 2026",
    rawDate: "2026-12-31",
    location: "Hosted by Ezeikeoha Ndefo Family, Otolo Nnewi",
    category: "Annual Gathering",
    description:
      "End-of-year get-together and celebratory party of the Ezeamoka Royal Family, proudly hosted by the Ezeikeoha Ndefo Family.",
    isTentative: true,
    isPublic: true,
  },
  {
    id: "evt-04",
    title: "Ndefo Day Celebration",
    date: "January 1, 2027",
    rawDate: "2027-01-01",
    location: "Obi Ezeikeoha Ndefo & Community Outreach Centres",
    category: "Ndefo Day",
    description:
      "Annual New Year celebration of the Ndefo lineage combining thanksgiving, charity outreach, family governance, and joyful fellowship.",
    activities: [
      "Killing of cow/cows (if made available)",
      "Visiting of the less privileged / old people's homes",
      "Family meeting, prayers, and merriments",
    ],
    isTentative: true,
    isPublic: true,
  },
  {
    id: "evt-05",
    title: "Medical Outreach for Ndefo Family & Neighbours",
    date: "January 2, 2027 • 12:00 Noon",
    rawDate: "2027-01-02",
    location: "Obi Ezeikeoha Ndefo, Otolo Nnewi",
    category: "Medical Outreach",
    description:
      "Community health and medical outreach program open to Ezeikeoha Ndefo family members and neighbours, commencing at 12:00 Noon.",
    isTentative: true,
    isPublic: true,
  },
];

export const FAMILY_ANNOUNCEMENTS: FamilyAnnouncementItem[] = [
  {
    id: "ann-01",
    title: "2026 Educational Excellence Grant Scheme Open for Applications",
    date: "November 10, 2026",
    category: "Education & Welfare",
    excerpt: "The Central Secretariat announces the commencement of submissions for undergraduate and vocational training subsidies for eligible family youths.",
    content: "The Central Education Committee has formally launched the 2026 Educational Grant cycle. Family members currently pursuing tertiary education or technical vocational certifications are encouraged to verify qualifications and submit their applications prior to the December deadline.",
  },
  {
    id: "ann-02",
    title: "Ezeikeoha Ancestral Archive & Oral History Project Phase I Initiated",
    date: "October 18, 2026",
    category: "Heritage",
    excerpt: "Our documentation team has commenced video and audio interviews with senior family patriarchs and matriarchs to safeguard our genealogical lineage.",
    content: "To safeguard our ancestral memory for centuries to come, the Heritage Committee has mobilized digital field recorders and archival historians. Family members possessing historical documents, photographs, or oral recordings are invited to contribute to this historic project.",
  },
  {
    id: "ann-03",
    title: "Communiqué on the 2026 Third Quarter Executive Council Review",
    date: "September 05, 2026",
    category: "General",
    excerpt: "Summary of public resolutions approved during the joint council session regarding development projects and upcoming national end-of-year gatherings.",
    content: "The Executive Council convened to ratify development roadmaps for the community infrastructure fund and approve dates for the forthcoming annual congress. We extend gratitude to all branch delegates for their steadfast dedication.",
  },
];

export interface PastEventItem {
  id: string;
  title: string;
  year: string;
  date: string;
  category: string;
  location: string;
  summary: string;
  highlights: string[];
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Gatherings" | "Cultural Heritage" | "Youth & Mentorship" | "Elders & Chieftaincy";
  date: string;
  description: string;
  imageUrl: string;
}

export const PAST_EVENTS: PastEventItem[] = [
  {
    id: "past-01",
    title: "2025 Ezeikeoha Grand Annual General Assembly",
    year: "2025",
    date: "December 28 – 30, 2025",
    category: "Annual General Assembly",
    location: "Ezeikeoha Civic Auditorium & Ancestral Homeland",
    summary:
      "A historic 3-day convocation bringing together delegates and families from all four constituent branches to celebrate milestones, ratify constitutional updates, and inaugurate new welfare funds.",
    highlights: [
      "Over 650 family attendees from homelands and global chapters",
      "Ratification of the 2026-2030 Homeland Development Blueprint",
      "Inauguration of the Ezeikeoha Central Youth Empowerment Fund",
    ],
    imageUrl: "/images/past-events/assembly-2025.svg",
  },
  {
    id: "past-02",
    title: "Ezeikeoha Cultural Heritage & Homecoming Festival",
    year: "2024",
    date: "January 03 – 05, 2024",
    category: "Heritage Festival",
    location: "Ancestral Homeland Grand Arena",
    summary:
      "A vibrant celebration of ancestral music, traditional masquerades, culinary folklore, and ceremonial honors conferred upon venerable elders who championed family peace.",
    highlights: [
      "Display of traditional royal regalia and historical genealogies",
      "Conferment of merit citations on 12 outstanding branch elders",
      "Folkloric performances and youth traditional music competition",
    ],
    imageUrl: "/images/past-events/cultural-2024.svg",
  },
  {
    id: "past-03",
    title: "Inaugural NextGen Leadership & Enterprise Summit",
    year: "2024",
    date: "August 17 – 18, 2024",
    category: "Youth Development",
    location: "National Conference Centre & Global Virtual Stream",
    summary:
      "A transformative summit empowering young professionals, entrepreneurs, and students with mentorship from accomplished senior family leaders in technology, law, and commerce.",
    highlights: [
      "Keynote addresses from 5 diaspora industry executives",
      "Awarding of 24 undergraduate and vocational grants",
      "Establishment of the Ezeikeoha Global Mentorship Directory",
    ],
    imageUrl: "/images/past-events/youth-2024.svg",
  },
  {
    id: "past-04",
    title: "Central Civic Secretariat & Archive Groundbreaking",
    year: "2023",
    date: "December 27, 2023",
    category: "Homeland Civic Development",
    location: "Ezeikeoha Ancestral Civic Grounds",
    summary:
      "Foundation laying ceremony for the state-of-the-art Family Secretariat, community library, and digital genealogical archive centre.",
    highlights: [
      "Unveiling of the Architectural Masterplan by Branch Delegates",
      "Memorial dedication honoring our founding patriarchs",
      "Commencement of Phase I physical construction",
    ],
    imageUrl: "/images/past-events/civic-2023.svg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Council of Elders & Chieftaincy Assembly",
    category: "Elders & Chieftaincy",
    date: "December 2025",
    description: "Venerable patriarchs and custodians of ancestral custom in full ceremonial attire during the annual consensus session.",
    imageUrl: "/images/gallery/gallery-01.svg",
  },
  {
    id: "gal-02",
    title: "All-Branches Homecoming Communion Banquet",
    category: "Gatherings",
    date: "December 2025",
    description: "Family members of all generations breaking bread together in joy, fellowship, and celebration of another year of unity.",
    imageUrl: "/images/gallery/gallery-02.svg",
  },
  {
    id: "gal-03",
    title: "Ezeikeoha Cultural Dance & Traditional Folk Troupe",
    category: "Cultural Heritage",
    date: "January 2024",
    description: "Authentic musical performance and folklore storytelling honoring ancestral rhythm and indigenous cultural heritage.",
    imageUrl: "/images/gallery/gallery-03.svg",
  },
  {
    id: "gal-04",
    title: "NextGen Tech & Career Mentorship Workshop",
    category: "Youth & Mentorship",
    date: "August 2024",
    description: "Young family innovators engaged in career workshops, digital skills development, and entrepreneurship roundtables.",
    imageUrl: "/images/gallery/gallery-04.svg",
  },
  {
    id: "gal-05",
    title: "Oral History & Archival Recording Session",
    category: "Cultural Heritage",
    date: "October 2024",
    description: "Historians capturing firsthand oral testimonies and ancestral migrations from senior matriarchs for future generations.",
    imageUrl: "/images/gallery/gallery-05.svg",
  },
  {
    id: "gal-06",
    title: "Civic Homeland Development Groundbreaking",
    category: "Gatherings",
    date: "December 2023",
    description: "Joint ceremonial ribbon cutting uniting delegates from Branch A, B, C, and D for community infrastructure.",
    imageUrl: "/images/gallery/gallery-06.svg",
  },
];

export interface ExcoMemberItem {
  id: string;
  office: string;
  name: string;
  isVerified: boolean;
  responsibilities: string;
}

export const EXCOS_DIRECTORY: ExcoMemberItem[] = [
  {
    id: "exco-chairman",
    office: "Chairman",
    name: "Mr Azuka Ndefo",
    isVerified: true,
    responsibilities:
      "Presides over Executive Council sessions, represents the Ezeikeoha Ndefo Family in external and royal assemblies, and leads strategic family governance.",
  },
  {
    id: "exco-obi",
    office: "Obi-na-Obi",
    name: "Chief Ifeanyi Ndefo",
    isVerified: true,
    responsibilities:
      "Custodian of ancestral homestead traditions, traditional rites, and elder consensus across the Ezeikeoha Ndefo lineage in Otolo, Nnewi.",
  },
  {
    id: "exco-secretary",
    office: "General Secretary",
    name: "Office Placeholder (Pending Secretariat Verification)",
    isVerified: false,
    responsibilities:
      "Maintains official assembly minutes, member registries, incoming inquiries, and formal family communiqués.",
  },
  {
    id: "exco-treasurer",
    office: "Treasurer",
    name: "Office Placeholder (Pending Secretariat Verification)",
    isVerified: false,
    responsibilities:
      "Oversees custodianship of family development funds, educational grants, and welfare disbursements under Executive Council audit.",
  },
  {
    id: "exco-fin-sec",
    office: "Financial Secretary",
    name: "Office Placeholder (Pending Secretariat Verification)",
    isVerified: false,
    responsibilities:
      "Tracks branch dues, contribution drives, and annual assessment records across all constituent family branches.",
  },
  {
    id: "exco-welfare",
    office: "Welfare & Public Relations Officer",
    name: "Office Placeholder (Pending Secretariat Verification)",
    isVerified: false,
    responsibilities:
      "Coordinates family welfare outreach, medical outreach logistics, celebrations, and bereavement support.",
  },
];

export const CONTACT_INFO = {
  organization: "Ezeikeoha Ndefo Family Central Secretariat",
  location: "Ancestral Homeland, Ezeikeoha Civic Secretariat, Anambra State, Nigeria",
  liaisonOffice: "Liaison Secretariat, Federal Capital Territory, Abuja, Nigeria",
  primaryEmail: "secretariat@ezeikeohandefo.org",
  inquiryEmail: "contact@ezeikeohandefo.org",
  phone: "+234 (0) 800-EZEIKEOHA (+234 800 393 4536)",
  altPhone: "+234 (0) 803 123 4567",
  hours: "Monday - Friday: 9:00 AM – 5:00 PM (WAT)",
};

export interface FamilyTreeMember {
  id: string;
  name: string;
  parentId: string | null;
  branchId?: string;
  role: string;
}

export const FAMILY_MEMBERS: FamilyTreeMember[] = [
  { id: "root", name: "Ezeikeoha Ndefo", parentId: null, role: "Founding Patriarch" },
  { id: "branch-a-head", name: "Chief C. O. Ndefo", parentId: "root", branchId: "branch-a", role: "Branch A Head" },
  { id: "branch-b-head", name: "Mrs. N. E. Ezeikeoha", parentId: "root", branchId: "branch-b", role: "Branch B Head" },
  { id: "branch-c-head", name: "Dr. K. C. Ndefo", parentId: "root", branchId: "branch-c", role: "Branch C Head" },
  { id: "branch-d-head", name: "Engr. T. A. Ndefo", parentId: "root", branchId: "branch-d", role: "Branch D Head" },
  { id: "a-ifeoma", name: "Ifeoma Grace Okafor-Ndefo", parentId: "branch-a-head", branchId: "branch-a", role: "Family Member" },
  { id: "a-nnamdi", name: "Nnamdi Patrick Ezeikeoha", parentId: "branch-a-head", branchId: "branch-a", role: "Family Member" },
  { id: "b-adaeze", name: "Adaeze Ngozi Ezeikeoha", parentId: "branch-b-head", branchId: "branch-b", role: "Family Member" },
  { id: "c-chukwudi", name: "Chukwudi Emmanuel Ndefo", parentId: "branch-c-head", branchId: "branch-c", role: "Family Member" },
  { id: "c-kelechi", name: "Kelechi Samuel Ndefo", parentId: "branch-c-head", branchId: "branch-c", role: "Family Member" },
  { id: "d-obinna", name: "Obinna Victor Ndefo", parentId: "branch-d-head", branchId: "branch-d", role: "Family Member" },
];
