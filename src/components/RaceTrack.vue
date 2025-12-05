<template>
  <div class="race-track-container">
    <div class="track-area">
      <div class="lane-numbers">
        <div 
          v-for="lane in 10" 
          :key="lane" 
          class="lane-number"
        >
          {{ lane }}
        </div>
      </div>
      <div class="track">
        <div 
          v-for="(lane, index) in lanes" 
          :key="index" 
          class="lane"
        >
          <div 
            v-if="lane.horse"
            class="horse"
            :style="getHorseStyle(lane.position)"
          >
            <svg 
              class="horse-icon"
              :fill="getColorValue(lane.horse.color)"
              viewBox="0 0 15 15"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10 1C9.73478 1 9.48043 1.10536 9.29289 1.29289C9.10536 1.48043 9 1.73478 9 2C9 2.26522 9.10536 2.51957 9.29289 2.70711C9.48043 2.89464 9.73478 3 10 3C10.2652 3 10.5196 2.89464 10.7071 2.70711C10.8946 2.51957 11 2.26522 11 2C11 1.73478 10.8946 1.48043 10.7071 1.29289C10.5196 1.10536 10.2652 1 10 1ZM5.5 3C5.25 3 4.5 3 5 3.75L6.25 6H4.5C4.223 6.003 3.983 6.1 3.75 6.25C2.944 5.121 2.242 5.552 1.51 6C1.107 6.247 0.694 6.499 0.25 6.5C0.184332 6.50201 0.121902 6.52899 0.0754461 6.57545C0.0289898 6.6219 0.00200653 6.68433 0 6.75C0.00200653 6.81567 0.0289898 6.8781 0.0754461 6.92455C0.121902 6.97101 0.184332 6.99799 0.25 7C0.626 7.02 1.057 6.907 1.488 6.793C2.144 6.62 2.798 6.448 3.254 6.75C3.16 6.937 3 7.5 3 8L2.998 9.51C2.792 9.714 2.619 9.633 2.443 9.55C2.303 9.485 2.16 9.42 2 9.5L1 12.45C1 12.7 1.393 12.752 1.5 12.5L2.25 10.744C2.998 10.744 4.5 10 5 9L9 10L11.5 12.5C11.697 12.697 12.12 12.362 11.96 12.115L10 9L12 6.5C12.248 7 12.495 7 12.986 7H13L13.6 7.75C13.988 8.235 14.82 7.743 14.5 7.25L12.834 4.79L13 4.5C13.062 4.313 12.637 3.924 12.5 4L10.5 5.5L8.89 3.187C8.84314 3.12862 8.78377 3.08151 8.71627 3.04915C8.64877 3.01678 8.57486 2.99999 8.5 3H5.5ZM9 5.25L9.5 6L6.777 7.916C6.72243 7.95469 6.66065 7.98204 6.59532 7.99643C6.52999 8.01081 6.46244 8.01194 6.39666 7.99975C6.33089 7.98756 6.26823 7.96229 6.2124 7.92545C6.15656 7.8886 6.10869 7.84093 6.07162 7.78525C6.03454 7.72957 6.00901 7.66701 5.99655 7.60129C5.98409 7.53556 5.98494 7.46801 5.99905 7.40262C6.01317 7.33723 6.04026 7.27534 6.07873 7.22061C6.1172 7.16588 6.16626 7.11943 6.223 7.084L9 5.25Z"/>
            </svg>
            <span class="horse-name">{{ lane.horse.name }}</span>
          </div>
        </div>
        <div class="finish-line"></div>
      </div>
    </div>
    <div class="track-footer">
      <span class="lap-info" v-if="currentRound">
        {{ currentRound.roundNumber }}. Round - {{ currentRound.distance }}m
      </span>
      <span class="finish-label">FINISH</span>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'RaceTrack',
  computed: {
    ...mapGetters(['currentRound', 'horsePositions']),
    lanes() {
      if (!this.currentRound) {
        return Array(10).fill(null).map(() => ({ horse: null, position: 0 }))
      }
      
      const lanes = Array(10).fill(null).map(() => ({ horse: null, position: 0 }))
      
      this.currentRound.horses.forEach((horse, index) => {
        if (index < 10) {
          lanes[index] = {
            horse,
            position: this.horsePositions[horse.id] || 0
          }
        }
      })
      
      return lanes
    }
  },
  methods: {
    getHorseStyle(position) {
      const clampedPosition = Math.min(position, 100)
      const leftPercent = clampedPosition
      const leftOffset = (clampedPosition / 100) * 50
      return {
        left: `calc(${leftPercent}% - ${leftOffset}px)`
      }
    },
    getColorValue(colorName) {
      const colorMap = {
        'Red': '#ff4444',
        'Blue': '#4444ff',
        'Yellow': '#ffdd44',
        'Green': '#44ff44',
        'Purple': '#aa44ff',
        'Orange': '#ff8844',
        'Pink': '#ff88cc',
        'Cyan': '#44ffff',
        'Magenta': '#ff44ff',
        'Lime': '#88ff44',
        'Teal': '#44ffaa',
        'Navy': '#2244aa',
        'Maroon': '#aa2222',
        'Olive': '#88aa22',
        'Aqua': '#44aaff',
        'Silver': '#aaaaaa',
        'Gold': '#ffaa22',
        'Coral': '#ff6666',
        'Indigo': '#6622ff',
        'Violet': '#aa22ff'
      }
      return colorMap[colorName] || '#333333'
    }
  }
}
</script>

