import { generateHorses, generateRaceSchedule, calculateRaceResult } from '../../src/utils/raceLogic'
import { HORSE_NAMES, HORSE_COLORS } from '../../src/constants/horses'

describe('raceLogic', () => {
  describe('generateHorses', () => {
    it('should generate exactly 20 horses', () => {
      const horses = generateHorses()
      expect(horses).toHaveLength(20)
    })

    it('should assign unique colors to each horse', () => {
      const horses = generateHorses()
      const colors = horses.map(h => h.color)
      const uniqueColors = new Set(colors)
      expect(uniqueColors.size).toBe(20)
    })

    it('should assign colors from HORSE_COLORS array', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(HORSE_COLORS).toContain(horse.color)
      })
    })

    it('should assign names from HORSE_NAMES array', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(HORSE_NAMES).toContain(horse.name)
      })
    })

    it('should assign condition scores between 1 and 100', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(horse.condition).toBeGreaterThanOrEqual(1)
        expect(horse.condition).toBeLessThanOrEqual(100)
      })
    })

    it('should assign sequential IDs starting from 1', () => {
      const horses = generateHorses()
      horses.forEach((horse, index) => {
        expect(horse.id).toBe(index + 1)
      })
    })

    it('should have all required properties', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(horse).toHaveProperty('id')
        expect(horse).toHaveProperty('name')
        expect(horse).toHaveProperty('condition')
        expect(horse).toHaveProperty('color')
      })
    })
  })

  describe('generateRaceSchedule', () => {
    let horses

    beforeEach(() => {
      horses = generateHorses()
    })

    it('should generate exactly 6 rounds', () => {
      const schedule = generateRaceSchedule(horses)
      expect(schedule).toHaveLength(6)
    })

    it('should have correct distances for each round', () => {
      const schedule = generateRaceSchedule(horses)
      const expectedDistances = [1200, 1400, 1600, 1800, 2000, 2200]
      
      schedule.forEach((round, index) => {
        expect(round.distance).toBe(expectedDistances[index])
      })
    })

    it('should have round numbers from 1 to 6', () => {
      const schedule = generateRaceSchedule(horses)
      schedule.forEach((round, index) => {
        expect(round.roundNumber).toBe(index + 1)
      })
    })

    it('should select 10 horses for each round', () => {
      const schedule = generateRaceSchedule(horses)
      schedule.forEach(round => {
        expect(round.horses).toHaveLength(10)
      })
    })

    it('should select horses from the provided horses array', () => {
      const schedule = generateRaceSchedule(horses)
      const horseIds = new Set(horses.map(h => h.id))
      
      schedule.forEach(round => {
        round.horses.forEach(horse => {
          expect(horseIds.has(horse.id)).toBe(true)
        })
      })
    })

    it('should have all required properties for each round', () => {
      const schedule = generateRaceSchedule(horses)
      schedule.forEach(round => {
        expect(round).toHaveProperty('roundNumber')
        expect(round).toHaveProperty('distance')
        expect(round).toHaveProperty('horses')
        expect(Array.isArray(round.horses)).toBe(true)
      })
    })
  })

  describe('calculateRaceResult', () => {
    let round, horseSpeeds

    beforeEach(() => {
      const horses = generateHorses().slice(0, 10)
      round = {
        roundNumber: 1,
        distance: 1200,
        horses: horses
      }
      
      // Create mock speeds (normalized, fastest = 1.0)
      horseSpeeds = {}
      horses.forEach((horse, index) => {
        // Decreasing speeds to ensure proper ordering
        horseSpeeds[horse.id] = 1.0 - (index * 0.05)
      })
    })

    it('should return results with correct structure', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      expect(result).toHaveProperty('roundNumber')
      expect(result).toHaveProperty('distance')
      expect(result).toHaveProperty('results')
      expect(Array.isArray(result.results)).toBe(true)
    })

    it('should return correct round number and distance', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      expect(result.roundNumber).toBe(round.roundNumber)
      expect(result.distance).toBe(round.distance)
    })

    it('should return results for all horses', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      expect(result.results).toHaveLength(round.horses.length)
    })

    it('should sort results by finish time (ascending)', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      for (let i = 0; i < result.results.length - 1; i++) {
        expect(result.results[i].finishTime).toBeLessThanOrEqual(
          result.results[i + 1].finishTime
        )
      }
    })

    it('should assign positions correctly (1, 2, 3, ...)', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      result.results.forEach((entry, index) => {
        expect(entry.position).toBe(index + 1)
      })
    })

    it('should have all required properties in result entries', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      result.results.forEach(entry => {
        expect(entry).toHaveProperty('position')
        expect(entry).toHaveProperty('name')
        expect(entry).toHaveProperty('condition')
        expect(entry).toHaveProperty('color')
        expect(entry).toHaveProperty('finishTime')
      })
    })

    it('should calculate finish time correctly (distance / speed)', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      result.results.forEach(entry => {
        // Find the horse by matching name in the original round
        const horse = round.horses.find(h => h.name === entry.name)
        expect(horse).toBeDefined()
        
        const speed = horseSpeeds[horse.id]
        expect(speed).toBeDefined()
        expect(speed).toBeGreaterThan(0)
        
        // Calculate expected time: distance / speed
        const expectedTime = round.distance / speed
        
        // Allow for small floating point differences
        expect(entry.finishTime).toBeCloseTo(expectedTime, 2)
      })
    })

    it('should assign position 1 to the fastest horse', () => {
      const result = calculateRaceResult(round, horseSpeeds)
      
      // Find the horse with speed = 1.0 (fastest)
      const fastestHorseId = Object.keys(horseSpeeds).find(
        id => horseSpeeds[id] === 1.0
      )
      const fastestHorse = round.horses.find(h => h.id === parseInt(fastestHorseId))
      
      const winner = result.results.find(r => r.name === fastestHorse.name)
      expect(winner.position).toBe(1)
    })

    it('should handle missing speeds by using 0', () => {
      const incompleteSpeeds = { [round.horses[0].id]: 1.0 }
      const result = calculateRaceResult(round, incompleteSpeeds)
      
      // Horse with missing speed should have very high finish time
      const horseWithoutSpeed = result.results.find(
        r => r.name === round.horses[1].name
      )
      expect(horseWithoutSpeed.finishTime).toBe(Infinity)
    })
  })
})

