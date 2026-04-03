<template>
  <div class="p-6 bg-gray-100 min-h-screen"  style="margin-top: 30px;">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Quản lý Môi giới</h2>
      <button
        class="bg-primary-900 text-white px-5 py-2 rounded-xl shadow hover:bg-black transition font-bold"
        @click="moModalThemMoiGioi"
      >
        Thêm Môi Giới
      </button>
    </div>

    <div class="bg-white rounded-xl shadow p-4 mb-6 flex gap-4 items-center border border-gray-100">
      <div class="flex-1 relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <input
          v-model="filter.search"
          @keyup.enter="loadMoiGioi(1)"
          placeholder="Tìm theo tên, email, số điện thoại..."
          class="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
      </div>

      <select
        v-model="filter.is_active"
        @change="loadMoiGioi(1)"
        class="border border-gray-200 rounded-lg px-4 py-2 text-gray-600 outline-none"
      >
        <option value="">Tất cả trạng thái</option>
        <option value="1">Đang hoạt động</option>
        <option value="0">Đã khóa</option>
      </select>

      <button
        @click="loadMoiGioi(1)"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 font-semibold transition shadow-sm"
      >
        Lọc
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="flex justify-between items-center p-4 border-b bg-white">
        <div>
          <h3 class="font-bold text-gray-700">Đội ngũ nhân sự Môi giới</h3>
          <small class="text-gray-400 text-xs">Tổng số: {{ pagination.total }} thành viên</small>
        </div>
        <button
          @click="exportToExcel"
          class="border border-green-500 text-green-600 px-4 py-1.5 rounded-lg hover:bg-green-50 text-sm font-bold flex items-center gap-2 transition"
        >
          <i class="fa-solid fa-file-excel"></i> Xuất Excel
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left align-middle border-collapse">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider">Họ và Tên</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider">Liên hệ</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Khu vực</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Ngày gia nhập</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Trạng thái</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td colspan="6" class="p-12 text-center text-gray-500">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"></div>
                <div class="font-medium">Đang truy xuất dữ liệu...</div>
              </td>
            </tr>

            <tr v-for="item in danhSachMoiGioi" :key="item.id" class="border-b hover:bg-blue-50/30 transition">
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="relative">
                    <img :src="`https://ui-avatars.com/api/?name=${item.ten}&background=0D8ABC&color=fff`" class="w-11 h-11 rounded-full shadow-sm border border-gray-100" />
                    <span :class="item.is_active ? 'bg-green-500' : 'bg-gray-400'" class="absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full"></span>
                  </div>
                  <div>
                    <div class="font-bold text-gray-800 leading-tight">{{ item.ten }}</div>
                    <div class="text-[11px] text-gray-400 uppercase font-semibold mt-1">#MG-{{ item.id }}</div>
                  </div>
                </div>
              </td>
              <td class="p-4">
                <div class="flex flex-col gap-1">
                  <div class="text-sm text-gray-700 flex items-center gap-2">
                    <i class="fa-regular fa-envelope text-gray-400 w-4"></i> {{ item.email }}
                  </div>
                  <div class="text-sm text-gray-600 flex items-center gap-2">
                    <i class="fa-solid fa-phone-flip text-gray-400 w-4 text-[10px]"></i> {{ item.so_dien_thoai }}
                  </div>
                </div>
              </td>
              <td class="p-4 text-center">
                <span class="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-semibold">Toàn quốc</span>
              </td>
              <td class="p-4 text-center text-sm text-gray-500 font-medium">
                {{ formatDateTime(item.created_at) }}
              </td>
              <td class="p-4">
                <div class="flex justify-center">
                  <div class="form-check form-switch p-0 m-0 cursor-pointer">
                    <input 
                      class="form-check-input cursor-pointer" 
                      type="checkbox" 
                      role="switch" 
                      :checked="item.is_active" 
                      @change="doiTrangThai(item)"
                    >
                  </div>
                </div>
              </td>
              <td class="p-4">
                <div class="flex justify-center gap-2">
                  <button class="w-9 h-9 flex items-center justify-center bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition shadow-sm border border-blue-100">
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button @click="xoaMoiGioi(item.id)" class="w-9 h-9 flex items-center justify-center bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition shadow-sm border border-red-100">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="!isLoading && danhSachMoiGioi.length === 0">
              <td colspan="6" class="p-16 text-center text-gray-400 italic">
                <i class="fa-solid fa-user-slash fs-1 mb-3 opacity-20"></i>
                <div class="font-medium">Không có dữ liệu môi giới.</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-xs text-gray-500 font-bold">
          TRANG {{ pagination.current_page }} / {{ pagination.last_page }}
        </span>
        <div class="flex gap-1">
          <button
            @click="loadMoiGioi(pagination.current_page - 1)"
            :disabled="pagination.current_page === 1"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition text-sm shadow-sm"
          >
            ‹ Trước
          </button>
          
          <button
            v-for="p in pagination.last_page" :key="p"
            @click="loadMoiGioi(p)"
            :class="p === pagination.current_page ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105' : 'bg-white text-gray-600 hover:bg-gray-100'"
            class="w-9 h-9 border rounded-lg transition text-sm font-bold flex items-center justify-center shadow-sm"
          >
            {{ p }}
          </button>

          <button
            @click="loadMoiGioi(pagination.current_page + 1)"
            :disabled="pagination.current_page === pagination.last_page"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition text-sm shadow-sm"
          >
            Sau ›
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "../../../../axios/config";
import { createToaster } from "@meforma/vue-toaster";
import * as XLSX from "xlsx";

