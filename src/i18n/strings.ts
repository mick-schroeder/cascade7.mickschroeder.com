// Keep in step with i18n.locales in astro.config.ts and the folders in
// src/pages (one per language other than English)
export const languages = ["en", "ga"] as const
export type Language = (typeof languages)[number]
export const defaultLanguage: Language = "en"

const en = {
  owner: "Mick Schroeder’s",
  tagline: "A number puzzle game",
  description: "A number puzzle game for iPhone, iPad and Mac.",
  appStore: "Download on the App Store",
  macAppStore: "Download on the Mac App Store",
  comingSoon: "Coming soon to the App Store.",
  howToPlay: "How to play",
  steps: [
    {
      title: "Drop",
      body: "Drop each disc into one of seven columns.",
    },
    {
      title: "Clear",
      body: "A disc clears when its number equals its column’s height or the length of its row. Clears set off cascades.",
    },
    {
      title: "Crack",
      body: "Clearing next to a hidden disc cracks it, then reveals its number. Every level a new row rises, so keep the board from filling up.",
    },
  ],
  about: "About",
  features: [
    {
      title: "Classic and Blitz",
      body: "Play a fresh deal every game, or the same deal as everyone else.",
    },
    {
      title: "Target score",
      body: "Beat the best of your last five games, not only your high score.",
    },
    {
      title: "Everywhere",
      body: "iPhone, iPad and Mac, with Game Center and iCloud sync.",
    },
  ],
  help: "Help",
  helpDescription: "Help with Cascade7, and how to contact us.",
  helpIntro: "Find an answer below, or email us.",
  answers: [
    {
      title: "When does a disc clear?",
      body: "When its number equals the number of discs in its column, or in the unbroken run of discs in its row, counting itself. Hidden and cracked discs count but never clear.",
    },
    {
      title: "Can I play with a keyboard or controller?",
      body: "Yes. Cascade7 works with touch, a mouse or trackpad, a keyboard and game controllers.",
    },
    {
      title: "Do my games sync?",
      body: "If you use iCloud, your finished games and statistics sync across your devices.",
    },
    {
      title: "Can I get a refund?",
      body: "Apple handles purchases and refunds. Ask at reportaproblem.apple.com.",
    },
  ],
  privacy: "Privacy policy",
  terms: "Terms of use",
  siteCode: "Source code",
  code: "Code",
  content: "Content",
  network: "Mick Schroeder's sites",
  navigation: "Main navigation",
  language: "Choose language",
  skip: "Skip to content",
}

export type Strings = typeof en

const ga: Strings = {
  owner: "Le Mick Schroeder",
  tagline: "Cluiche puzail uimhreacha",
  description: "Cluiche puzail uimhreacha do iPhone, iPad agus Mac.",
  appStore: "Íoslódáil ar an App Store",
  macAppStore: "Íoslódáil ar an Mac App Store",
  comingSoon: "Ar an App Store go luath.",
  howToPlay: "Conas imirt",
  steps: [
    {
      title: "Scaoil",
      body: "Scaoil gach diosca isteach i gceann de sheacht gcolún.",
    },
    {
      title: "Glan",
      body: "Glantar diosca nuair is ionann a uimhir agus airde a choilúin nó fad a shraithe. Cuireann glanadh easanna ar siúl.",
    },
    {
      title: "Scoilt",
      body: "Má ghlantar diosca in aice le diosca folaithe, scoilteann sé é, agus ansin nochtann sé a uimhir. Ardaíonn sraith nua gach leibhéal, mar sin ná lig don chlár líonadh.",
    },
  ],
  about: "Eolas",
  features: [
    {
      title: "Clasaiceach agus Blitz",
      body: "Imir déileáil nua gach cluiche, nó an déileáil chéanna le gach duine eile.",
    },
    {
      title: "Sprioc-scór",
      body: "Sáraigh an scór is fearr ó do chúig chluiche dheireanacha, ní hamháin do scór is airde.",
    },
    {
      title: "I ngach áit",
      body: "iPhone, iPad agus Mac, le Game Center agus sioncrónú iCloud.",
    },
  ],
  help: "Cabhair",
  helpDescription: "Cabhair le Cascade7, agus conas teagmháil a dhéanamh linn.",
  helpIntro: "Faigh freagra thíos, nó seol ríomhphost chugainn.",
  answers: [
    {
      title: "Cathain a ghlantar diosca?",
      body: "Nuair is ionann a uimhir agus líon na ndioscaí ina cholún, nó sa sraith gan bhriseadh ina shraith, é féin san áireamh. Áirítear dioscaí folaithe agus scoilte, ach ní ghlantar iad riamh.",
    },
    {
      title: "An féidir liom imirt le méarchlár nó rialtóir?",
      body: "Is féidir. Oibríonn Cascade7 le tadhall, luch nó ceap tadhaill, méarchlár agus rialtóirí cluiche.",
    },
    {
      title: "An sioncrónaítear mo chluichí?",
      body: "Má úsáideann tú iCloud, sioncrónaítear do chluichí críochnaithe agus do staitisticí ar do ghléasanna.",
    },
    {
      title: "An féidir liom aisíocaíocht a fháil?",
      body: "Is é Apple a láimhseálann ceannacháin agus aisíocaíochtaí. Iarr ceann ag reportaproblem.apple.com.",
    },
  ],
  privacy: "Polasaí Príobháideachais",
  terms: "Téarmaí Úsáide",
  siteCode: "Cód foinse",
  code: "Cód",
  content: "Ábhar",
  network: "Suíomhanna mick schroeder",
  navigation: "Príomh-nascleanúint",
  language: "Roghnaigh teanga",
  skip: "Scipeáil go dtí an príomhábhar",
}

/** The page's language and its strings, from Astro.currentLocale */
export function getStrings(locale: string | undefined) {
  const lang: Language = locale === "ga" ? "ga" : defaultLanguage
  return { lang, t: lang === "ga" ? ga : en }
}
