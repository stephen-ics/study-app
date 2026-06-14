import musicThumbOneUrl from '../assets/music-thumb-1.jpg'
import musicThumbTwoUrl from '../assets/music-thumb-2.jpg'
import spotifyCoverUrl from '../assets/spotify-cover.jpg'
import type {
  AmbienceChannel,
  DockPanel,
  FocusEntry,
  FocusStats,
  JournalEntry,
  LiveBackground,
  MusicTrack,
  Preference,
  Space,
  SpotifyTrack,
  Tag,
  ThemeOption,
  TodoItem,
  ToastMessage,
  UserProfile,
  WorkspaceData,
} from '../types/models'

export const dockPanels: Array<{
  id: DockPanel
  label: string
}> = [
  { id: 'theme', label: 'Theme' },
  { id: 'ambience', label: 'Ambience' },
  { id: 'music', label: 'Music' },
  { id: 'pomo', label: 'Pomo' },
  { id: 'focus', label: 'Focus' },
  { id: 'todo', label: 'Todo' },
  { id: 'stats', label: 'Stats' },
  { id: 'journal', label: 'Journal' },
]

export const userProfile: UserProfile = {
  id: 'user_1',
  displayName: 'turtle',
  greeting: 'Wishing you a pleasant afternoon',
  version: 'Version 3.12.2',
  planLabel: 'Free workspace',
}

export const tags: Tag[] = [
  { id: 'tag_1', label: 'Study', color: '#ffb86c' },
  { id: 'tag_2', label: 'Deep Work', color: '#8be9fd' },
  { id: 'tag_3', label: 'Creative', color: '#bd93f9' },
  { id: 'tag_4', label: 'Admin', color: '#50fa7b' },
]

export const focusEntries: FocusEntry[] = [
  {
    id: 'focus_1',
    title: 'Draft Phase 2 component map',
    tag: 'Deep Work',
    durationMinutes: 45,
    status: 'active',
    createdAt: '2026-06-06T16:28:00-07:00',
    notes: 'Keep the local build visually close to the captured /p route.',
  },
  {
    id: 'focus_2',
    title: 'Review sanitized endpoint notes',
    tag: 'Study',
    durationMinutes: 25,
    status: 'planned',
    createdAt: '2026-06-06T15:12:00-07:00',
  },
  {
    id: 'focus_3',
    title: 'Catalog background and audio assets',
    tag: 'Admin',
    durationMinutes: 18,
    status: 'complete',
    createdAt: '2026-06-06T14:35:00-07:00',
  },
]

export const focusStats: FocusStats = {
  minutesToday: 62,
  sessionsToday: 3,
  streakDays: 4,
  weeklyGoalMinutes: 480,
  completionRate: 0.62,
}

export const preference: Preference = {
  activePanel: 'pomo',
  ambience: 'rain',
  ambienceAnimation: 'rain',
  showGreeting: true,
  themeMode: 'static',
  timerSettings: {
    focusMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    rounds: 4,
  },
}

export const space: Space = {
  id: 'space_1',
  name: 'Lo-fi city room',
  liveBackgroundId: 'background_1',
  lastOpenedAt: '2026-06-06T16:44:35-07:00',
}

export const liveBackground: LiveBackground = {
  id: 'background_1',
  name: 'Window study room',
  imageUrl: '/ws-assets/themes/3d08de_3059b7ad6f3b43958b691b354af01c23-full.webp',
  palette: ['#121212', '#17181c', '#ffb86c', '#8be9fd', '#50fa7b'],
}

