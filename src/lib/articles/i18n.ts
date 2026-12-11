import type { ArticleFormat, CalloutTone, Locale } from './types';

// UI strings around article content (the content itself is localized
// in each post). Roman Urdu throughout, matching the footer copy.

interface ArticlenamaCopy {
  minRead: (minutes: number) => string;
  by: string;
  all: string;
  readArticle: string;
  backToArticlenama: string;
  urduComingSoon: string;
  keyTakeaways: string;
  onThisPage: string;
  photo: string;
  playVideo: (title: string) => string;
  format: Record<ArticleFormat, string>;
  callout: Record<CalloutTone, string>;
  emptyState: string;
  index: IndexCopy;
  reader: ReaderCopy;
}

interface ReaderCopy {
  contents: string;
  share: string;
  shareArticle: string;
  shareOn: (network: string) => string;
  copyLink: string;
  copied: string;
  tags: string;
  aboutAuthor: string;
  newer: string;
  older: string;
  keepReadingOverline: string;
  keepReading: string;
  foundUseful: string;
  foundUsefulText: string;
  progress: (percent: number) => string;
  close: string;
  previousImage: string;
  nextImage: string;
  imageCount: (current: number, total: number) => string;
  openImage: string;
  linkToSection: string;
}

interface IndexCopy {
  overline: string;
  titleTop: string;
  titleHighlight: string;
  subhead: string;
  articleCount: (n: number) => string;
  topicCount: (n: number) => string;
  languages: string;
  featured: string;
  latestOverline: string;
  latestTitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  topicsLabel: string;
  resultsFor: (query: string) => string;
  noResultsTitle: string;
  noResultsText: string;
  resetFilters: string;
  tipLabel: string;
  tips: string[];
  watchOverline: string;
  watchTitle: string;
  watchText: string;
  scrollPrev: string;
  scrollNext: string;
  topicsOverline: string;
  topicsTitle: string;
  updatesOverline: string;
  updatesTitle: string;
  updatesText: string;
  updatesWorker: string;
  updatesClient: string;
  chatName: string;
  chatStatus: string;
  chatMessages: string[];
}

