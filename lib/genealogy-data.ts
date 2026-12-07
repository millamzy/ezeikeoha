export interface GenealogyFamilyNode {
  id: string;
  parents: string;
  marriageNote?: string;
  children: string[];
  subFamilies?: GenealogyFamilyNode[];
  sourcePage: string;
  flagNote?: string;
}

export interface WifeLineageComplete {
  id: string;
  order: number;
  wifeTitle: string;
  wifeName: string;
  isNameUnknown: boolean;
  theme: {
    cardBg: string;
    cardBorder: string;
    headerBg: string;
    badge: string;
    accentText: string;
    connectorColor: string;
    hexHeader: string;
    hexBg: string;
    hexBorder: string;
    hexAccent: string;
  };
  overviewChildren: string[];
  maleLineages: GenealogyFamilyNode[];
  womenLineages: GenealogyFamilyNode[];
}

export interface BirthRegistryEntry {
  no: number;
  name: string;
  dob: string;
}

export const BROCHURE_ANCESTRAL_CHAIN = [
  { name: "Nnewi", note: "Ancestral Origin" },
  { name: "Otolo", note: "Eldest Son of Nnewi" },
  { name: "Nnoffor", note: "Forebear" },
  { name: "Nnelu", note: "Forebear" },
  { name: "Ezeagha", note: "Forebear" },
  { name: "Ezeamoka", note: "Father of Ezeikeoha" },
  { name: "Ezeikeoha Ndefo", note: "Central Family Patriarch" },
] as const;

