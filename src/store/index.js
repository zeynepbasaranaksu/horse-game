import { createStore } from 'vuex'
import { generateHorses, generateRaceSchedule, calculateRaceResult } from '../utils/raceLogic'

const storeConfig = {
  state: {
    horses: [],
    raceSchedule: [],
    currentRound: null,
    currentRoundIndex: -1,
    isRacing: false,
    isPaused: false,
    raceResults: [],
    horsePositions: {}, 
    roundProgress: null 
  },
  
  mutations: {
    SET_HORSES(state, horses) {
      state.horses = horses
    },
    
    SET_RACE_SCHEDULE(state, schedule) {
      state.raceSchedule = schedule
      state.raceResults = []
      state.currentRoundIndex = -1
      state.currentRound = null
    },
    
    SET_CURRENT_ROUND(state, round) {
      state.currentRound = round
    },
    
    SET_CURRENT_ROUND_INDEX(state, index) {
      state.currentRoundIndex = index
    },
    
    SET_IS_RACING(state, value) {
      state.isRacing = value
    },
    
    SET_IS_PAUSED(state, value) {
      state.isPaused = value
    },
    
    ADD_RACE_RESULT(state, result) {
      state.raceResults.push(result)
    },
    
    SET_HORSE_POSITIONS(state, positions) {
      state.horsePositions = positions
    },
    
    RESET_RACE(state) {
      state.currentRound = null
      state.currentRoundIndex = -1
      state.isRacing = false
      state.isPaused = false
      state.horsePositions = {}
      state.roundProgress = null
    },
    
    SET_ROUND_PROGRESS(state, progress) {
      state.roundProgress = progress
    }
  },
  
  actions: {
    generateHorses({ commit }) {
      const horses = generateHorses()
      commit('SET_HORSES', horses)
    },
    
    generateProgram({ commit, state }) {
      if (state.horses.length === 0) {
        commit('SET_HORSES', generateHorses())
      }
      const schedule = generateRaceSchedule(state.horses)
      commit('SET_RACE_SCHEDULE', schedule)
      commit('RESET_RACE')
    },
    
    async startRace({ commit, state, dispatch }) {
      if (state.raceSchedule.length === 0) {
        return
      }
      
      commit('SET_IS_RACING', true)
      commit('SET_IS_PAUSED', false)
      
      let startIndex = state.currentRoundIndex >= 0 ? state.currentRoundIndex : 0
      
      for (let i = startIndex; i < state.raceSchedule.length; i++) {
        if (state.isPaused) {
          break
        }
        
        const round = state.raceSchedule[i]
        commit('SET_CURRENT_ROUND', round)
        commit('SET_CURRENT_ROUND_INDEX', i)
        
        const horseSpeeds = await dispatch('runRound', round)
        
        if (state.isPaused) {
          break
        }
        
        if (horseSpeeds) {
          const result = calculateRaceResult(round, horseSpeeds)
          commit('ADD_RACE_RESULT', result)
        } else {
          break
        }
      }
      
      if (!state.isPaused) {
        commit('SET_IS_RACING', false)
      }
    },
    
    async runRound({ commit, state }, round) {
      let updateCount = 0
      let normalizedSpeeds = {}
      let totalUpdates = 0
      
      if (state.roundProgress && state.roundProgress.roundNumber === round.roundNumber) {
        updateCount = state.roundProgress.updateCount
        normalizedSpeeds = state.roundProgress.normalizedSpeeds
        totalUpdates = state.roundProgress.totalUpdates
      } else {
        const positions = {}
        const horseSpeeds = {}
        round.horses.forEach((horse) => {
          positions[horse.id] = 0
          const baseSpeed = horse.condition / 100
          const randomFactor = 0.8 + Math.random() * 0.4 // 0.8 to 1.2 (reduced variation)
          horseSpeeds[horse.id] = baseSpeed * randomFactor
        })
        
        const maxSpeed = Math.max(...Object.values(horseSpeeds))
        const minSpeed = Math.min(...Object.values(horseSpeeds))
        const baseFinishTime = 8 // Base finish time in seconds for fastest horse
        const maxFinishTime = 14 // Maximum finish time in seconds (cap for slowest)
        
        const finishTimes = {}
        Object.keys(horseSpeeds).forEach(horseId => {
          const speed = horseSpeeds[horseId]
          const speedRange = maxSpeed - minSpeed
          const normalizedSpeed = speedRange > 0 
            ? (speed - minSpeed) / speedRange 
            : 1
          
          const timeRange = maxFinishTime - baseFinishTime
          const speedCurve = Math.pow(normalizedSpeed, 0.7)
          const finishTime = baseFinishTime + (timeRange * (1 - speedCurve))
          
          finishTimes[horseId] = finishTime
          normalizedSpeeds[`${horseId}_finishTime`] = finishTimes[horseId]
        })
        
        Object.keys(horseSpeeds).forEach(horseId => {
          normalizedSpeeds[horseId] = horseSpeeds[horseId] / maxSpeed
        })
        
        const slowestFinishTime = Math.max(...Object.values(finishTimes))
        
        commit('SET_HORSE_POSITIONS', positions)
        
        const raceDuration = (slowestFinishTime + 1) * 1000 // Convert to milliseconds
        const updateInterval = 100 // Update every 100ms (smoother)
        totalUpdates = Math.ceil(raceDuration / updateInterval)
      }
      
      const updateInterval = 100
      
      return new Promise((resolve) => {
        let interval = null
        
        const runAnimation = () => {
          interval = setInterval(() => {
            if (state.isPaused) {
              commit('SET_ROUND_PROGRESS', {
                roundNumber: round.roundNumber,
                updateCount,
                normalizedSpeeds,
                totalUpdates
              })
              clearInterval(interval)
              interval = null
              resolve(null) 
              return
            }
            
            updateCount++
            const currentTime = (updateCount * updateInterval) / 1000 
            
            const newPositions = {}
            let allFinished = true
            
            round.horses.forEach((horse) => {
              const finishTime = normalizedSpeeds[`${horse.id}_finishTime`]
         
              if (currentTime >= finishTime) {
                newPositions[horse.id] = 100
              } else {
                const progress = currentTime / finishTime
                const easedProgress = progress < 0.5 
                  ? 2 * progress * progress 
                  : 1 - Math.pow(-2 * progress + 2, 2) / 2
                newPositions[horse.id] = Math.min(easedProgress * 100, 100)
                allFinished = false
              }
            })
            
            commit('SET_HORSE_POSITIONS', newPositions)
            
            if (allFinished) {
              const finalPositions = {}
              round.horses.forEach((horse) => {
                finalPositions[horse.id] = 100
              })
              commit('SET_HORSE_POSITIONS', finalPositions)
              commit('SET_ROUND_PROGRESS', null) 
              clearInterval(interval)
              resolve(normalizedSpeeds)
            } else if (updateCount >= totalUpdates * 1.5) {
              const finalPositions = {}
              round.horses.forEach((horse) => {
                finalPositions[horse.id] = 100
              })
              commit('SET_HORSE_POSITIONS', finalPositions)
              commit('SET_ROUND_PROGRESS', null)
              clearInterval(interval)
              resolve(normalizedSpeeds)
            }
          }, updateInterval)
        }
        
        runAnimation()
      })
    },
    
    pauseRace({ commit, state }) {
      if (state.isRacing) {
        commit('SET_IS_PAUSED', true)
      }
    },
    
    resumeRace({ commit, dispatch, state }) {
      if (state.isPaused) {
        commit('SET_IS_PAUSED', false)
        dispatch('startRace')
      }
    },
    
    toggleRace({ dispatch, state }) {
      if (!state.isRacing && !state.isPaused) {
        dispatch('startRace')
      } else if (state.isPaused) {
        dispatch('resumeRace')
      } else {
        dispatch('pauseRace')
      }
    }
  },
  
  getters: {
    horses: (state) => state.horses,
    raceSchedule: (state) => state.raceSchedule,
    currentRound: (state) => state.currentRound,
    isRacing: (state) => state.isRacing,
    isPaused: (state) => state.isPaused,
    raceResults: (state) => state.raceResults,
    horsePositions: (state) => state.horsePositions,
    canStartRace: (state) => state.raceSchedule.length > 0 && !state.isRacing
  }
}

export default createStore(storeConfig)
export { storeConfig }

