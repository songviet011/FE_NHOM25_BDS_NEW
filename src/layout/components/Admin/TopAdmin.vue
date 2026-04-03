<template>
  <header
    class="top-header fixed-top d-flex align-items-center justify-content-between px-4 shadow-sm bg-white"
  >
    <div class="d-flex align-items-center gap-3">
      <button class="btn btn-light border-0" @click="$emit('toggleMenu')">
        <i class="fa-solid fa-bars fs-5 text-dark"></i>
      </button>
      <h5 class="mb-0 fw-bold d-none d-sm-block text-primary">
        Intelligent Estate
      </h5>
    </div>

    <div class="d-flex align-items-center gap-3">
      <div class="dropdown">
        <button
          class="btn btn-light dropdown-toggle border-0 d-flex align-items-center gap-2"
          type="button"
          data-bs-toggle="dropdown"
        >
          <img
            src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff"
            alt="Admin"
            class="rounded-circle"
            width="32"
            height="32"
          />
          <span class="d-none d-sm-inline fw-semibold text-dark">Admin</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0">
          <li>
            <a class="dropdown-item py-2" href="#"
              ><i class="fa-regular fa-user me-2"></i> Hồ sơ</a
            >
          </li>
          <li><hr class="dropdown-divider" /></li>
          <li>
            <a
              class="dropdown-item py-2 text-danger"
              href="#"
              @click.prevent="dangXuat"
              ><i class="fa-solid fa-arrow-right-from-bracket me-2"></i> Đăng
              xuất</a
            >
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from "vue-router";
import { createToaster } from "@meforma/vue-toaster";

const router = useRouter();
const toaster = createToaster({ position: "top-right" });

const dangXuat = () => {
  localStorage.removeItem("admin_token");
  toaster.info("Đã đăng xuất thành công!");
  router.push("/admin/dang-nhap");
};
</script>

<style scoped>
.top-header {
  height: 70px;
  z-index: 1030; /* Luôn nổi trên các thành phần khác */
  transition: all 0.3s ease;
}
</style>