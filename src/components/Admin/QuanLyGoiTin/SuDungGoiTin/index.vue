<template>
  <div class="p-6 bg-gray-100 min-h-screen"  style="margin-top: 30px;">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Lịch sử & Sử dụng Gói tin</h2>
        <p class="text-gray-500 text-sm mt-1">Theo dõi hạn mức đăng tin và thời gian hết hạn của người dùng.</p>
      </div>
      <button
        class="bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700 transition font-bold flex items-center gap-2"
        @click="exportToExcel"
      >
        <i class="fa-solid fa-file-excel"></i> Xuất Báo Cáo
      </button>
    </div>

    <div class="bg-white rounded-xl shadow p-4 mb-6 flex gap-4 items-center border border-gray-100">
      <div class="flex-1 relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <input
          v-model="filter.search"
          @keyup.enter="loadDữLiệu(1)"
          placeholder="Tìm tên người dùng, email hoặc tên gói..."
          class="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
      </div>

      <select
        v-model="filter.status"
        @change="loadDữLiệu(1)"
        class="border border-gray-200 rounded-lg px-4 py-2 text-gray-600 outline-none"
      >
        <option value="">Tất cả trạng thái</option>
        <option value="1">Còn hạn sử dụng</option>
        <option value="0">Đã hết hạn</option>
      </select>

      <button
        @click="loadDữLiệu(1)"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 font-semibold transition shadow-sm"
      >
        Lọc
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="p-4 border-b bg-white flex justify-between items-center">
        <h3 class="font-bold text-gray-700">Danh sách lượt sử dụng</h3>
        <span class="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold">
          Tổng cộng: {{ pagination.total }} bản ghi
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left align-middle border-collapse">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider">Người dùng</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider">Gói đã mua</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Số tin còn lại</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Ngày mua</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Ngày hết hạn</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Tình trạng</th>
              <th class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td colspan="7" class="p-12 text-center">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"></div>
                <div class="text-gray-500 font-medium">Đang tải dữ liệu...</div>
              </td>
            </tr>

            <tr v-for="item in danhSachSuDung" :key="item.id" class="border-b hover:bg-blue-50/30 transition">
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <img :src="`https://ui-avatars.com/api/?name=${item.ten_nguoi_dung}&background=random`" class="w-10 h-10 rounded-full shadow-sm" />
                  <div>
                    <div class="font-bold text-gray-800 leading-tight">{{ item.ten_nguoi_dung }}</div>
                    <div class="text-[11px] text-gray-400 mt-1 italic">{{ item.email_nguoi_dung }}</div>
                  </div>
                </div>
              </td>
              <td class="p-4 text-center">
                <div class="bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg py-1 px-2">
                    <span class="text-xs font-bold uppercase">{{ item.ten_goi }}</span>
                    <div class="text-[10px] opacity-75">{{ formatCurrency(item.gia_tien) }}</div>
                </div>
              </td>
              <td class="p-4 text-center">
                <span class="bg-gray-800 text-white px-3 py-1 rounded-md text-xs font-bold shadow-sm">
                  {{ item.so_tin_con_lai }} / {{ item.tong_so_tin }}
                </span>
              </td>
              <td class="p-4 text-center text-sm text-gray-600 font-medium">
                {{ formatDateTime(item.ngay_bat_dau) }}
              </td>
              <td class="p-4 text-center text-sm font-bold" :class="isExpired(item.ngay_ket_thuc) ? 'text-red-500' : 'text-gray-600'">
                {{ formatDateTime(item.ngay_ket_thuc) }}
              </td>
              <td class="p-4 text-center">
                <span 
                  :class="!isExpired(item.ngay_ket_thuc) ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'" 
                  class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-tighter"
                >
                  {{ !isExpired(item.ngay_ket_thuc) ? "Đang hiệu lực" : "Hết hạn" }}
                </span>
              </td>
              <td class="p-4 text-center">
                <button 
                  @click="xoaGiaoDich(item.id)"
                  class="w-8 h-8 flex items-center justify-center bg-red-50 text-red-500 rounded-lg hover:bg-red-600 hover:text-white transition shadow-sm mx-auto"
                >
                  <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
              </td>
            </tr>

            <tr v-if="!isLoading && danhSachSuDung.length === 0">
              <td colspan="7" class="p-16 text-center text-gray-400 font-medium">
                Không có dữ liệu giao dịch gói tin.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-xs text-gray-500 font-bold uppercase">
          Hiển thị trang {{ pagination.current_page }}
        </span>
        <div class="flex gap-1">
          <button
            @click="loadDữLiệu(pagination.current_page - 1)"
            :disabled="pagination.current_page === 1"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition text-sm shadow-sm"
          >
            ‹
          </button>
          
          <button
            v-for="p in pagination.last_page" :key="p"
            @click="loadDữLiệu(p)"
            :class="p === pagination.current_page ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100'"
            class="w-9 h-9 border rounded-lg transition text-sm font-bold flex items-center justify-center shadow-sm"
          >
            {{ p }}
          </button>

          <button
            @click="loadDữLiệu(pagination.current_page + 1)"
            :disabled="pagination.current_page === pagination.last_page"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition text-sm shadow-sm"
          >
            ›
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
      danhSachSuDung: [],
      isLoading: true,
      filter: {
        search: "",
        status: "",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
    };
  },

  mounted() {
    this.loadDữLiệu(1);
  },

  methods: {
    loadDữLiệu(page = 1) {
      this.isLoading = true;
      const params = {
        page: page,
        per_page: 10,
        search: this.filter.search,
        status: this.filter.status,
      };

      // API này bạn cần kiểm tra lại endpoint ở Backend (thường là bảng trung gian người dùng - gói)
      axios
        .get("/admin/nguoi-dung-goi-tin/data", { params })
        .then((res) => {
          if (res.data && res.data.data) {
            const data = res.data.data;
            this.danhSachSuDung = data.data || data;
            this.pagination = {
              current_page: data.current_page || 1,
              last_page: data.last_page || 1,
              total: data.total || 0,
            };
          }
        })
        .catch(() => {
          this.toaster.error("Lỗi khi tải dữ liệu sử dụng gói");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    isExpired(dateStr) {
      const expiryDate = new Date(dateStr);
      const today = new Date();
      return expiryDate < today;
    },

    formatCurrency(value) {
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    },

    formatDateTime(dateStr) {
      if (!dateStr) return "-";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },

    exportToExcel() {
      const data = this.danhSachSuDung.map((i) => ({
        "Người dùng": i.ten_nguoi_dung,
        "Gói": i.ten_goi,
        "Giá": i.gia_tien,
        "Số tin còn": i.so_tin_con_lai,
        "Hết hạn": this.formatDateTime(i.ngay_ket_thuc),
        "Trạng thái": this.isExpired(i.ngay_ket_thuc) ? "Hết hạn" : "Còn hạn",
      }));

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "GoiSuDung");
      XLSX.writeFile(wb, "Bao_Cao_Su_Dung_Goi.xlsx");
      this.toaster.success("Đã xuất báo cáo Excel");
    },

    xoaGiaoDich(id) {
        if(!confirm("Hủy bỏ quyền lợi gói tin của người dùng này?")) return;
        this.toaster.warning("Đang xử lý thu hồi gói...");
        // API DELETE tương ứng ở Backend
    }
  },
};
</script>

<style scoped>
.form-check-input:checked {
  background-color: #2563eb;
}
</style>