import { HORSE_NAMES, HORSE_COLORS } from '../../src/constants/horses'

describe('Constants', () => {
  describe('HORSE_NAMES', () => {
    it('should be an array', () => {
      expect(Array.isArray(HORSE_NAMES)).toBe(true)
    })

    it('should have at least 20 names', () => {
      expect(HORSE_NAMES.length).toBeGreaterThanOrEqual(20)
    })

    it('should contain only strings', () => {
      HORSE_NAMES.forEach(name => {
        expect(typeof name).toBe('string')
        expect(name.length).toBeGreaterThan(0)
      })
    })
  })

  describe('HORSE_COLORS', () => {
    it('should be an array', () => {
      expect(Array.isArray(HORSE_COLORS)).toBe(true)
    })

    it('should have exactly 20 colors', () => {
      expect(HORSE_COLORS.length).toBe(20)
    })

    it('should contain only strings', () => {
      HORSE_COLORS.forEach(color => {
        expect(typeof color).toBe('string')
        expect(color.length).toBeGreaterThan(0)
      })
    })

    it('should have unique colors', () => {
      const uniqueColors = new Set(HORSE_COLORS)
      expect(uniqueColors.size).toBe(HORSE_COLORS.length)
    })
  })
})

