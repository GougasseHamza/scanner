import {createRouter , createWebHistory } from 'vue-router'
import HomeFile from '../components/HomeFile.vue'
import JobDetail from '../components/JobDetail.vue'
import AddJob from '../components/AddJob.vue'
import EditJob from '../components/EditJob.vue'
//import DeleteJob from '../components/DeleteJob.vue'

const routes = [
    { path: '/', component: HomeFile },
    { path: '/add', component: AddJob },
    { path: '/jobs/:id', component: JobDetail },
    { path: '/jobs/:id/edit', component: EditJob },
   
  ];


  const router = createRouter({
    history: createWebHistory(),
    routes
  });
  
  export default router;