import { createStore } from 'vuex'
import { generateHorses, generateRaceSchedule } from '../../src/utils/raceLogic'
import { storeConfig } from '../../src/store/index'

describe('Vuex Store', () => {
  let store

  beforeEach(() => {
    // Create a fresh store instance for each test
    store = createStore(storeConfig)
  })

  describe('Initial State', () => {
    it('should initialize with empty horses array', () => {
      expect(store.state.horses).toEqual([])
    })

    it('should initialize with empty race schedule', () => {
      expect(store.state.raceSchedule).toEqual([])
    })

    it('should initialize with isRacing as false', () => {
      expect(store.state.isRacing).toBe(false)
    })

    it('should initialize with isPaused as false', () => {
      expect(store.state.isPaused).toBe(false)
    })

    it('should initialize with empty race results', () => {
      expect(store.state.raceResults).toEqual([])
    })
  })

  describe('generateHorses action', () => {
    it('should generate 20 horses', async () => {
      await store.dispatch('generateHorses')
      expect(store.state.horses).toHaveLength(20)
    })

    it('should generate horses with unique colors', async () => {
      await store.dispatch('generateHorses')
      const colors = store.state.horses.map(h => h.color)
      const uniqueColors = new Set(colors)
      expect(uniqueColors.size).toBe(20)
    })
  })

  describe('generateProgram action', () => {
    beforeEach(async () => {
      await store.dispatch('generateHorses')
    })

    it('should generate race schedule with 6 rounds', async () => {
      await store.dispatch('generateProgram')
      expect(store.state.raceSchedule).toHaveLength(6)
    })

    it('should reset race state when generating program', async () => {
      store.state.isRacing = true
      store.state.currentRoundIndex = 2
      
      await store.dispatch('generateProgram')
      
      expect(store.state.isRacing).toBe(false)
      expect(store.state.currentRoundIndex).toBe(-1)
      expect(store.state.raceResults).toEqual([])
    })

    it('should auto-generate horses if none exist', async () => {
      store.state.horses = []
      await store.dispatch('generateProgram')
      
      expect(store.state.horses).toHaveLength(20)
      expect(store.state.raceSchedule).toHaveLength(6)
    })
  })

  describe('Mutations', () => {
    it('SET_HORSES should update horses state', () => {
      const horses = generateHorses()
      store.commit('SET_HORSES', horses)
      expect(store.state.horses).toEqual(horses)
    })

    it('SET_RACE_SCHEDULE should update schedule and reset race', () => {
      const schedule = [{ roundNumber: 1, distance: 1200, horses: [] }]
      store.commit('SET_RACE_SCHEDULE', schedule)
      
      expect(store.state.raceSchedule).toEqual(schedule)
      expect(store.state.raceResults).toEqual([])
      expect(store.state.currentRoundIndex).toBe(-1)
    })

    it('SET_IS_RACING should update isRacing state', () => {
      store.commit('SET_IS_RACING', true)
      expect(store.state.isRacing).toBe(true)
      
      store.commit('SET_IS_RACING', false)
      expect(store.state.isRacing).toBe(false)
    })

    it('SET_IS_PAUSED should update isPaused state', () => {
      store.commit('SET_IS_PAUSED', true)
      expect(store.state.isPaused).toBe(true)
    })

    it('ADD_RACE_RESULT should add result to raceResults', () => {
      const result = { roundNumber: 1, distance: 1200, results: [] }
      store.commit('ADD_RACE_RESULT', result)
      
      expect(store.state.raceResults).toHaveLength(1)
      expect(store.state.raceResults[0]).toEqual(result)
    })

    it('SET_HORSE_POSITIONS should update horse positions', () => {
      const positions = { 1: 50, 2: 75 }
      store.commit('SET_HORSE_POSITIONS', positions)
      
      expect(store.state.horsePositions).toEqual(positions)
    })

    it('RESET_RACE should reset all race-related state', () => {
      store.state.currentRound = { roundNumber: 1 }
      store.state.currentRoundIndex = 2
      store.state.isRacing = true
      store.state.isPaused = true
      store.state.horsePositions = { 1: 50 }
      
      store.commit('RESET_RACE')
      
      expect(store.state.currentRound).toBe(null)
      expect(store.state.currentRoundIndex).toBe(-1)
      expect(store.state.isRacing).toBe(false)
      expect(store.state.isPaused).toBe(false)
      expect(store.state.horsePositions).toEqual({})
    })
  })

  describe('Getters', () => {
    beforeEach(async () => {
      await store.dispatch('generateHorses')
      await store.dispatch('generateProgram')
    })

    it('horses getter should return horses', () => {
      expect(store.getters.horses).toEqual(store.state.horses)
    })

    it('raceSchedule getter should return schedule', () => {
      expect(store.getters.raceSchedule).toEqual(store.state.raceSchedule)
    })

    it('canStartRace should be true when schedule exists and not racing', () => {
      expect(store.getters.canStartRace).toBe(true)
    })

    it('canStartRace should be false when racing', () => {
      store.state.isRacing = true
      expect(store.getters.canStartRace).toBe(false)
    })

    it('canStartRace should be false when no schedule', () => {
      store.state.raceSchedule = []
      expect(store.getters.canStartRace).toBe(false)
    })
  })

  describe('pauseRace and resumeRace actions', () => {
    beforeEach(async () => {
      await store.dispatch('generateHorses')
      await store.dispatch('generateProgram')
    })

    it('pauseRace should set isPaused to true when racing', () => {
      store.state.isRacing = true
      store.dispatch('pauseRace')
      
      expect(store.state.isPaused).toBe(true)
    })

    it('pauseRace should not change state when not racing', () => {
      store.state.isRacing = false
      const wasPaused = store.state.isPaused
      
      store.dispatch('pauseRace')
      
      expect(store.state.isPaused).toBe(wasPaused)
    })
  })
})

