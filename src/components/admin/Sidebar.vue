<template>
  <div class="sidebar">
    <h4 class="logo">ADMIN</h4>

    <router-link to="/admin/dashboard" class="menu-item">
      <i class="bi bi-speedometer2"></i> Dashboard
    </router-link>

    <router-link to="/admin/properties" class="menu-item">
      <i class="bi bi-house"></i> Bất Động Sản
    </router-link>

    <router-link to="/admin/users" class="menu-item">
      <i class="bi bi-people"></i> Loại Bất Động Sản
    </router-link>

    <router-link to="/admin/posts" class="menu-item">
      <i class="bi bi-people"></i> Người Dùng
    </router-link>
    <router-link to="/admin/posts" class="menu-item">
      <i class="bi bi-people"></i> Gói Tin
    </router-link>
    <router-link to="/admin/posts" class="menu-item">
      <i class="bi bi-people"></i> Giao Dịch
    </router-link>
    <router-link to="/admin/posts" class="menu-item">
      <i class="bi bi-people"></i> Bài Viết
    </router-link>
    <router-link to="/admin/posts" class="menu-item">
      <i class="bi bi-people"></i> Chat Bot
    </router-link>
    
  </div>
</template>

<style scoped>
.sidebar {
  width: 240px;
  background: #1e293b;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  transition: 0.3s;
}

/* mặc định mobile ẩn */
@media (max-width: 991px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.show {
    transform: translateX(0);
  }
}

.logo {
  margin-bottom: 30px;
}

.menu-item {
  display: block;
  padding: 10px;
  border-radius: 10px;
  color: #cbd5f5;
  text-decoration: none;
  margin-bottom: 10px;
  transition: 0.3s;
}

.menu-item.router-link-active {
  background: rgba(255,255,255,0.15);
  color: white;
}

.menu-item:hover {
  background: rgba(255,255,255,0.1);
  color: white;
}

.sidebar {
  position: fixed;
  height: 100vh;
}

.main {
  margin-left: 240px;
  width: calc(100% - 240px);
}

/* mobile */
@media (max-width: 991px) {
  .main {
    margin-left: 0;
    width: 100%;
  }
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
}
</style>