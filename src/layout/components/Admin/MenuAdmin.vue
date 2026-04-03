<template>
  <aside
    class="sidebar text-white d-flex flex-column transition-sidebar"
    :class="{ collapsed: isCollapsed }"
  >
    <div class="sidebar-logo d-flex align-items-center justify-content-center">
      <h4
        class="mb-0 fw-bold tracking-wide menu-text logo-text"
        :class="{ 'hide-text': isCollapsed }"
      >
        ADMIN PORTAL
      </h4>
      <i
        class="fa-solid fa-building-shield fs-4 text-primary icon-logo"
        v-show="isCollapsed"
      ></i>
    </div>

    <div class="sidebar-menu flex-grow-1 overflow-y-auto py-3 custom-scrollbar">
      <ul class="nav flex-column px-2">
        <li class="nav-item mb-1">
          <router-link
            to="/admin/trang-chu"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-chart-pie fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Bảng điều khiển</span
            >
          </router-link>
        </li>

        <li
          class="nav-title mt-3 mb-2 px-3"
          :class="{ 'hide-text': isCollapsed }"
        >
          QUẢN LÝ NGƯỜI DÙNG
        </li>

        <li class="nav-item mb-1">
          <router-link
            to="/admin/quan-ly-khach-hang"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-users fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Khách hàng</span
            >
          </router-link>
        </li>

        <li class="nav-item mb-1">
          <router-link
            to="/admin/quan-ly-moi-gioi"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-user-tie fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Môi giới</span
            >
          </router-link>
        </li>

        <li
          class="nav-title mt-3 mb-2 px-3"
          :class="{ 'hide-text': isCollapsed }"
        >
          HỆ THỐNG & DỊCH VỤ
        </li>

        <li class="nav-item mb-1">
          <router-link
            to="/admin/duyet-tin-dang"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-check-to-slot fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Duyệt BĐS</span
            >
          </router-link>
        </li>

        <li class="nav-item mb-1">
          <router-link
            to="/admin/quan-ly-goi-tin-dang"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-box-open fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Gói tin đăng</span
            >
          </router-link>
        </li>

        <li class="nav-item mb-1">
          <router-link
            to="/admin/quan-ly-nguoi-dung-goi-tin"
            class="nav-link rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-people-carry-box fs-5 menu-icon"></i>
            <span
              class="menu-text fw-semibold"
              :class="{ 'hide-text': isCollapsed }"
              >Người dùng gói tin</span
            >
          </router-link>
        </li>

        <li class="nav-item">
          <router-link
            to="/admin/giao-dich"
            class="nav-link text-white rounded d-flex align-items-center gap-3 py-2 px-3"
            active-class="active-menu"
          >
            <i class="fa-solid fa-file-invoice-dollar fs-5 menu-icon"></i>
            <span v-show="!isCollapsed">Lịch sử Giao dịch</span>
          </router-link>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  isCollapsed: Boolean,
});
</script>

<style scoped>
.sidebar {
  width: 260px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1040;
  background-color: #0f172a;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  /* CHỐNG TRÀN: Cắt bỏ mọi thứ thò ra ngoài giới hạn */
  overflow-x: hidden;
  white-space: nowrap;
}

.transition-sidebar {
  transition: width 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.sidebar-logo {
  height: 70px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  /* QUAN TRỌNG: Để width 100% để nó co giãn theo sidebar thay vì min-width cố định */
  width: 100%;
  overflow: hidden;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  white-space: nowrap;
  letter-spacing: 1px;
  /* Hiệu ứng hiện chữ mượt hơn */
  animation: fadeIn 0.4s ease;
}

.icon-logo {
  /* Đảm bảo icon luôn nằm chính giữa khi menu thu nhỏ */
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

/* Hiệu ứng mượt cho icon */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Các phần CSS khác của sidebar giữ nguyên như tôi đã sửa ở turn trước... */
.sidebar.collapsed {
  width: 76px;
}

.nav-link {
  color: #94a3b8;
  transition: all 0.2s;
  position: relative;
  width: 100%; /* Ép nút bấm phải nhỏ lại theo menu */
  overflow: hidden;
}

.nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.08);
}

.active-menu {
  color: #ffffff !important;
  background-color: #3b82f6 !important;
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.3);
}

.nav-title {
  font-size: 11px;
  color: #64748b;
  letter-spacing: 0.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
}

.menu-icon {
  width: 24px;
  text-align: center;
  flex-shrink: 0; /* Giữ icon không bị bóp méo khi thu nhỏ */
}

/* Xử lý chữ: Dùng max-width để thu hồi chiều rộng mượt mà */
.menu-text {
  white-space: nowrap;
  opacity: 1;
  max-width: 200px;
  display: inline-block;
  overflow: hidden;
  transition: opacity 0.2s ease, max-width 0.3s ease;
}

/* Khi menu thu nhỏ: Xóa sạch không gian của chữ */
.hide-text {
  opacity: 0;
  max-width: 0px;
  margin: 0 !important;
  padding: 0 !important;
}

/* Tùy chỉnh thanh cuộn cho đẹp */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
}
</style>