export default {
  data() {
    return {
      toaster: createToaster({ position: "top-right" }),
      danhSachMoiGioi: [],
      isLoading: true,
      filter: {
        search: "",
        is_active: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
    };
  },

  mounted() {
    this.loadMoiGioi(1);
  },

  methods: {
    loadMoiGioi(page = 1) {
      this.isLoading = true;
      const params = {
        page: page,
        per_page: 10,
        search: this.filter.search,
        is_active: this.filter.is_active,
      };

      axios
        .get("/admin/moi-gioi/data", { params })
        .then((res) => {
          if (res.data && res.data.data) {
            const data = res.data.data;
            this.danhSachMoiGioi = data.data;
            this.pagination = {
              current_page: data.current_page,
              last_page: data.last_page,
              total: data.total,
            };
          }
        })
        .catch(() => {
          this.toaster.error("Không thể kết nối API môi giới");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    doiTrangThai(item) {
      axios.post("/admin/moi-gioi/status", { id: item.id })
        .then(() => {
          this.toaster.success(`Đã cập nhật trạng thái của ${item.ten}`);
          item.is_active = !item.is_active;
        })
        .catch(() => {
          this.toaster.error("Lỗi cập nhật trạng thái");
        });
    },

    xoaMoiGioi(id) {
      if (!confirm("Bạn có chắc chắn muốn xóa nhân sự này?")) return;
      axios.post("/admin/moi-gioi/delete", { id })
        .then(() => {
          this.toaster.success("Đã xóa môi giới thành công");
          this.loadMoiGioi(this.pagination.current_page);
        })
        .catch(() => {
          this.toaster.error("Lỗi khi xóa dữ liệu");
        });
    },

    exportToExcel() {
      const data = this.danhSachMoiGioi.map(item => ({
        "ID": item.id,
        "Họ và Tên": item.ten,
        "Email": item.email,
        "SĐT": item.so_dien_thoai,
        "Ngày Gia Nhập": this.formatDateTime(item.created_at),
        "Trạng Thái": item.is_active ? 'Hoạt động' : 'Đã khóa'
      }));

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "DanhSachMoiGioi");
      XLSX.writeFile(wb, "Quan_Ly_Moi_Gioi.xlsx");
      this.toaster.success("Xuất Excel thành công");
    },

    formatDateTime(dateStr) {
      if (!dateStr) return "";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },

    moModalThemMoiGioi() {
      this.toaster.info("Tính năng thêm nhân sự đang phát triển!");
    }
  },
};
</script>

<style scoped>
/* Chỉnh lại Switch của Bootstrap cho đẹp hơn trên nền Tailwind */
.form-check-input:checked {
  background-color: #2563eb;
  border-color: #2563eb;
}
.form-check-input {
  width: 2.8em;
  height: 1.4em;
  margin-top: 0;
}
</style>