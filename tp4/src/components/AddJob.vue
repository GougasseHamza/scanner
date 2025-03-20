<template>
    <div class="add-job container mt-5">
        <div class="card shadow-lg p-4">
            <h2 class="text-primary text-center mb-4">Add New Job</h2>

            <form @submit.prevent="addJob">
                <div class="mb-3">
                    <label class="form-label">Job Title</label>
                    <input type="text" class="form-control" v-model="Title" placeholder="Enter job title" required>
                </div>
                
                <div class="mb-3">
                    <label class="form-label">Description</label>
                    <input type="text" class="form-control" v-model="Description" placeholder="Enter job description" required>
                </div>

                <div class="mb-3">
                    <label class="form-label">Salary</label>
                    <input type="number" class="form-control" v-model="Salary" placeholder="Enter salary" required>
                </div>

                <div class="mb-3">
                    <label class="form-label">Date</label>
                    <input type="date" class="form-control" v-model="DateCreated" required>
                </div>

                <button type="submit" class="btn btn-success w-100">Add Job</button>
            </form>
        </div>
    </div>
</template>


<script setup>
import {ref, } from 'vue'
import {useRouter} from 'vue-router'
const router= useRouter() ; 
const Title = ref("")
const Salary = ref(0)
const DateCreated = ref("")
const Description = ref("")

const currid= ref(10)
const  addJob = async () => { 
    currid.value++ ; 
    await fetch("http://localhost:3000/jobs", { 
        method : 'POST' ,
        headers: { 'Content-Type': 'application/json' },
        body : JSON.stringify({  title:Title.value , description: Description.value , salary : Salary.value, date: DateCreated.value})
    })
    router.push('/')  ; 
 
}


</script>

