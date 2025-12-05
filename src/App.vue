<template>
  <div class="app">
    <Header />
    <div class="main-content">
      <HorseList />
      <RaceTrack />
      <ProgramResults />
    </div>
  </div>
</template>

<script>
import Header from './components/Header.vue'
import HorseList from './components/HorseList.vue'
import RaceTrack from './components/RaceTrack.vue'
import ProgramResults from './components/ProgramResults.vue'

export default {
  name: 'App',
  components: {
    Header,
    HorseList,
    RaceTrack,
    ProgramResults
  },
  mounted() {
    this.$store.dispatch('generateHorses')
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #f5f5f5;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  display: flex;
  flex: 1;
  gap: 10px;
  padding: 10px;
  height: calc(100vh - 80px);
  flex-wrap: wrap;
  overflow-y: auto;
  background-color: white;
}

@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
    height: auto;
    min-height: calc(100vh - 80px);
  }
}

@media (max-width: 768px) {
  .main-content {
    padding: 8px;
    gap: 8px;
  }
}
</style>

