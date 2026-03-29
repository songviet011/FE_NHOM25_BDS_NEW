<template>
  <div class="admin-header">

    <div class="left">
    </div>

    <div class="right">
      <i class="bi bi-bell"></i>
      <span>Admin</span>
    </div>

  </div>
</template>

<style scoped>
.admin-header {
  height: 70px;
  background: #1e293b;
  color: white;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 0 20px;

  position: relative; /* 👈 QUAN TRỌNG */
  z-index: 10;
}

/* trái */
.left {
  display: flex;
  align-items: center;
  gap: 15px;
}

/* phải */
.right {
  display: flex;
  align-items: center;
  gap: 15px;
}

/* nút */
.btn-toggle {
  background: rgba(255,255,255,0.1);
  border: none;
  padding: 8px;
  border-radius: 8px;
  color: white;
}

/* icon menu */
.btn-toggle {
  border: none;
  background: rgba(255,255,255,0.1);
  color: white;
  border-radius: 10px;
  padding: 8px 12px;
  transition: 0.3s;
}

.btn-toggle:hover {
  background: rgba(255,255,255,0.2);
}

/* icon notification */
.icon-box {
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

.icon-box:hover {
  background: rgba(255,255,255,0.2);
}

/* user */
.user-box {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  cursor: pointer;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

/* dropdown đẹp hơn */
.dropdown-menu {
  border-radius: 12px;
  overflow: hidden;
}

.dropdown-item:hover {
  background: #f1f5f9;
}

.admin-header {
  height: 70px;
  padding: 0 30px;
}
</style>