<style scoped>
.race-track-container {
  flex: 1;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.track-area {
  flex: 1;
  display: flex;
  background-color: #e8e8e8;
  position: relative;
  min-height: 500px;
}

.lane-numbers {
  width: 50px;
  background-color: #5a9d6e;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 10px 0;
}

.lane-number {
  text-align: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
  padding: 20px 0;
}

.track {
  flex: 1;
  position: relative;
  padding: 10px 0px 10px 10px;
  box-sizing: border-box;
}

.lane {
  height: 70px;
  border-bottom: 2px dashed #999;
  position: relative;
  margin-bottom: 5px;
}

.lane:last-child {
  border-bottom: none;
}

.horse {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: left 0.2s ease-out;
  top: 2px;
  width: 50px;
  left: 0;
}

.horse-icon {
  width: 50px;
  height: 50px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.horse-name {
  color: #333;
  font-size: 9px;
  font-weight: bold;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 60px;
  margin-top: 2px;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 1px 4px;
  border-radius: 3px;
}

.finish-line {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: #c73d52;
  z-index: 5;
}

.track-footer {
  padding: 15px 20px;
  background-color: #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 2px solid #ddd;
}

.lap-info {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.finish-label {
  font-weight: bold;
  color: #c73d52;
  font-size: 16px;
}

@media (max-width: 1024px) {
  .race-track-container {
    width: 100%;
    min-height: 400px;
  }
  
  .track-area {
    min-height: 400px;
  }
  
  .lane-numbers {
    width: 40px;
  }
  
  .lane-number {
    font-size: 16px;
    padding: 15px 0;
  }
  
  .track {
    padding: 10px 50px 10px 10px;
  }
  
  .horse-icon {
    width: 40px;
    height: 40px;
  }
  
  .horse-name {
    font-size: 8px;
    max-width: 50px;
  }
}

@media (max-width: 768px) {
  .race-track-container {
    min-height: 300px;
  }
  
  .track-area {
    min-height: 300px;
  }
  
  .lane-numbers {
    width: 35px;
  }
  
  .lane-number {
    font-size: 14px;
    padding: 10px 0;
  }
  
  .track {
    padding: 8px 45px 8px 8px;
  }
  
  .lane {
    height: 50px;
  }
  
  .horse {
    width: 40px;
  }
  
  .horse-icon {
    width: 35px;
    height: 35px;
  }
  
  .horse-name {
    font-size: 7px;
    max-width: 40px;
    padding: 1px 3px;
  }
  
  .track-footer {
    padding: 10px 15px;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  
  .lap-info,
  .finish-label {
    font-size: 14px;
  }
}
</style>