const staticThemes: Array<Omit<ThemeOption, 'id' | 'mode'>> = [
  {
    name: 'Ilh\u00e9u de Baixo',
    kind: 'Classic',
    byline: 'by Joaofung',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/wikimedia-ilheu-de-baixo.jpg',
    accent: '#ffb86c',
  },
  {
    name: 'Archway Islands',
    kind: 'Classic',
    byline: 'by Nir Himi',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1736230990003-a98eea26ea1f.webp',
    accent: '#9fd7ff',
  },
  {
    name: 'Musician Den',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Cafe',
    imageUrl: '/ws-assets/themes/3d08de_3059b7ad6f3b43958b691b354af01c23.webp',
    backgroundUrl: '/ws-assets/themes/3d08de_3059b7ad6f3b43958b691b354af01c23-full.webp',
    accent: '#ff9f43',
  },
  {
    name: 'Kitty Sunset',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Anime',
    imageUrl: '/ws-assets/themes/3d08de_b7aff2cd8b0f4dcfa29ac90c90aa8101.webp',
    accent: '#ffcb6b',
  },
  {
    name: 'Kitten Nap',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Animal',
    imageUrl: '/ws-assets/themes/3d08de_5afc4145c5764e71953f0691aca6a528.webp',
    accent: '#8be9fd',
  },
  {
    name: 'Ducky Adventure',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Animal',
    imageUrl: '/ws-assets/themes/3d08de_e78ce0aab0654bd1a7557ba4a23dd6dd.webp',
    accent: '#f7d794',
  },
  {
    name: 'Misty Mountains',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/3d08de_a3a740dc42de4787a9a24c011e7646e9.webp',
    accent: '#7ed6df',
  },
  {
    name: 'Misty Mountains 2',
    kind: 'Classic',
    byline: 'by WonderSpace',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/3d08de_285a2b81dd714c998a9f39f230857375.webp',
    accent: '#95afc0',
  },
  {
    name: 'Blue Beach',
    kind: 'Classic',
    byline: 'by Yuriy MLCN',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1549337988-843c1d64651e.webp',
    accent: '#63cdda',
  },
  {
    name: 'Mountain Falls',
    kind: 'Classic',
    byline: 'by Perry Kibler',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1481047874621-0ed2ab52598e.webp',
    accent: '#badc58',
  },
  {
    name: 'Blue Mountains 1',
    kind: 'Classic',
    byline: 'by Morgan Somers',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1508961988375-91ca67a4e56d.webp',
    accent: '#70a1ff',
  },
  {
    name: 'Blue Mountains 2',
    kind: 'Classic',
    byline: 'by Ryan Tasto',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1603472389867-97e05566ecc8.webp',
    accent: '#5352ed',
  },
  {
    name: 'Orange Mountains',
    kind: 'Classic',
    byline: 'by Dev Benjamin',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/3d08de_31f9248bcf5d4d48a4f8e2e89359443b.webp',
    accent: '#ff9f43',
  },
  {
    name: 'Colour Desert',
    kind: 'Classic',
    byline: 'by John Fowler',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/3d08de_0f0d7e128d734ba4b7374d373fa99004.webp',
    accent: '#ff6b6b',
  },
  {
    name: 'Pink Stairs',
    kind: 'Classic',
    byline: 'by Maksym Ostrozhynskyy',
    category: 'City',
    imageUrl: '/ws-assets/themes/3d08de_d2bc5918fa584e2fa330af7f2d060c60.webp',
    accent: '#ff79c6',
  },
  {
    name: 'Mountains At Dawn',
    kind: 'Classic',
    byline: 'by Alistair Macrobert',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/unsplash-photo-1541362254971-29e9b6af8d05.webp',
    accent: '#f8c291',
  },
  {
    name: 'Dark Flower',
    kind: 'Classic',
    byline: 'by Miom',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/unsplash-photo-1608056069613-5629ee466519.webp',
    accent: '#b33771',
  },
  {
    name: 'Dark Moon',
    kind: 'Classic',
    byline: 'by Mathias Reding',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/3d08de_7b7f9d8bb16342019288789599224040.webp',
    accent: '#686de0',
  },
  {
    name: 'Glossy Waves',
    kind: 'Classic',
    byline: 'by Armand Khoury',
    category: 'Custom',
    imageUrl: '/ws-assets/themes/3d08de_ea6aa8d7fd9e465eb8e5333b5b31a569.webp',
    accent: '#00d2d3',
  },
  {
    name: 'Christmas Ornament',
    kind: 'Classic',
    byline: 'Exclusive Premium Ruby',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/3d08de_031bbf5d4e494520a9d41454a731730d.webp',
    accent: '#ff4757',
  },
  {
    name: 'Acorns',
    kind: 'Classic',
    category: 'Nature',
    imageUrl: '/ws-assets/themes/3d08de_6a53e39a01414c458bdef06cb0b497c1.webp',
    accent: '#c8a97e',
  },
  {
    name: 'Golden Ornament',
    kind: 'Classic',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/3d08de_bc9cb79acece434a84bd60e18cc3595a.webp',
    accent: '#feca57',
  },
  {
    name: 'Candy Cane',
    kind: 'Classic',
    byline: 'by Freepik',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/3d08de_ce0a6e5f52754934a4adaa27282ab16b.webp',
    accent: '#ff6b6b',
  },
  {
    name: 'Snowy Cardinal',
    kind: 'Classic',
    category: 'Animal',
    imageUrl: '/ws-assets/themes/3d08de_af73de53399c4067bd1b62c1906f3a54.webp',
    accent: '#ff4757',
  },
  {
    name: 'Merry Christmas',
    kind: 'Classic',
    byline: 'by Freepik',
    category: 'Exclusive',
    imageUrl: '/ws-assets/themes/3d08de_2b0a4e08f44547f89fd000510438c897.webp',
    accent: '#2ed573',
  },
  {
    name: 'Lamp of Destiny',
    kind: 'Classic',
    category: 'Anime',
    imageUrl: '/ws-assets/themes/3d08de_7f0ef226c4d943088f7d019f9aa5aa57.webp',
    accent: '#f6e58d',
  },
]

