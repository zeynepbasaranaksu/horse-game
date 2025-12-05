import { HORSE_NAMES, HORSE_COLORS } from '../constants/horses'

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateHorses() {
  const horses = []
  const availableColors = [...HORSE_COLORS].sort(() => Math.random() - 0.5)
  
  for (let i = 0; i < 20; i++) {
    const color = availableColors[i]
    const name = HORSE_NAMES[randomInt(0, HORSE_NAMES.length - 1)]
    const condition = randomInt(1, 100)
    
    horses.push({
      id: i + 1,
      name,
      condition,
      color
    })
  }
  
  return horses
}


export function generateRaceSchedule(horses) {
  const distances = [1200, 1400, 1600, 1800, 2000, 2200]
  const schedule = []
  
  for (let round = 0; round < 6; round++) {
    // Select 10 random horses
    const shuffled = [...horses].sort(() => Math.random() - 0.5)
    const selectedHorses = shuffled.slice(0, 10)
    
    schedule.push({
      roundNumber: round + 1,
      distance: distances[round],
      horses: selectedHorses
    })
  }
  
  return schedule
}


export function calculateRaceResult(round, horseSpeeds) {
  const { horses } = round
  
  const results = horses.map(horse => {
    const finishTimeKey = `${horse.id}_finishTime`
    let finishTime = horseSpeeds[finishTimeKey]
    
    if (!finishTime || finishTime === undefined || isNaN(finishTime)) {
      const speed = horseSpeeds[horse.id] || 0.1 
      const speedValues = horses
        .map(h => horseSpeeds[h.id])
        .filter(v => v !== undefined && typeof v === 'number' && v <= 1)
      const maxSpeed = speedValues.length > 0 ? Math.max(...speedValues) : 1
      finishTime = 10 * (maxSpeed / speed)
    }
    
    return {
      ...horse,
      finishTime: finishTime,
      speed: horseSpeeds[horse.id]
    }
  })
  
  results.sort((a, b) => a.finishTime - b.finishTime)
  
  results.forEach((result, index) => {
    result.position = index + 1
  })
  
  return {
    roundNumber: round.roundNumber,
    distance: round.distance,
    results: results.map(r => ({
      position: r.position,
      name: r.name,
      condition: r.condition,
      color: r.color,
      finishTime: r.finishTime
    }))
  }
}

