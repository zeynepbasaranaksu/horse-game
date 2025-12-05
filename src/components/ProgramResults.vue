<template>
  <div class="program-results-container">
    <div class="program-section">
      <div class="section-header program-header">Program</div>
      <div class="section-content">
        <div 
          v-for="round in raceSchedule" 
          :key="`program-${round.roundNumber}`"
          class="round-section"
        >
          <div class="round-title">
            {{ getOrdinal(round.roundNumber) }} Round - {{ round.distance }}m
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="(horse, index) in round.horses" 
                :key="`program-${round.roundNumber}-${horse.id}`"
              >
                <td>{{ index + 1 }}</td>
                <td>{{ horse.name }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
    <div class="results-section">
      <div class="section-header results-header">Results</div>
      <div class="section-content">
        <div 
          v-for="result in raceResults" 
          :key="`result-${result.roundNumber}`"
          class="round-section"
        >
          <div class="round-title">
            {{ getOrdinal(result.roundNumber) }} Round - {{ result.distance }}m
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Name</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="entry in result.results" 
                :key="`result-${result.roundNumber}-${entry.position}`"
              >
                <td>{{ entry.position }}</td>
                <td>{{ entry.name }}</td>
                <td>{{ formatTime(entry.finishTime) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-if="raceResults.length === 0" class="no-results">
          No results yet. Start a race to see results here.
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ProgramResults',
  computed: {
    ...mapGetters(['raceSchedule', 'raceResults'])
  },
  methods: {
    getOrdinal(number) {
      const ordinals = ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH']
      return ordinals[number - 1] || `${number}TH`
    },
    formatTime(seconds) {
      if (!seconds || seconds === Infinity) return '--'
      return `${seconds.toFixed(2)}s`
    }
  }
}
</script>

<style scoped>
.program-results-container {
  width: 400px;
  display: flex;
  gap: 10px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.program-section,
.results-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.section-header {
  padding: 12px;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  color: white;
}

.program-header {
  background-color: #5b9bd5;
}

.results-header {
  background-color: #5a9d6e;
}

.section-content {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  max-height: calc(100vh - 120px);
}

.round-section {
  margin-bottom: 20px;
}

.round-section:last-child {
  margin-bottom: 0;
}

.round-title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 8px;
  color: #333;
  padding: 6px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.results-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.results-table thead {
  background-color: #f9f9f9;
}

.results-table th {
  padding: 8px;
  text-align: left;
  font-weight: 600;
  border-bottom: 1px solid #ddd;
  font-size: 12px;
}

.results-table th:nth-child(3) {
  text-align: right;
}

.results-table td {
  padding: 6px 8px;
  border-bottom: 1px solid #eee;
}

.results-table td:nth-child(3) {
  text-align: right;
  font-family: 'Courier New', monospace;
  font-size: 11px;
}

.results-table tbody tr:hover {
  background-color: #f9f9f9;
}

.no-results {
  padding: 20px;
  text-align: center;
  color: #999;
  font-style: italic;
}

@media (max-width: 1024px) {
  .program-results-container {
    width: 100%;
    flex-direction: column;
    max-height: 600px;
  }
  
  .program-section,
  .results-section {
    max-height: 300px;
  }
  
  .section-content {
    max-height: 250px;
  }
}

@media (max-width: 768px) {
  .program-results-container {
    max-height: 500px;
  }
  
  .program-section,
  .results-section {
    max-height: 250px;
  }
  
  .section-header {
    padding: 10px;
    font-size: 14px;
  }
  
  .section-content {
    padding: 8px;
    max-height: 200px;
  }
  
  .round-title {
    font-size: 12px;
    padding: 5px;
  }
  
  .results-table {
    font-size: 11px;
  }
  
  .results-table th,
  .results-table td {
    padding: 5px;
    font-size: 11px;
  }
  
  .no-results {
    padding: 15px;
    font-size: 12px;
  }
}
</style>

