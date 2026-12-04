import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  describe('exemplen i specifikationen', () => {
    it('10 km lätt tar 2 h 30 min', () => {
      expect(walkingMinutes(10, 'lätt')).toBe(150)
    })

    it('7 km medel tar 2 h 15 min', () => {
      expect(walkingMinutes(7, 'medel')).toBe(135)
    })

    it('9 km medel tar 3 h', () => {
      expect(walkingMinutes(9, 'medel')).toBe(180)
    })

    it('15 km lätt tar 4 h 15 min inklusive rast', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
    })

    it('20 km svår tar 8 h inklusive rast', () => {
      expect(walkingMinutes(20, 'svår')).toBe(480)
    })
  })

  describe('grundtempo', () => {
    it('en kilometer lätt tar en kvart', () => {
      expect(walkingMinutes(1, 'lätt')).toBe(15)
    })

    it('noll kilometer ger noll minuter', () => {
      expect(walkingMinutes(0, 'lätt')).toBe(0)
    })
  })

  describe('svårighetsgrad', () => {
    it('svår väger 1,5 gånger lätt', () => {
      expect(walkingMinutes(10, 'svår')).toBe(225)
    })

    it('medel väger 1,25 gånger lätt', () => {
      expect(walkingMinutes(12, 'medel')).toBe(225)
    })

    it('saknad svårighetsgrad räknas som lätt', () => {
      expect(walkingMinutes(10, '')).toBe(walkingMinutes(10, 'lätt'))
    })

    it('okänd svårighetsgrad räknas som lätt', () => {
      expect(walkingMinutes(10, 'extrem')).toBe(walkingMinutes(10, 'lätt'))
    })

    it('odefinierad svårighetsgrad räknas som lätt', () => {
      expect(walkingMinutes(10, undefined as unknown as string)).toBe(150)
    })
  })

  describe('rast', () => {
    it('en guide på exakt 15 km får rast', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
    })

    it('en guide strax under 15 km får ingen rast', () => {
      expect(walkingMinutes(14.9, 'lätt')).toBe(225)
    })

    it('en guide på 14 km får ingen rast', () => {
      expect(walkingMinutes(14, 'lätt')).toBe(210)
    })

    it('en guide längre än 15 km får rast', () => {
      expect(walkingMinutes(16, 'lätt')).toBe(270)
    })

    it('rasten läggs till efter att svårighetsgraden räknats in', () => {
      // 16 × 15 × 1,25 = 300, plus 30 = 330
      expect(walkingMinutes(16, 'medel')).toBe(330)
    })

    it('15 km medel får rast efter faktorn och avrundas uppåt', () => {
      // 15 × 15 × 1,25 = 281,25, plus 30 = 311,25, uppåt till 315
      expect(walkingMinutes(15, 'medel')).toBe(315)
    })

    it('15 km svår får rast efter faktorn och avrundas uppåt', () => {
      // 15 × 15 × 1,5 = 337,5, plus 30 = 367,5, uppåt till 375
      expect(walkingMinutes(15, 'svår')).toBe(375)
    })
  })

  describe('avrundning', () => {
    it('tid som redan är en hel kvart avrundas inte', () => {
      expect(walkingMinutes(10, 'lätt')).toBe(150)
    })

    it('en minut över en hel kvart avrundas uppåt till nästa kvart', () => {
      // 8,2 × 15 = 123 min, alltså 2 h 3 min, ska stå som 2 h 15 min
      expect(walkingMinutes(8.2, 'lätt')).toBe(135)
    })

    it('en kort bit över en kvart avrundas uppåt, inte till närmaste', () => {
      // 7 × 15 × 1,25 = 131,25 min ligger närmare 135 men ska ändå uppåt
      // 6,2 × 15 = 93 min ligger närmare 90 men ska uppåt till 105
      expect(walkingMinutes(6.2, 'lätt')).toBe(105)
    })

    it('en mycket kort tur avrundas uppåt till en kvart', () => {
      // 0,1 × 15 = 1,5 min
      expect(walkingMinutes(0.1, 'lätt')).toBe(15)
    })

    it('resultatet är alltid en hel kvart', () => {
      for (const km of [0.5, 3.3, 7.7, 11.1, 14.9, 15, 18.4, 25]) {
        for (const d of ['lätt', 'medel', 'svår']) {
          expect(walkingMinutes(km, d) % 15).toBe(0)
        }
      }
    })

    it('resultatet är aldrig kortare än den exakta tiden', () => {
      for (const km of [0.5, 3.3, 7.7, 11.1, 14.9, 15, 18.4, 25]) {
        const exact = km * 15
        expect(walkingMinutes(km, 'lätt')).toBeGreaterThanOrEqual(exact)
      }
    })
  })
})

describe('formatDuration', () => {
  it('visar timmar och minuter', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar en kvart över hel timme', () => {
    expect(formatDuration(135)).toBe('2 h 15 min')
  })

  it('visar bara timmar när minuterna är noll', () => {
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar 4 h 15 min för 255 minuter', () => {
    expect(formatDuration(255)).toBe('4 h 15 min')
  })

  it('visar 8 h för 480 minuter', () => {
    expect(formatDuration(480)).toBe('8 h')
  })
})
