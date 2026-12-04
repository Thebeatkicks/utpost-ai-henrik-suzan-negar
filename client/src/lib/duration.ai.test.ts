import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  it('ger noll minuter för en guide utan längd', () => {
    expect(walkingMinutes(0, 'lätt')).toBe(0)
  })

  it('räknar 15 minuter per kilometer för en lätt guide', () => {
    expect(walkingMinutes(4, 'lätt')).toBe(60)
  })

  it('ger en medelsvår guide en fjärdedel längre gångtid än en lätt', () => {
    expect(walkingMinutes(4, 'medel')).toBe(75)
  })

  it('ger en svår guide hälften längre gångtid än en lätt', () => {
    expect(walkingMinutes(4, 'svår')).toBe(90)
  })

  it('behandlar en okänd svårighetsgrad som lätt', () => {
    expect(walkingMinutes(4, 'okänd')).toBe(60)
  })

  it('lägger till paus även för en guide på exakt 15 km', () => {
    expect(walkingMinutes(15, 'lätt')).toBe(255)
  })

  it('lägger till paus och avrundar uppåt strax över 15 km', () => {
    expect(walkingMinutes(15.1, 'lätt')).toBe(270)
  })

  it('lägger till 30 minuters paus för en lång guide', () => {
    expect(walkingMinutes(16, 'lätt')).toBe(270)
  })

  it('lägger pausen ovanpå den svårighetsjusterade tiden', () => {
    expect(walkingMinutes(20, 'svår')).toBe(480)
  })

  it('avrundar alltid till hela kvartar', () => {
    for (const km of [0.3, 1, 2.7, 9.9, 15.1, 23.4]) {
      for (const difficulty of ['lätt', 'medel', 'svår']) {
        expect(walkingMinutes(km, difficulty) % 15).toBe(0)
      }
    }
  })

  it('avrundar uppåt även när tiden ligger nära föregående kvart', () => {
    expect(walkingMinutes(1, 'medel')).toBe(30)
  })

  it('avrundar uppåt när tiden ligger över en halv kvart över hel kvart', () => {
    expect(walkingMinutes(1.5, 'medel')).toBe(30)
  })

  it('avrundar uppåt när tiden ligger exakt mitt emellan två kvartar', () => {
    expect(walkingMinutes(1.5, 'lätt')).toBe(30)
    expect(walkingMinutes(0.5, 'lätt')).toBe(15)
  })
})

describe('formatDuration', () => {
  it('visar noll minuter som "0 min"', () => {
    expect(formatDuration(0)).toBe('0 min')
  })

  it('visar tider under en timme enbart i minuter', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('visar 59 minuter utan timmar', () => {
    expect(formatDuration(59)).toBe('59 min')
  })

  it('visar exakt en timme utan minuter', () => {
    expect(formatDuration(60)).toBe('1 h')
  })

  it('visar en timme och en minut med båda delarna', () => {
    expect(formatDuration(61)).toBe('1 h 1 min')
  })

  it('visar timmar och minuter tillsammans', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar jämna timmar utan minuter', () => {
    expect(formatDuration(180)).toBe('3 h')
  })
})
