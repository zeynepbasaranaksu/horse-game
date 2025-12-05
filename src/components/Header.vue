<template>
  <header class="header">
    <h1 class="title">Horse Racing</h1>
    <div class="buttons">
      <button 
        class="btn btn-generate" 
        @click="generateProgram"
        :disabled="isRacing"
      >
        GENERATE PROGRAM
      </button>
      <button 
        class="btn btn-start" 
        @click="toggleRace"
        :disabled="!canStartRace && !isRacing && !isPaused"
      >
        {{ buttonText }}
      </button>
    </div>
  </header>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Header',
  computed: {
    ...mapGetters(['isRacing', 'isPaused', 'canStartRace']),
    buttonText() {
      if (this.isPaused) return 'RESUME'
      if (this.isRacing) return 'PAUSE'
      return 'START'
    }
  },
  methods: {
    generateProgram() {
      this.$store.dispatch('generateProgram')
    },
    toggleRace() {
      this.$store.dispatch('toggleRace')
    }
  }
}
</script>

<style scoped>
.header {
  background-color: #c73d52;
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 28px;
  font-weight: bold;
}

.buttons {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #e0e0e0;
  color: #333;
}

.btn:hover:not(:disabled) {
  background-color: #d0d0d0;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn:active:not(:disabled) {
  transform: translateY(0);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-generate {
  background-color: #f5f5f5;
}

.btn-start {
  background-color: #5a9d6e;
  color: white;
}

.btn-start:hover:not(:disabled) {
  background-color: #4f8a61;
}

@media (max-width: 1024px) {
  .header {
    padding: 15px 20px;
  }
  
  .title {
    font-size: 24px;
  }
  
  .btn {
    padding: 10px 20px;
    font-size: 13px;
  }
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    gap: 15px;
    padding: 15px;
  }
  
  .title {
    font-size: 20px;
    text-align: center;
  }
  
  .buttons {
    width: 100%;
    flex-direction: column;
    gap: 10px;
  }
  
  .btn {
    width: 100%;
    padding: 12px;
    font-size: 14px;
  }
}
</style>