export const COMPLETE_WIVES_GENEALOGY: WifeLineageComplete[] = [
  {
    id: "wife-1",
    order: 1,
    wifeTitle: "1st Wife",
    wifeName: "Name Unknown",
    isNameUnknown: true,
    theme: {
      cardBg: "bg-amber-100/90",
      cardBorder: "border-amber-600",
      headerBg: "bg-amber-900",
      badge: "bg-amber-200 text-amber-950 border-amber-600",
      accentText: "text-amber-950",
      connectorColor: "bg-amber-600",
      hexHeader: "#78350F",
      hexBg: "#FEF3C7",
      hexBorder: "#D97706",
      hexAccent: "#78350F",
    },
    overviewChildren: [
      "1st Daughter: Ekeubu",
      "2nd Daughter: Married to Arondizuogu",
    ],
    maleLineages: [
      {
        id: "w1-overview",
        parents: "1st Wife (Name Unknown)",
        children: ["1st Daughter: Ekeubu", "2nd Daughter: Married to Arondizuogu"],
        sourcePage: "Page 04",
        flagNote: "1st Wife name unknown in source brochure",
        subFamilies: [
          {
            id: "w1-ekeubu-base",
            parents: "1st Daughter: Ekeubu",
            children: ["Ndomadu", "John Uba", "Maria Ojukwu (Nee Uba)"],
            sourcePage: "Page 04",
          },
        ],
      },
    ],
    womenLineages: [
      {
        id: "w1-women-ekeubu",
        parents: "1st Daughter: Ekeubu",
        children: ["Ndomadu", "John Uba", "Maria Ojukwu"],
        sourcePage: "Page 21",
        subFamilies: [
          {
            id: "w1-ndomadu-uba",
            parents: "NDOMADU UBA FAMILY",
            children: [
              "Augustine",
              "Christiana",
              "Rita",
              "Nkeiru",
              "CY",
              "Nchedo",
              "Ogonna",
              "Uchenna",
            ],
            sourcePage: "Page 21",
          },
          {
            id: "w1-john-uba",
            parents: "JOHN UBA FAMILY",
            children: ["Sunday", "Leonard", "Osita", "Ezinwanne", "Rita", "Ifeoma"],
            sourcePage: "Page 21",
          },
          {
            id: "w1-maria-ojukwu",
            parents: "MARIA OJUKWU FAMILY",
            children: ["John Paul", "Louis", "Ifeyinwa", "UK", "Ifeanyi"],
            sourcePage: "Page 21",
          },
        ],
      },
    ],
  },
  {
    id: "wife-2",
    order: 2,
    wifeTitle: "2nd Wife",
    wifeName: "Afuzue",
    isNameUnknown: false,
    theme: {
      cardBg: "bg-amber-100/90",
      cardBorder: "border-amber-600",
      headerBg: "bg-amber-900",
      badge: "bg-amber-200 text-amber-950 border-amber-600",
      accentText: "text-amber-950",
      connectorColor: "bg-amber-600",
      hexHeader: "#78350F",
      hexBg: "#FEF3C7",
      hexBorder: "#D97706",
      hexAccent: "#78350F",
    },
    overviewChildren: ["Alexander", "Ishmael", "David", "Nwamalubia"],
    maleLineages: [
      {
        id: "w2-alexander",
        parents: "ALEXANDER / CELINA",
        children: ["Peter", "Martha", "Juliana", "Pius"],
        sourcePage: "Page 06",
        subFamilies: [
          {
            id: "w2-peter-elizabeth",
            parents: "PETER / ELIZABETH FAMILY",
            children: ["Ifeanyi"],
            sourcePage: "Page 06",
            subFamilies: [
              {
                id: "w2-ifeanyi-nneka",
                parents: "IFEANYI / NNEKA FAMILY",
                children: [
                  "Ngozika",
                  "Somtochukwu",
                  "Chiamaka",
                  "Ijeoma",
                  "Akachukwu",
                  "David",
                ],
                sourcePage: "Page 06",
              },
            ],
          },
          {
            id: "w2-pius-chika",
            parents: "PIUS / CHIKA FAMILY",
            children: ["Nnamdi", "Emeka", "Dozie", "Ikenna"],
            sourcePage: "Page 06",
            subFamilies: [
              {
                id: "w2-emeka-prudence",
                parents: "EMEKA / PRUDENCE FAMILY",
                children: ["Chukwubuikem", "Chukwudozie"],
                sourcePage: "Page 06",
              },
              {
                id: "w2-ikenna-jacinta",
                parents: "IKENNA / JACINTA FAMILY",
                children: ["Hallel"],
                sourcePage: "Page 06",
              },
            ],
          },
        ],
      },
      {
        id: "w2-ishmael",
        parents: "Ishmael",
        children: [],
        sourcePage: "Page 04",
        flagNote: "Listed under 2nd Wife Afuzue (no further descendants charted in brochure)",
      },
      {
        id: "w2-david",
        parents: "DAVID / SALOME",
        children: ["1st wife (Name Unknown): Mariana", "2nd wife SALOME: Raphael, Emmanuel, Walter, Christian, Ndubuisi, Mabel"],
        sourcePage: "Page 07",
        subFamilies: [
          {
            id: "w2-david-1st-wife",
            parents: "1st wife (Name Unknown)",
            children: ["Mariana"],
            sourcePage: "Page 07",
            flagNote: "David's 1st wife name unknown in source",
          },
          {
            id: "w2-raphael-ifeoma",
            parents: "RAPHAEL / IFEOMA FAMILY",
            children: ["Izuchukwu", "Chisom", "Nnadozie", "Uchenna (Uche)", "Ifeoma", "Ifeanyi"],
            sourcePage: "Pages 07–08",
            subFamilies: [
              {
                id: "w2-izuchukwu-onyinye",
                parents: "IZUCHUKWU / ONYINYE FAMILY",
                children: ["Kenechukwu", "Onahchukwu"],
                sourcePage: "Page 08",
              },
              {
                id: "w2-dozie-greer",
                parents: "DOZIE / GREER FAMILY",
                children: ["Amara", "Chinelo", "Arinze"],
                sourcePage: "Page 08",
                flagNote: "Note: 'Dozie' corresponds to Nnadozie",
              },
            ],
          },
          {
            id: "w2-walter-ifeyinwa",
            parents: "WALTER / IFEYINWA FAMILY",
            children: ["Nneka", "Nduka", "Emeka", "Nkiruka", "Chikamdinaka", "Nnenna"],
            sourcePage: "Pages 07–08",
            subFamilies: [
              {
                id: "w2-nduka-chinwe",
                parents: "NDUKA / CHINWE FAMILY",
                children: ["Trevor", "Onyinyechukwu", "Nzubechukwu"],
                sourcePage: "Page 08",
              },
              {
                id: "w2-emeka-uchechukwu",
                parents: "EMEKA / UCHECHUKWU FAMILY",
                children: ["Kenenna", "Tobenna", "Chukwuemeka"],
                sourcePage: "Page 08",
              },
            ],
          },
          {
            id: "w2-ndubuisi-chinwe",
            parents: "NDUBUISI / CHINWE FAMILY",
            children: ["Chukwuka", "Ikechukwu", "Chinelo"],
            sourcePage: "Pages 07–08, 25",
            subFamilies: [
              {
                id: "w2-chukwuka-mary",
                parents: "CHUKWUKA / MARY FAMILY",
                children: ["Chinwenwa", "Daniel", "Diana", "Destiny"],
                sourcePage: "Pages 08, 25",
              },
              {
                id: "w2-ikechukwu-chiamaka",
                parents: "IKECHUKWU / CHIAMAKA FAMILY",
                children: ["Michael", "Chimgozirim", "Daniel"],
                sourcePage: "Pages 08, 25",
              },
            ],
          },
        ],
      },
      {
        id: "w2-nwamalubia",
        parents: "Nwamalubia",
        children: ["Caroline", "Anene", "Egoabunwa", "Ifeyinwa"],
        sourcePage: "Page 09",
        subFamilies: [
          {
            id: "w2-anene",
            parents: "ANENE FAMILY",
            children: ["Ifeanyi", "Charity", "Ebere", "Daniel", "Chioma", "Okeoma", "Ifenna"],
            sourcePage: "Page 09",
          },
        ],
      },
    ],
    womenLineages: [
      {
        id: "w2-women-alex",
        parents: "ALEXANDER / CELINA (Daughters)",
        children: ["Martha", "Juliana"],
        sourcePage: "Page 22",
        subFamilies: [
          {
            id: "w2-martha",
            parents: "Martha",
            children: [
              "Clementina",
              "Nkoli",
              "Fimbar",
              "Njideka",
              "Chijioke",
              "Okechukwu",
              "Ugochukwu",
            ],
            sourcePage: "Page 22",
          },
          {
            id: "w2-juliana",
            parents: "Juliana",
            children: ["Osita", "Ugochukwu", "Azuka", "Ikenna", "Kenechukwu", "Amara"],
            sourcePage: "Page 22",
          },
        ],
      },
      {
        id: "w2-women-david",
        parents: "DAVID / SALOME (Female Lineages)",
        children: ["Mariana", "Chisom", "Ifeoma", "Nneka", "Nkiruka", "Chikodiri", "Nnenna"],
        sourcePage: "Pages 23–24",
        subFamilies: [
          {
            id: "w2-marians-kids",
            parents: "MARIAN' S KIDS (1st wife ???? child Mariana)",
            children: [
              "Uzoamaka",
              "Onyeagba",
              "Emma",
              "Chukwudima",
              "Kenechukwu",
              "Onyilo",
              "Chikodiri",
              "Osigwe",
              "Ugochukwu",
              "Chukwudima",
            ],
            sourcePage: "Page 23",
            flagNote: "1st wife name marked '????' in brochure; repeated name 'Chukwudima' preserved as printed",
          },
          {
            id: "w2-chisom-agbasi",
            parents: "CHISOM / AGBASI (Raphael/Ifeoma)",
            children: ["Uche", "Favour"],
            sourcePage: "Page 24",
          },
          {
            id: "w2-ifeoma-children",
            parents: "IFEOMA CHILDREN (Raphael/Ifeoma)",
            children: ["Chinenye", "Ifenna", "Tobenna"],
            sourcePage: "Page 24",
          },
          {
            id: "w2-nneka-izundu",
            parents: "NNEKA IZUNDU FAMILY (Walter/Ifeyinwa)",
            children: ["Dumebi", "Chiamaka", "Chidubem"],
            sourcePage: "Page 24",
          },
          {
            id: "w2-nkiruka-avidime",
            parents: "NKIRUKA IBRAHIM AVIDIME FAMILY (Walter/Ifeyinwa)",
            children: ["Onene", "Jeremy", "Tiffany"],
            sourcePage: "Page 24",
          },
          {
            id: "w2-chikodiri-nwevo",
            parents: "CHIKODIRI / DANDY IGWE NWEVO FAMILY (Walter/Ifeyinwa)",
            children: ["Chimdike", "Mmasinachi"],
            sourcePage: "Page 24",
          },
          {
            id: "w2-nnenna-iwuchukwu",
            parents: "NNENNA / SOBIB IWUCHUKWU FAMILY (Walter/Ifeyinwa)",
            children: ["Chiwetara", "Kansiyonna"],
            sourcePage: "Page 24",
          },
        ],
      },
      {
        id: "w2-women-nwamalubia",
        parents: "Nwamalubia (Daughters)",
        children: ["Caroline", "Egoabunwa", "Ifeyinwa"],
        sourcePage: "Page 26",
        subFamilies: [
          {
            id: "w2-caroline",
            parents: "CAROLINE",
            children: ["Azuka", "Vincent", "Harod", "Ifenna", "Keledu", "Jonas", "Dennis"],
            sourcePage: "Page 26",
          },
          {
            id: "w2-egoabunwa",
            parents: "EGOABUNWA",
            children: ["Nnedinna", "Felicia", "Uchenna"],
            sourcePage: "Page 26",
          },
          {
            id: "w2-ifeyinwa",
            parents: "IFEYINWA",
            children: ["Emeka", "Emmanuel", "Chidi", "Ifeoma", "Uchenna", "Chinenye", "Ikechukwu"],
            sourcePage: "Page 26",
          },
        ],
      },
    ],
  },
  {
    id: "wife-3",
    order: 3,
    wifeTitle: "3rd Wife",
    wifeName: "Anenechi",
    isNameUnknown: false,
    theme: {
      cardBg: "bg-amber-100/90",
      cardBorder: "border-amber-600",
      headerBg: "bg-amber-900",
      badge: "bg-amber-200 text-amber-950 border-amber-600",
      accentText: "text-amber-950",
      connectorColor: "bg-amber-600",
      hexHeader: "#78350F",
      hexBg: "#FEF3C7",
      hexBorder: "#D97706",
      hexAccent: "#78350F",
    },
    overviewChildren: ["PETER", "EKEMEZIE", "CHRISTIANA ANULUIFE NWOLISA"],
    maleLineages: [
      {
        id: "w3-peter",
        parents: "PETER / MAGGIE & SUZANNA",
        children: ["Obiageli", "Ikem", "Virginia", "Joseph", "Eunice"],
        sourcePage: "Pages 10–11",
        subFamilies: [
          {
            id: "w3-ikem-nchedo",
            parents: "IKEM / NCHEDO FAMILY",
            children: ["Ikechukwu", "Tochukwu", "Chiamaka", "Nene"],
            sourcePage: "Page 11",
            subFamilies: [
              {
                id: "w3-ikechukwu-nancy",
                parents: "IKECHUKWU / NANCY FAMILY",
                children: ["Chikaima", "Kachiside", "Chimamanda"],
                sourcePage: "Page 11",
              },
            ],
          },
          {
            id: "w3-joseph-peace",
            parents: "JOSEPH / PEACE FAMILY",
            children: ["Chukwunalu", "Agozilim", "Mmasom", "Ifedilim", "Esom"],
            sourcePage: "Page 11",
            subFamilies: [
              {
                id: "w3-chukwunalu-glory",
                parents: "Chukwunalu / Glory",
                children: [],
                sourcePage: "Page 11",
              },
              {
                id: "w3-agozilim-chidinma",
                parents: "AGOZILIM / CHIDINMA FAMILY",
                children: ["Eliana"],
                sourcePage: "Page 11",
              },
            ],
          },
        ],
      },
      {
        id: "w3-ekemezie",
        parents: "EKEMEZIE / AUGUSTINA",
        children: [
          "Christopher",
          "Catherine",
          "Rose",
          "Carol",
          "Godwin",
          "Uchenna",
          "Benedette",
          "Bartholomew",
          "Theresa",
          "Charles",
        ],
        sourcePage: "Pages 10, 12–13",
        subFamilies: [
          {
            id: "w3-godwin-chibuzor",
            parents: "GODWIN / CHIBUZOR FAMILY",
            children: [
              "Uzoamaka",
              "Obinna",
              "Nmachukwu",
              "Azubuike",
              "Ifeanyi",
              "Chinelo",
              "Ifenna",
            ],
            sourcePage: "Pages 12–13",
            subFamilies: [
              {
                id: "w3-azubuike-ezinne",
                parents: "AZUBUIKE / EZINNE FAMILY",
                children: ["Kainyekene", "Kodinna", "Kachimra"],
                sourcePage: "Page 13",
              },
              {
                id: "w3-obinna-chinelo",
                parents: "OBINNA / CHINELO FAMILY",
                children: ["Chiemerie", "Chinedum", "Chimerenma", "Chimgozirim"],
                sourcePage: "Page 13",
              },
              {
                id: "w3-ifenna-onyinye",
                parents: "IFENNA / ONYINYE FAMILY",
                children: ["Chimfunanya", "Chimnecherem", "Chukwudubem", "Onyedikachi"],
                sourcePage: "Page 13",
              },
              {
                id: "w3-kizito-ifeoma",
                parents: "KIZITO / IFEOMA",
                children: ["Kosisochukwu", "Munachimso", "Mmesoma", "Ifunanya"],
                sourcePage: "Page 13",
                flagNote: "Placed on Page 13 under Godwin/Chibuzor branch (Kizito relationship to be verified)",
              },
            ],
          },
          {
            id: "w3-bartho-chioma",
            parents: "BARTHO / CHIOMA FAMILY",
            children: [
              "Chinyere",
              "Kenechukwu",
              "Ifenna",
              "Udochukwu",
              "Mmesoma",
              "Chizeterem",
            ],
            sourcePage: "Page 12",
          },
        ],
      },
      {
        id: "w3-christiana",
        parents: "CHRISTIANA ANULUIFE NWOLISA",
        children: ["CHRISTOPHER", "EMMANUEL", "VICKY", "AUGUSTINA"],
        sourcePage: "Pages 10, 33",
      },
    ],
    womenLineages: [
      {
        id: "w3-women-peter",
        parents: "PETER / MAGGIE & SUZANNA (Female Lineages)",
        children: ["Obiageli", "Virginia", "Eunice", "Chiamaka (Ikem)", "Nene (Ikem)"],
        sourcePage: "Pages 27–29",
        subFamilies: [
          {
            id: "w3-obiageli-robert",
            parents: "OBIAGELI / ROBERT FAMILY",
            children: ["Onyeje", "Chinedu", "Nkechi", "Dozie", "Chijioke", "Ifeoma"],
            sourcePage: "Pages 27–28",
            subFamilies: [
              {
                id: "w3-nkechi-nzewi",
                parents: "NKECHI / NZEWI",
                children: ["Chimdiogo", "Nnaedozie", "Obinna", "Tobenna"],
                sourcePage: "Page 28",
              },
              {
                id: "w3-dozie-onyeje",
                parents: "DOZIE / ONYEJE",
                children: ["Kaima Kamso", "Mmunachim", "Chizetel", "Adaora"],
                sourcePage: "Page 28",
              },
              {
                id: "w3-chijioke",
                parents: "CHIJIOKE",
                children: ["Chibundu", "Adaora"],
                sourcePage: "Page 28",
              },
              {
                id: "w3-ifeoma-akabogu",
                parents: "IFEOMA AKABOGU",
                children: ["Ifeatu", "Binyelu", "Ranyelu"],
                sourcePage: "Page 28",
              },
            ],
          },
          {
            id: "w3-chiamaka-akputa",
            parents: "CHIAMAKA / UCHE AKPUTA (Ikem/Nchedo)",
            children: ["Ifechukwu", "Somkene", "Onyinye"],
            sourcePage: "Page 29",
          },
          {
            id: "w3-nene-onyenufuro",
            parents: "NENE / CHIDI ONYENUFURO FAMILY (Ikem/Nchedo)",
            children: ["Chukwuma", "Chizitere", "Chiazokam"],
            sourcePage: "Page 29",
          },
          {
            id: "w3-virginia-sam-nnadi",
            parents: "VIRGINIA / SAM NNADI FAMILY",
            children: ["Obinna", "Chinwe", "Chinenye", "Ukaamaka", "Nomso", "Ujuaku"],
            sourcePage: "Pages 27, 29",
            subFamilies: [
              {
                id: "w3-chinwe-akabogu",
                parents: "CHINWE / AKABOGU",
                children: ["Nnamdi Akabogu", "Chukwukelo Akabogu"],
                sourcePage: "Page 29",
              },
            ],
          },
          {
            id: "w3-eunice-ulasi",
            parents: "EUNICE ULASI FAMILY",
            children: ["Ezinwanne", "Ginika", "Kosy", "Obinna", "Ebube"],
            sourcePage: "Page 27",
          },
        ],
      },
      {
        id: "w3-women-ekemezie",
        parents: "EKEMEZIE / AUGUSTINA (Female Lineages)",
        children: [
          "Catherine",
          "Rose",
          "Carol (Caroline)",
          "Uchenna",
          "Benedette",
          "Theresa",
          "Uzoamaka (Godwin)",
          "Joys (Godwin)",
          "Chinelo (Godwin)",
        ],
        sourcePage: "Pages 30–32",
        subFamilies: [
          {
            id: "w3-catherine-ubajaka",
            parents: "CATHERINE UBAJAKA / UBAJIAKA FAMILY",
            children: [
              "Emeka",
              "Anthony",
              "Chibugo (Chiugo)",
              "Rita",
              "Izuchukwu",
              "Ikechukwu",
              "Obiageli (Oby)",
            ],
            sourcePage: "Pages 30, 32",
          },
          {
            id: "w3-rose-okwuka",
            parents: "ROSE / OKWUKA FAMILY",
            children: [
              "Okwuchukwu",
              "Uchenna",
              "Ifeoma",
              "Chinenye",
              "Chinwe",
              "Rita",
              "Amara",
              "Chukwudi",
            ],
            sourcePage: "Page 32",
          },
          {
            id: "w3-caroline-ekemezie",
            parents: "CAROLINE",
            children: ["Ifeanyi kizito"],
            sourcePage: "Page 32",
          },
          {
            id: "w3-uchenna-family",
            parents: "UCHENNA FAMILY",
            children: ["Adaeze Chukwuebuka", "Chukwujekwu", "Ifenna", "Ifeadika"],
            sourcePage: "Page 32",
          },
          {
            id: "w3-benedette-nwosu",
            parents: "BENEDETTE / BARTH NWOSU FAMILY",
            children: ["Chinazo", "Chimaeze", "Chidinma Udeaja", "Chibuzo", "Chinenye"],
            sourcePage: "Page 32",
          },
          {
            id: "w3-theresa-emecheta",
            parents: "THERESA EMECHETA FAMILY",
            children: [
              "Chinenye",
              "Chigozie",
              "Omelebele Kalu",
              "Ukamàkà Uchendu",
              "Amala",
              "Oluebeube",
              "Ifeoma",
            ],
            sourcePage: "Page 32",
          },
          {
            id: "w3-uzoamaka-uzodike",
            parents: "UZOAMAKA / UZODIKE FAMILY (Godwin/Chibuzor)",
            children: ["Munachi", "Chiemeka", "Dabeluchi", "David", "Ifeanyi"],
            sourcePage: "Page 31",
          },
          {
            id: "w3-joys-uzodike",
            parents: "JOYS / UZODIKE FAMILY (Godwin/Chibuzor)",
            children: ["Michael .t.", "Zoe C.E", "Christine M."],
            sourcePage: "Page 31",
            flagNote: "Placed on Page 31 under Godwin/Chibuzor branch",
          },
          {
            id: "w3-chinelo-ifeaneme",
            parents: "CHINELO IFEANEME FAMILY (Godwin/Chibuzor)",
            children: ["Duke Obichukwu", "Akunubachukwu", "Udonmachukwu", "Ifechukwu"],
            sourcePage: "Page 31",
          },
        ],
      },
      {
        id: "w3-women-christiana",
        parents: "CHRISTIANA ANULUIFE NWOLISA",
        children: ["CHRISTOPHER", "EMMANUEL (EMMEMNE)", "VICKY", "AUGUSTINA"],
        sourcePage: "Page 33",
        subFamilies: [
          {
            id: "w3-chris-nwolisa",
            parents: "CHRISTOPHER",
            children: ["Onyinye", "Chukwudi", "Ifunanya", "Chinelo", "Ifechukwu", "Obumnaenye"],
            sourcePage: "Page 33",
          },
          {
            id: "w3-emmanuel-nwolisa",
            parents: "EMMANUEL",
            children: ["Ifeanyi", "Chinenye", "Chidiebere", "Ugochukwu", "Nonso"],
            sourcePage: "Page 33",
          },
          {
            id: "w3-vicky-nwolisa",
            parents: "VICKY",
            children: ["Uzochukwu", "Ifeoma", "Chinenye", "Chukwudi", "Ebere", "Onyinye"],
            sourcePage: "Page 33",
          },
          {
            id: "w3-augustina-nwolisa",
            parents: "AUGUSTINA",
            children: ["NO CHILDREN"],
            sourcePage: "Page 33",
          },
        ],
      },
    ],
  },
  {
    id: "wife-4",
    order: 4,
    wifeTitle: "4th Wife",
    wifeName: "Elizabeth",
    isNameUnknown: false,
    theme: {
      cardBg: "bg-amber-100/90",
      cardBorder: "border-amber-600",
      headerBg: "bg-amber-900",
      badge: "bg-amber-200 text-amber-950 border-amber-600",
      accentText: "text-amber-950",
      connectorColor: "bg-amber-600",
      hexHeader: "#78350F",
      hexBg: "#FEF3C7",
      hexBorder: "#D97706",
      hexAccent: "#78350F",
    },
    overviewChildren: ["OGEAGHA (Eugenia Ogeagba)", "JOHN", "MAGGIE", "INNOCENT NWANKWO"],
    maleLineages: [
      {
        id: "w4-john",
        parents: "JOHN / MARTHA",
        children: [
          "Uzonna",
          "Uchechukwu",
          "Kenechukwu",
          "Nchedo",
          "Nkoli",
          "Onyeka",
          "Ugochukwu",
          "Chigozie",
          "Emeka",
          "Nnakezie",
        ],
        sourcePage: "Pages 15–16",
        subFamilies: [
          {
            id: "w4-ugochukwu-mevela",
            parents: "UGOCHUKWU / MEVELA FAMILY",
            children: ["Ugochukwu Jnr.", "Chinelo", "Ebube"],
            sourcePage: "Page 16",
          },
          {
            id: "w4-chigozie-ebele",
            parents: "CHIGOZIE / EBELE FAMILY",
            children: ["Ifeadigo"],
            sourcePage: "Page 16",
          },
          {
            id: "w4-emeka-chinyere",
            parents: "EMEKA / CHINYERE FAMILY",
            children: ["Chimamanda", "Chizaram"],
            sourcePage: "Page 16",
          },
        ],
      },
      {
        id: "w4-innocent",
        parents: "INNOCENT NWANKWO / ROSELINE",
        children: [
          "Azuka",
          "Stephen",
          "Ikechukwu",
          "Ogochukwu",
          "Chinyelu",
          "Chioma",
          "Tochukwu",
        ],
        sourcePage: "Pages 14, 17",
        subFamilies: [
          {
            id: "w4-azuka-uju",
            parents: "AZUKA / UJU FAMILY",
            children: ["Chioma", "Chukwuebuka"],
            sourcePage: "Page 17",
          },
          {
            id: "w4-stephen-chinenye",
            parents: "STEPHEN / CHINENYE FAMILY",
            children: ["Stephenie", "Samuel", "Michael", "Raphael", "Gabriella"],
            sourcePage: "Page 17",
          },
          {
            id: "w4-ikechukwu-uche",
            parents: "IKECHUKWU / UCHE FAMILY",
            children: ["Netochukwu"],
            sourcePage: "Page 17",
          },
          {
            id: "w4-tochukwu-ifeoma",
            parents: "TOCHUKWU / IFEOMA FAMILY",
            children: ["Chisom", "Chiedozie", "Chidalu", "Somtochukwu"],
            sourcePage: "Page 17",
          },
        ],
      },
    ],
    womenLineages: [
      {
        id: "w4-women-ogeagha",
        parents: "Ogeagha (Eugenia Ogeagba)",
        children: ["Tagbo", "Nnodu", "Nonso", "Obiagel", "Cyprain", "Ben (Benedicta)", "Bennedith", "Nchedo"],
        sourcePage: "Pages 15, 34–35",
        subFamilies: [
          {
            id: "w4-tagbo",
            parents: "TAGBO",
            children: ["Chuka", "Dozie", "Izuchukwu", "Ogochukwu", "Ebelenna"],
            sourcePage: "Page 35",
          },
          {
            id: "w4-nonso",
            parents: "NONSO",
            children: ["Elochukwu", "Chukwunonso", "Nnenne", "Ezinne"],
            sourcePage: "Page 35",
          },
          {
            id: "w4-obiageli",
            parents: "OBIAGELI",
            children: ["Chinyelu", "Nnaekezie", "Izuchukwu", "Nnamdi", "Mbanefo"],
            sourcePage: "Page 35",
          },
          {
            id: "w4-ben",
            parents: "BEN",
            children: ["Nneka", "Chisom", "Ifenna", "Uche", "Chinyere"],
            sourcePage: "Page 35",
          },
          {
            id: "w4-nchedo",
            parents: "NCHEDO",
            children: ["Junior", "Miracle", "Ebuka", "Ijeoma", "Chidera"],
            sourcePage: "Page 35",
          },
        ],
      },
      {
        id: "w4-women-john",
        parents: "JOHN / MARTHA (Female Lineages)",
        children: ["Uzonna", "Nkoli"],
        sourcePage: "Page 36",
        subFamilies: [
          {
            id: "w4-uzonna-chukwuemeka",
            parents: "UZONNA / CHUKWUEMEKA",
            children: ["Mmeirichukwu", "Chukwuemeka"],
            sourcePage: "Page 36",
          },
          {
            id: "w4-nkoli-iloputaife",
            parents: "NKOLI / ILOPUTAIFE",
            children: ["Chimdindu Iloputaife", "Ifechidere Iloputaife", "Chimerir Iloputaife"],
            sourcePage: "Page 36",
          },
        ],
      },
      {
        id: "w4-women-maggie",
        parents: "MAGGIE / GILBERT ANAMSONYE",
        children: ["Bene", "Felicia", "Chinedu", "Okwuchukwu", "Jonathan", "Nonso"],
        sourcePage: "Pages 14, 37–38",
        subFamilies: [
          {
            id: "w4-maggie-benedette",
            parents: "BENEDETTE",
            children: ["Chinweokwu Evangelin", "Chukwunanu"],
            sourcePage: "Pages 37–38",
            subFamilies: [
              {
                id: "w4-maggie-benedette-next",
                parents: "Benedette Descendants (Page 38)",
                children: ["Chikamso Vivian", "Emmanuel Chukwunonso", "Onyedika Valentine"],
                sourcePage: "Page 38",
              },
            ],
          },
          {
            id: "w4-maggie-chinedu",
            parents: "CHINEDU",
            children: [
              "Echezona Cyprian",
              "Chidimma Eucharia",
              "Chiamaka Mariagorathy",
              "Ejikeme Elijah",
              "Mmesoma Juliet",
            ],
            sourcePage: "Page 37",
          },
          {
            id: "w4-maggie-okwuchukwu",
            parents: "OKWUCHUKWU",
            children: ["Chisom", "Chibuzo", "Chiugo", "Chidera"],
            sourcePage: "Page 37",
          },
          {
            id: "w4-maggie-jonathan",
            parents: "JONATHAN",
            children: ["Onyedika David", "Uchechukwu Magreth", "Chukwujioke Jonathan Jnr."],
            sourcePage: "Page 37",
          },
          {
            id: "w4-maggie-chukwnonso",
            parents: "CHUKWNONSO",
            children: [
              "Chikamso Benita",
              "Ifechukwu Valentine",
              "Oluebubechukwu Stellamaris",
              "Chukwunonso Kizito",
            ],
            sourcePage: "Page 37",
          },
        ],
      },
      {
        id: "w4-women-innocent",
        parents: "INNOCENT NWANKWO / ROSELINE (Female Lineages)",
        children: ["Ogochukwu", "Chinyelu (Chinyere)", "Chioma"],
        sourcePage: "Page 39",
        subFamilies: [
          {
            id: "w4-ogochukwu-okoye",
            parents: "OGOCHUKWU OKOYE",
            children: [
              "Okoye Nmesoma",
              "Okoye Chiamaka",
              "Okoye somto",
              "Okoye Chimbuchi",
              "Okoye Ifeadigo",
            ],
            sourcePage: "Page 39",
          },
          {
            id: "w4-chinyere-okonkwo",
            parents: "CHINYERE OKONKWO",
            children: ["Okonkwo Chisom", "Okonkwo Ebube", "Okonkwo Kosi", "Okonkwo Chinaza"],
            sourcePage: "Page 39",
          },
          {
            id: "w4-chioma-okwuba",
            parents: "CHIOMA OKWUBA",
            children: ["Okwuba Chioma", "Okwuba Chukwusom", "Okwuba Chukwuzirim", "Okwuba Ekene"],
            sourcePage: "Page 39",
          },
        ],
      },
    ],
  },
];

