<template>
  <div class="admin-container">

    <!-- Sidebar -->
    <Sidebar :class="{ show: isSidebarOpen }" />

    <!-- Main -->
    <div class="main">

      <Header @toggleSidebar="isSidebarOpen = !isSidebarOpen" />

      <div class="content">
        <router-view />
      </div>

      <Footer />

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";

import Sidebar from "../components/admin/Sidebar.vue";
import Header from "../components/admin/Header.vue";
import Footer from "../components/admin/Footer.vue";

const isSidebarOpen = ref(false);
</script>

<style scoped>
.admin-container {
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #020617, #0f172a);
}

/* main content */
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* content */
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.content {
  padding: 30px;
}

.admin-container {
  display: flex;
}

/* sidebar cố định */
.sidebar {
  width: 240px;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
}

/* phần main phải chừa chỗ cho sidebar */
.main {
  margin-left: 240px;
  width: calc(100% - 240px);
  display: flex;
  flex-direction: column;
}

/* content */
.content {
  padding: 20px;
}
</style>