export const ARTICLENAMA_COPY: Record<Locale, ArticlenamaCopy> = {
  en: {
    minRead: (m) => `${m} min read`,
    by: 'By',
    all: 'All',
    readArticle: 'Read article',
    backToArticlenama: 'All articles',
    urduComingSoon: 'Roman Urdu version coming soon — showing English.',
    keyTakeaways: 'Key takeaways',
    onThisPage: 'On this page',
    photo: 'Photo',
    playVideo: (title) => `Play video: ${title}`,
    format: { article: 'Article', guide: 'Guide', story: 'Story', video: 'Video' },
    callout: { tip: 'Tip', warning: 'Heads up', money: 'Money matters' },
    emptyState: 'No articles here yet — check back soon.',
    index: {
      overline: 'Articlenama · Insights',
      titleTop: 'Stories, guides',
      titleHighlight: '& insights.',
      subhead:
        "Practical guides for homeowners, growth stories from skilled workers, and what we're learning about Pakistan's service economy.",
      articleCount: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`,
      topicCount: (n) => `${n} topics`,
      languages: 'EN + Roman Urdu',
      featured: 'Featured',
      latestOverline: 'Latest',
      latestTitle: 'Fresh from Articlenama',
      searchLabel: 'Search articles',
      searchPlaceholder: 'Search guides, trades, topics…',
      clearSearch: 'Clear search',
      topicsLabel: 'Filter by topic',
      resultsFor: (q) => `Results for “${q}”`,
      noResultsTitle: 'Nothing matches that — yet.',
      noResultsText: 'Try a different word, or browse every article.',
      resetFilters: 'Show all articles',
      tipLabel: 'Did you know?',
      tips: [
        'Every service on KarobarLink has one fixed rate — shown before you book.',
        'Clean your AC filters every two weeks in peak summer.',
        'Worker registration is free and takes about three minutes.',
        'Clients see ratings and badges — never your CNIC or phone number.',
      ],
      watchOverline: 'Video',
      watchTitle: 'Watch & learn',
      watchText: 'Short, practical videos — tap one to watch it inside the article.',
      scrollPrev: 'Previous videos',
      scrollNext: 'More videos',
      topicsOverline: 'Browse',
      topicsTitle: 'Find your topic',
      updatesOverline: 'Stay in the loop',
      updatesTitle: 'New guides and job updates, straight to WhatsApp.',
      updatesText:
        "Register free and we'll message you when new guides land — and when KarobarLink goes live in your city.",
      updatesWorker: "I'm a worker",
      updatesClient: 'I need a service',
      chatName: 'KarobarLink',
      chatStatus: 'online',
      chatMessages: [
        'New guide: monsoon-proofing your home 🌧️',
        'AC service fixed rate — no bargaining ✅',
        'KarobarLink is coming to your city soon 🎉',
      ],
    },
    reader: {
      contents: 'Contents',
      share: 'Share',
      shareArticle: 'Share this article',
      shareOn: (network) => `Share on ${network}`,
      copyLink: 'Copy link',
      copied: 'Link copied',
      tags: 'Topics in this article',
      aboutAuthor: 'About the author',
      newer: 'Newer',
      older: 'Older',
      keepReadingOverline: 'Related',
      keepReading: 'Keep reading',
      foundUseful: 'Found this useful?',
      foundUsefulText: 'Send it to someone who needs it — on WhatsApp it takes one tap.',
      progress: (p) => `${p}% read`,
      close: 'Close',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      imageCount: (c, t) => `${c} of ${t}`,
      openImage: 'Open image full screen',
      linkToSection: 'Link to this section',
    },
  },
  ur: {
    minRead: (m) => `${m} min parhai`,
    by: 'Likhne wale',
    all: 'Sab',
    readArticle: 'Article parhein',
    backToArticlenama: 'Tamam articles',
    urduComingSoon: 'Roman Urdu version jald aa raha hai — abhi English mein.',
    keyTakeaways: 'Ahem baatein',
    onThisPage: 'Is safhe par',
    photo: 'Tasveer',
    playVideo: (title) => `Video chalayein: ${title}`,
    format: { article: 'Article', guide: 'Guide', story: 'Kahani', video: 'Video' },
    callout: { tip: 'Mashwara', warning: 'Dhyan dein', money: 'Paison ki baat' },
    emptyState: 'Yahan abhi koi article nahi — jald wapas aayein.',
    index: {
      overline: 'Articlenama · Insights',
      titleTop: 'Kahaniyan, guides',
      titleHighlight: 'aur insights.',
      subhead:
        'Ghar walon ke liye kaam ki guides, karigaron ki taraqqi ki kahaniyan, aur Pakistan ki service economy se hamari seekh.',
      articleCount: (n) => `${n} articles`,
      topicCount: (n) => `${n} mauzoo`,
      languages: 'EN + Roman Urdu',
      featured: 'Khaas',
      latestOverline: 'Taaza',
      latestTitle: 'Articlenama se taaza',
      searchLabel: 'Articles dhoondein',
      searchPlaceholder: 'Guides, karigar, mauzoo dhoondein…',
      clearSearch: 'Search saaf karein',
      topicsLabel: 'Mauzoo se filter karein',
      resultsFor: (q) => `“${q}” ke nataij`,
      noResultsTitle: 'Is se kuch match nahi hua — abhi tak.',
      noResultsText: 'Koi aur lafz try karein, ya tamam articles dekhein.',
      resetFilters: 'Tamam articles dikhayein',
      tipLabel: 'Kya aap jaante hain?',
      tips: [
        'KarobarLink par har service ka aik fixed rate hai — booking se pehle nazar aata hai.',
        'Sakht garmi mein har do hafte AC filters saaf karein.',
        'Karigar registration muft hai aur taqreeban teen minute lagti hai.',
        'Clients ko ratings aur badges nazar aate hain — aap ka CNIC ya phone number kabhi nahi.',
      ],
      watchOverline: 'Video',
      watchTitle: 'Dekhein aur seekhein',
      watchText: 'Chhoti, kaam ki videos — kisi par tap karein aur article mein dekhein.',
      scrollPrev: 'Pichli videos',
      scrollNext: 'Mazeed videos',
      topicsOverline: 'Dekhein',
      topicsTitle: 'Apna mauzoo chunein',
      updatesOverline: 'Khabar mein rahein',
      updatesTitle: 'Nayi guides aur kaam ki updates, seedha WhatsApp par.',
      updatesText:
        'Muft register karein — nayi guides aane par aur aap ke shehar mein KarobarLink live hone par hum aap ko message karenge.',
      updatesWorker: 'Main karigar hoon',
      updatesClient: 'Mujhe service chahiye',
      chatName: 'KarobarLink',
      chatStatus: 'online',
      chatMessages: [
        'Nayi guide: monsoon se pehle ghar tayyar karein 🌧️',
        'AC service ka fixed rate — koi bargaining nahi ✅',
        'KarobarLink jald aap ke shehar mein 🎉',
      ],
    },
    reader: {
      contents: 'Fehrist',
      share: 'Share',
      shareArticle: 'Yeh article share karein',
      shareOn: (network) => `${network} par share karein`,
      copyLink: 'Link copy karein',
      copied: 'Link copy ho gaya',
      tags: 'Is article ke mauzoo',
      aboutAuthor: 'Likhne wale ke baare mein',
      newer: 'Naya',
      older: 'Purana',
      keepReadingOverline: 'Mutaliqa',
      keepReading: 'Mazeed parhein',
      foundUseful: 'Faida hua?',
      foundUsefulText: 'Jise zaroorat ho usay bhejein — WhatsApp par sirf aik tap.',
      progress: (p) => `${p}% parh liya`,
      close: 'Band karein',
      previousImage: 'Pichli tasveer',
      nextImage: 'Agli tasveer',
      imageCount: (c, t) => `${t} mein se ${c}`,
      openImage: 'Tasveer poori screen par kholein',
      linkToSection: 'Is hisse ka link',
    },
  },
};
