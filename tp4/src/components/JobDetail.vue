
<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const job = ref(null);

onMounted(async () => {
  const res = await fetch(`http://localhost:3000/jobs/${route.params.id}`);
  job.value = await res.json();
});

const deleteJob = async () => {
  await fetch(`http://localhost:3000/jobs/${route.params.id}`, { method: 'DELETE' });
  router.push('/');
};

</script>

<template>
  <div v-if="job" class="container mt-5">
    <div class="card shadow-lg p-4">
      <h1 class="text-primary">{{ job.title }}</h1>
      <p class="text-muted">{{ job.description }}</p>
      <p><strong>Salary:</strong> {{ job.salary }}</p>
      
      <div class="d-flex gap-3 mt-3">
        <button class="btn btn-danger" @click="deleteJob">Delete</button>
        <router-link :to="`/jobs/${job.id}/edit`" class="btn btn-outline-primary">Edit</router-link>
      </div>
      
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
}
</style>

