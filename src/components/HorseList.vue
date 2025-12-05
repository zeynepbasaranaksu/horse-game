<template>
  <div class="horse-list-container">
    <div class="header-banner">Horse List (1-20)</div>
    <div class="table-container">
      <table class="horse-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Condition</th>
            <th>Color</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="horse in horses" :key="horse.id">
            <td>{{ horse.name }}</td>
            <td>{{ horse.condition }}</td>
            <td>
              <span 
                class="color-badge"
              >
                {{ horse.color }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'HorseList',
  computed: {
    ...mapGetters(['horses'])
  },
}
</script>

<style scoped>
.horse-list-container {
  width: 300px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header-banner {
  background-color: #f4d03f;
  color: #333;
  padding: 12px;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
}

.table-container {
  flex: 1;
  overflow-y: auto;
  max-height: calc(100vh - 120px);
}

.horse-table {
  width: 100%;
  border-collapse: collapse;
}

.horse-table thead {
  background-color: #f5f5f5;
  position: sticky;
  top: 0;
  z-index: 10;
}

.horse-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  border-bottom: 2px solid #ddd;
  font-size: 14px;
}

.horse-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}

.horse-table tbody tr:hover {
  background-color: #f9f9f9;
}

.color-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

@media (max-width: 1024px) {
  .horse-list-container {
    width: 100%;
    max-height: 400px;
  }
  
  .table-container {
    max-height: 350px;
  }
}

@media (max-width: 768px) {
  .horse-list-container {
    max-height: 300px;
  }
  
  .header-banner {
    padding: 10px;
    font-size: 14px;
  }
  
  .horse-table th,
  .horse-table td {
    padding: 8px;
    font-size: 12px;
  }
  
  .color-badge {
    font-size: 10px;
    padding: 3px 6px;
  }
}
</style>