export const MALE_BIRTH_REGISTRY: BirthRegistryEntry[] = [
  { no: 1, name: "NDUBUISI NDEFO", dob: "2-DEC-42" },
  { no: 2, name: "PIUS NDEFO", dob: "28-SEP-44" },
  { no: 3, name: "GODDY NDEFO", dob: "11-JUN-52" },
  { no: 4, name: "BARTHO NDEFO", dob: "8-DEC-59" },
  { no: 5, name: "JOSEPH NDEFO", dob: "13-DEC-60" },
  { no: 6, name: "IZUCHUKWU NDEFO", dob: "6-MAY-66" },
  { no: 7, name: "AZUKA NDEFO", dob: "16-DEC-66" },
  { no: 8, name: "IFEANYI NDEFO", dob: "24-AUG-67" },
  { no: 9, name: "STEPHEN NDEFO", dob: "26-DEC-68" },
  { no: 10, name: "IKECHUKWU (ECHIDIME)", dob: "12-MAR-72" },
  { no: 11, name: "NNADOZIE NDEFO", dob: "5-JUN-74" },
  { no: 12, name: "NDUKA NDEFO", dob: "11-OCT-74" },
  { no: 13, name: "EMEKA NDEFO (WALTER)", dob: "6-JUN-77" },
  { no: 14, name: "NNAMDI NDEFO", dob: "23-AUG-79" },
  { no: 15, name: "OBINNA NDEFO", dob: "14-FEB-80" },
  { no: 16, name: "ONYEKA NDEFO", dob: "26-FEB-80" },
  { no: 17, name: "EMEKA NDEFO (PIUS)", dob: "16-SEP-80" },
  { no: 18, name: "CHUKWUKA NDEFO (NDUBISI)", dob: "23-APR-81" },
  { no: 19, name: "IFEANYI NDEFO (RAPHAEL)", dob: "16-MAY-81" },
  { no: 20, name: "UGOCHUKWU NDEFO", dob: "9-MAR-82" },
  { no: 21, name: "AZUBUIKE NDEFO", dob: "3-JUL-82" },
  { no: 22, name: "TOCHUKWU NDEFO (INNOCENT)", dob: "26-AUG-82" },
  { no: 23, name: "IKECHUKWU NDEFO (NDUBUISI)", dob: "4-JUN-83" },
  { no: 24, name: "CHIGOZIE NDEFO", dob: "8-DEC-83" },
  { no: 25, name: "IKENNA NDEFO (PIUS)", dob: "7-JAN-84" },
  { no: 26, name: "IFEANYI NDEFO (CAROL)", dob: "24-MAY-84" },
  { no: 27, name: "IKECHUKWU NDEFO (IKEM)", dob: "23-AUG-86" },
  { no: 28, name: "IFENNA NDEFO", dob: "4-NOV-86" },
  { no: 29, name: "EMEKA NDEFO (JOHN)", dob: "24-JUN-88" },
  { no: 30, name: "TOCHUKWU NDEFO (IKEM)", dob: "1-AUG-88" },
  { no: 31, name: "CHUKWUNALU NDEFO", dob: "22-SEP-90" },
  { no: 32, name: "AGOZILIM NDEFO", dob: "25-AUG-92" },
];
