<template>
  <h1> job tp mnyouk</h1>
  <br>
  <FilterNav @minSalary="handleminsalary" @maxsalary="handlemaxsalary" @title="handletitle"/>   
  <div class="container mt-4">
    <div class="text-center mb-3">
      <router-link to="/add" class="btn btn-primary">Add Job</router-link>
    </div>

    <ul class="list-group">
      <li v-for="job in filteredjobs" :key="job.id" class="list-group-item">
        <div class="d-flex justify-content-between align-items-center">
          <p class="mb-0">{{ job.description }}</p>
          <router-link :to="`/jobs/${job.id}`" class="btn btn-outline-primary">
            {{ job.title }}
          </router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import FilterNav from './FilterNav.vue'

const jobs = ref([])

const minSalary = ref(0)
const maxSalary = ref(0)
const title = ref("")

onMounted(async () => { 
  try {
    const res = await fetch("http://localhost:3000/jobs") 
    if (!res.ok) throw new Error("Failed to fetch jobs")
    jobs.value = await res.json()
  } catch (error) {
    console.error("Error fetching jobs:", error)
  }
})

// Event handlers update the reactive state
const handleminsalary = (value) => {
  minSalary.value = value
}
const handlemaxsalary = (value) => {
  maxSalary.value = value
}
const handletitle = (value) => {
  title.value = value
}

// Use computed property for filtered jobs
const filteredjobs = computed(() => {
  return jobs.value.filter(job => {
    if (title.value && !job.title.toLowerCase().includes(title.value.toLowerCase())) {
      return false
    }
    return true
  })
})
</script>