const liveThemes: Array<Omit<ThemeOption, 'id' | 'mode'>> = [
  ['Lofi Rain Window', 'Chill', 'bPG90gwE47M'],
  ['Cafe After Dark', 'Chill', 'XbkpVH20dGk'],
  ['Late Night Study', 'Focus', 'pJZ5xZNjHmA'],
  ['Tokyo Desk Loop', 'City', 'XA2KchBkAg4'],
  ['Cozy Anime Room', 'Anime', 'SVDooWT60Ho'],
  ['Gentle Fireplace', 'Chill', 'PRwtV9ypzaU'],
  ['Library Rain', 'Focus', 'BYTxPFj44uo'],
  ['Pixel Game Night', 'Game', '9d3SeQviWkI'],
  ['City Pop Balcony', 'City', 'q8nPaqfRm_c'],
  ['Summer Window', 'Chill', '72cLUuSUcCI'],
  ['Pet Cafe Loop', 'Pets', 'GrG2-oX5z24'],
  ['Kpop Desk Cam', 'Kpop', 'uFlzUaisbig'],
  ['Forest Study Stream', 'Focus', 'CY9UFFhyeVQ'],
  ['Rainy Neon Room', 'City', '1IUWnl-KPnQ'],
  ['Anime Night Walk', 'Anime', '7JPTlqRRf1w'],
  ['Study With Me', 'Focus', 'p3ynjjRbU9A'],
  ['Soft Summer Cafe', 'Chill', 'yf5NOyy1SXU'],
  ['Game Music Desk', 'Game', '94xotVEfIM0'],
  ['Cozy Pet Nap', 'Pets', '4LBjMK_fTwY'],
  ['Moonlit Focus', 'Focus', '0nTO4zSEpOs'],
  ['Kpop Room Lights', 'Kpop', 'HIvqw74pCFc'],
  ['Quiet City Rain', 'City', 'lmRGKGHpX00'],
  ['Chill Desk Trailer', 'Chill', '0L38Z9hIi5s'],
].map(([name, category, videoId]) => ({
  name,
  kind: 'Youtube',
  byline: 'Video Sound',
  category,
  imageUrl: `/ws-assets/themes/youtube-${videoId}.jpg`,
  accent: '#ffb86c',
  videoId,
}))

export const themes: ThemeOption[] = [
  ...staticThemes.map((theme, index) => ({
    ...theme,
    id: `static_theme_${index + 1}`,
    mode: 'static' as const,
  })),
  ...liveThemes.map((theme, index) => ({
    ...theme,
    id: `live_theme_${index + 1}`,
    mode: 'live' as const,
  })),
]

