<template>
  <div class="app-container" :class="{ 'is-collapsed': isSidebarCollapsed }">
    
    <MenuAdmin 
      :isCollapsed="isSidebarCollapsed" 
      @mouseenter="hoverMenu(true)" 
      @mouseleave="hoverMenu(false)"
    />

    <div class="main-right-wrapper transition-all">
      
      <TopAdmin @toggleMenu="toggleSidebar" />

      <main class="page-content-wrapper">
        <router-view></router-view>
      </main>

      <BotAdmin />
      
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import TopAdmin from "../../components/Admin/TopAdmin.vue";
import BotAdmin from "../../components/Admin/BotAdmin.vue";
import MenuAdmin from "../../components/Admin/MenuAdmin.vue";

// Import template CSS/JS
import "../../../assets/js/bootstrap.bundle.min.js";
import "../../../assets/js/jquery.min.js";
import "../../../assets/plugins/simplebar/js/simplebar.min.js";
import "../../../assets/plugins/metismenu/js/metisMenu.min.js";
import "../../../assets/plugins/perfect-scrollbar/js/perfect-scrollbar.js";
import "../../../assets/js/index.js";
import "../../../assets/js/app.js";

const isSidebarCollapsed = ref(false);
const isHovering = ref(false);

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
};

const hoverMenu = (status) => {
  isHovering.value = status;
  if (window.scrollY > 50 && status) {
    isSidebarCollapsed.value = false;
  } else if (window.scrollY > 50 && !status) {
    isSidebarCollapsed.value = true;
  }
};

const handleScroll = () => {
  if (window.scrollY > 50 && !isHovering.value) {
    isSidebarCollapsed.value = true;
  } else if (window.scrollY <= 50) {
    isSidebarCollapsed.value = false;
  }
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<style>
/* CSS Template giữ nguyên */
@import "../../../assets/plugins/simplebar/css/simplebar.css";
@import "../../../assets/plugins/perfect-scrollbar/css/perfect-scrollbar.css";
@import "../../../assets/plugins/metismenu/css/metisMenu.min.css";
@import "../../../assets/css/bootstrap.min.css";
@import "../../../assets/css/bootstrap-extended.css";
@import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap");
@import "../../../assets/css/app.css";
@import "../../../assets/css/icons.css";
@import "../../../assets/css/dark-theme.css";
@import "../../../assets/css/semi-dark.css";
@import "../../../assets/css/header-colors.css";
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css");
</style>

<style scoped>
/* CSS Cấu trúc mới siêu mượt */
.app-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
  background-color: #f8fafc;
}

/* Khối bên phải chứa tất cả */
.main-right-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 100vh;
  margin-left: 260px; /* Bằng đúng width của Menu lúc mở */
  width: calc(100% - 260px);
}

/* Khi Menu thu nhỏ */
.app-container.is-collapsed .main-right-wrapper {
  margin-left: 76px; /* Bằng đúng width của Menu lúc đóng */
  width: calc(100% - 76px);
}

.page-content-wrapper {
  flex-grow: 1; /* Tự động dãn ra đẩy Footer xuống đáy */
  padding: 1.5rem;
}

.transition-all {
  transition: margin-left 0.35s cubic-bezier(0.25, 0.8, 0.25, 1), 
              width 0.35s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
}
</style>