import { http, HttpResponse } from 'msw'
import {
  focusEntries,
  focusStats,
  journalEntries,
  liveBackground,
  musicTracks,
  preference,
  space,
  tags,
  todoItems,
  userProfile,
} from '../fixtures/appData'

export const handlers = [
  http.get('/dev/User', () => HttpResponse.json(userProfile)),
  http.get('/dev/Stats', () => HttpResponse.json(focusStats)),
  http.get('/dev/Tag', () => HttpResponse.json(tags)),
  http.get('/dev/FocusStats', () => HttpResponse.json(focusStats)),
  http.get('/dev/FocusEntry', () => HttpResponse.json(focusEntries)),
  http.get('/dev/Pref', () => HttpResponse.json(preference)),
  http.get('/dev/Space', () => HttpResponse.json(space)),
  http.get('/dev/LiveBg', () => HttpResponse.json(liveBackground)),
  http.get('/dev/Todo', () => HttpResponse.json(todoItems)),
  http.get('/dev/Music', () => HttpResponse.json(musicTracks)),
  http.get('/dev/EmoScore', () => HttpResponse.json({ scores: [] })),
  http.get('/dev/EmoJournal', () => HttpResponse.json(journalEntries)),
  http.get('/dev/NotifSeenState', () => HttpResponse.json({ seen: true })),
  http.get('/dev/s3', () => HttpResponse.json({ assets: [] })),
  http.post('/g/collect', () => new HttpResponse(null, { status: 204 })),
  http.post('/gabo-receiver-service/public/v3/events', () =>
    HttpResponse.json({ errors: [] }),
  ),
]
