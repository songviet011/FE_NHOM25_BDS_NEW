<template>
  <div class="p-6 bg-gray-100 min-h-screen" style="margin-top: 30px;">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Quản lý Gói Tin</h2>

      <button
        class="bg-blue-600 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-700 transition font-bold"
        @click="moModalTaoGoi"
      >
         Tạo Gói
      </button>
    </div>

    <div class="bg-white rounded-xl shadow p-4 mb-6 flex gap-3 items-center">
      <div class="flex-1 relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          >🔍</span
        >
        <input
          v-model="filter.search"
          @keyup.enter="loadGoiTin(1)"
          placeholder="Tìm tên hoặc mã gói..."
          class="w-100 border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      <select
        v-model="filter.is_active"
        @change="loadGoiTin(1)"
        class="border border-gray-300 rounded-lg px-4 py-2"
      >
        <option value="">Tất cả trạng thái</option>
        <option value="1">Đang hoạt động</option>
        <option value="0">Ngưng</option>
      </select>

      <button
        @click="loadGoiTin(1)"
        class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-semibold"
      >
        Lọc
      </button>
    </div>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <div class="flex justify-between items-center p-4 border-b">
        <div>
          <h3 class="font-semibold text-gray-700">Danh mục Gói Tin</h3>
          
        </div>

        <button
          @click="exportToExcel"
          class="border border-green-500 text-green-600 px-3 py-1 rounded-lg hover:bg-green-50 text-sm fw-bold"
        >
          Xuất Excel
        </button>
      </div>

      <div v-if="isLoading" class="p-6 text-center text-gray-500">
        Đang tải...
      </div>

      <div v-else>
        <div class="overflow-x-auto">
          <table class="w-100 align-middle">
            <thead class="bg-gray-50 border-b">
              <tr>
                <th
                  class="p-3 text-left text-xs text-gray-500 uppercase font-semibold"
                >
                  Gói Tin
                </th>
                <th
                  class="p-3 text-right text-xs text-gray-500 uppercase font-semibold"
                >
                  Giá Tiền
                </th>
                <th
                  class="p-3 text-center text-xs text-gray-500 uppercase font-semibold"
                >
                  Số Tin
                </th>
                <th
                  class="p-3 text-center text-xs text-gray-500 uppercase font-semibold"
                >
                  Thời Hạn
                </th>
                <th
                  class="p-3 text-center text-xs text-gray-500 uppercase font-semibold"
                >
                  Trạng Thái
                </th>
                <th
                  class="p-3 text-center text-xs text-gray-500 uppercase font-semibold"
                >
                  Hành Động
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in danhSachGoiTin"
                :key="item.id"
                class="border-b hover:bg-gray-50 transition"
              >
                <td class="p-3 flex items-center gap-3">
                  <div
                    class="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-sm fs-5"
                  >
                    💎
                  </div>
                  <div>
                    <div class="font-bold text-gray-800 text-sm">
                      {{ item.ten_goi }}
                    </div>
                    <div class="text-xs text-gray-400">#PK-{{ item.id }}</div>
                  </div>
                </td>

                <td class="p-3 text-right font-semibold text-blue-600 fs-5">
                  {{ formatCurrency(item.gia) }}
                </td>

                <td class="p-3 text-center">
                  <span
                    class="bg-gray-100 px-3 py-1 rounded text-xs font-semibold"
                  >
                    {{ item.so_luong_tin }} tin
                  </span>
                </td>

                <td class="p-3 text-center text-gray-500">
                  {{ item.so_ngay }} ngày
                </td>

                <td class="p-3 text-center">
                  <span
                    :class="
                      item.is_active
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium'
                    "
                    class="px-2 py-0.5 rounded-full text-xs"
                  >
                    {{ item.is_active ? "Hoạt động" : "Ngưng" }}
                  </span>
                </td>

                <td class="p-3 text-center flex gap-1 justify-center">
                  <button
                    class="bg-blue-100 px-2.5 py-1 rounded hover:bg-blue-500 hover:text-white transition"
                  >
                    ✏️
                  </button>
                  <button
                    @click="xoaGoiTin(item.id)"
                    class="bg-red-100 text-red-600 px-2.5 py-1 rounded hover:bg-red-500 hover:text-white transition shadow-sm"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-if="danhSachGoiTin.length === 0"
          class="p-6 text-center text-gray-400"
        >
          Không có dữ liệu gói tin.
        </div>
      </div>

      <div class="flex justify-end p-4 gap-2 border-t">
        <button
          @click="loadGoiTin(pagination.current_page - 1)"
          class="px-3 py-1 border rounded hover:bg-gray-50 transition"
          :class="{ disabled: pagination.current_page === 1 }"
        >
          ‹ Trước
        </button>

        <button
          v-for="p in pagination.last_page"
          :key="p"
          @click="loadGoiTin(p)"
          :class="p === pagination.current_page ? 'bg-blue-500 text-white' : ''"
          class="px-3 py-1 border rounded hover:bg-gray-50 transition"
        >
          {{ p }}
        </button>

        <button
          @click="loadGoiTin(pagination.current_page + 1)"
          class="px-3 py-1 border rounded hover:bg-gray-50 transition"
          :class="{
            disabled: pagination.current_page === pagination.last_page,
          }"
        >
        Sau ›
        </button>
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
      danhSachGoiTin: [],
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
    this.loadGoiTin(1);
  },

  methods: {
    loadGoiTin(page = 1) {
      this.isLoading = true;

      axios
        .get("/admin/goi-tin/data", {
          params: {
            page,
            per_page: 10,
            search: this.filter.search,
            is_active: this.filter.is_active,
          },
        })
        .then((res) => {
          const data = res.data.data;

          this.danhSachGoiTin = data.data || data;

          this.pagination = {
            current_page: data.current_page || 1,
            last_page: data.last_page || 1,
            total: data.total || 0,
          };
        })
        .catch(() => {
          this.toaster.error("Lỗi load dữ liệu");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    formatCurrency(value) {
      if (!value) return "0 đ";
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    },

    exportToExcel() {
      const data = this.danhSachGoiTin.map((i) => ({
        Tên: i.ten_goi,
        Giá: i.gia_tien,
        Tin: i.so_tin,
        Ngày: i.thoi_han,
        "Trạng Thái": i.is_active ? "Hoạt động" : "Ngưng",
      }));

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "GoiTin");
      XLSX.writeFile(wb, "goi_tin.xlsx");
    },

    xoaGoiTin(id) {
      if (!confirm("Xóa?")) return;

      axios.post("/admin/goi-tin/delete", { id }).then(() => {
        this.toaster.success("Đã xóa");
        this.loadGoiTin(this.pagination.current_page);
      });
    },
  },
};
</script>

<style scoped>
/* Xóa bỏ các CSS custom không cần thiết */
</style>