export const ambienceChannels: AmbienceChannel[] = [
  {
    id: 'rain',
    label: 'rain',
    volume: 50,
    enabled: true,
    audioUrl: '/ws-assets/audio/3d08de_0c9159454b04482c8032ac56dc427314.mp3',
  },
  {
    id: 'birds',
    label: 'birds',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_24a228e2b84f4afaade5486edd484d90.mp3',
  },
  {
    id: 'campfire',
    label: 'campfire',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_0948c4b3598f413294d31676194a3149.mp3',
  },
  {
    id: 'waves',
    label: 'waves',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_30e42bff6e614ea5b03d8819ebedb688.mp3',
  },
  {
    id: 'thunder',
    label: 'thunderstorm',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_9879fffbbc9e470bb61aa299a469c39f.mp3',
  },
  {
    id: 'keyboard',
    label: 'keyboard',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_6a0cf01084bc458185e9b302a5a6b43e.mp3',
  },
  {
    id: 'cafe',
    label: 'cafe',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_643320b6ceaa4bcb98a0fbbb9c7dd5e5.mp3',
  },
  {
    id: 'windChimes',
    label: 'wind chimes',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_4f41f823712846d4adad71581be004cd.mp3',
  },
  {
    id: 'singingBowl',
    label: 'singing bowl',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_caa467d4f795400ba110593adffad62c.mp3',
  },
  {
    id: 'whiteNoise',
    label: 'white noise',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_5f4c45937296460990c7e7375b6ff51b.mp3',
  },
  {
    id: 'crickets',
    label: 'crickets',
    volume: 50,
    enabled: false,
    audioUrl: '/ws-assets/audio/3d08de_97363dea974a43aeba1ffa71c0acc255.mp3',
  },
]

export const spotifyTrack: SpotifyTrack = {
  title: 'Late night lofi 🎷 · WonderSpace Lofi',
  artist: 'A Little Story - Rain Version · P...',
  coverUrl: spotifyCoverUrl,
  durationLabel: '4 min',
}

const musicAssets = [spotifyCoverUrl, musicThumbOneUrl, musicThumbTwoUrl] as const

const capturedMusicTracks = [
  ['Late night lofi 🎷', 'Made for revision and work'],
  ['Kdrama OSTs 🎴', 'Saranghaeyo 🫰'],
  ['Japanese Chill Core 🍵', '🤖'],
  ['Dark Academia ✒️', 'The Subtleties of Life'],
  ['C-POP 🎤', 'Karaoke anyone?'],
  ['Chill Work & Study ☕', 'Best served in solitude on chill nights'],
  ['Calm Tides 🌚', 'Emo Songs. Yes.'],
  ['Christmas Study Music ❄️', 'Soft christmas instrumentals'],
  ['Christmas Sing Along 🎅', 'Christmas classics for cold nights of solace'],
] as const

export const musicTracks: MusicTrack[] = capturedMusicTracks.map(([title, artist], index) => ({
  id: `music_${index + 1}`,
  title,
  artist,
  coverUrl: musicAssets[index % musicAssets.length],
  durationLabel: index === 0 ? '4 min' : `${24 + index} min`,
}))

export const todoItems: TodoItem[] = [
  { id: 'todo_1', title: 'Review captured route map', done: true },
  { id: 'todo_2', title: 'Implement dock panel flows', done: false },
  { id: 'todo_3', title: 'Run responsive visual check', done: false },
]

export const journalEntries: JournalEntry[] = [
  {
    id: 'journal_1',
    mood: 'Calm',
    title: 'Capture pass notes',
    body: 'The authenticated capture revealed the greeting overlay and a richer workspace behind it.',
    dateLabel: "6 Jun '26",
  },
  {
    id: 'journal_2',
    mood: 'Focused',
    title: 'Local reconstruction',
    body: 'Use sanitized fixtures and keep all production endpoints out of Phase 2 and Phase 3.',
    dateLabel: "6 Jun '26",
  },
]

export const toasts: ToastMessage[] = [
  {
    id: 'toast_1',
    title: 'Greetings,',
    body: 'Your focus workspace is ready with local mocked data.',
    actionLabel: 'Dismiss',
  },
]

export const workspaceData: WorkspaceData = {
  user: userProfile,
  stats: focusStats,
  tags,
  focusEntries,
  preference,
  space,
  liveBackground,
  spotifyTrack,
  themes,
  ambienceChannels,
  musicTracks,
  todoItems,
  journalEntries,
  toasts,
}
