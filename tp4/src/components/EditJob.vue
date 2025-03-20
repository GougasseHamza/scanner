<template>
    <div class="edit-job container mt-5">
        <div class="card shadow-lg p-4">
            <h2 class="text-primary text-center mb-4">Edit Job</h2>
            
            <form @submit.prevent="EditJob">
                <div class="mb-3">
                    <label class="form-label fw-bold">Old Description</label>
                    <p class="text-muted">{{ OldDescription }}</p>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">Old Salary</label>
                    <p class="text-muted">{{ OldSalary }}</p>
                </div>

                <div class="mb-3">
                    <label class="form-label">New Description</label>
                    <input type="text" class="form-control" v-model="NewDescription" placeholder="Enter new description">
                </div>

                <div class="mb-3">
                    <label class="form-label">New Salary</label>
                    <input type="text" class="form-control" v-model="NewSalary" placeholder="Enter new salary">
                </div>

                <button type="submit" class="btn btn-primary w-100">Save Changes</button>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const NewDescription = ref("")
const OldDescription=ref("")
const OldSalary=ref("")
const NewSalary = ref("")
const route = useRoute()
const router= useRouter()
const data = ref({})
onMounted ( async () => {
    const response = await fetch(`http://localhost:3000/jobs/${route.params.id}`)
    data.value  = await response.json() ; 
    OldSalary.value = data.value.salary ; 
    OldDescription.value = data.value.description; 
}) 

const EditJob = () => { 
    const edited_job= { 
        title : data.value.title , 
        description:NewDescription.value, 
        salary :NewSalary.value,
        date: data.value.date
    }
    fetch(`http://localhost:3000/jobs/${route.params.id}`, { 
        method: 'PUT', 
        headers:{'Content-Type' :'application/json'},
        body: JSON.stringify(edited_job)
    }) 
    router.push('/')  ;  
}


</script>