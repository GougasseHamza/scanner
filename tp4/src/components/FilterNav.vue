<template>
    <div class="filter-nav">
        <label for=""> Salaire min</label>
        <input type="number" v-model="minSalary" @input="emitMinSalary" />
        <label for=""> Salaire max</label>
        <input type="number" v-model="maxSalary" @input="emitMaxSalary" />
        <label for="">title</label>
        <input type="text" v-model="title" @input="emitTitle" />

  </div>
 </template>
<script setup>

import {ref , defineEmits} from 'vue'
const emit = defineEmits(['min-salary' , 'max-salary' , 'title'])    
const minSalary = ref(0)
const maxSalary = ref(100000)
const title = ref("")
const emitMinSalary = () => {
    emit('min-salary', minSalary.value)
}
const emitMaxSalary = () => {
    emit('max-salary', maxSalary.value)
}
const emitTitle = () => {
    emit('title', title.value)
}


</script>