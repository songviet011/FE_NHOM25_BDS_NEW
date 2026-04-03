<template>
  <div class="p-6 bg-gray-100 min-h-screen" style="margin-top: 30px">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Lịch sử Mua Gói tin</h2>
        <p class="text-gray-500 text-sm mt-1">
          Quản lý và theo dõi các phiên đăng ký gói cước của Môi giới.
        </p>
      </div>
      <button
        class="bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700 transition font-bold flex items-center gap-2"
        @click="exportToExcel"
      >
        <i class="fa-solid fa-file-excel"></i> Xuất Báo Cáo
      </button>
    </div>

    <div
      class="bg-white rounded-xl shadow p-4 mb-6 flex gap-4 items-center border border-gray-100"
    >
      <div class="flex-1 relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          >🔍</span
        >
        <input
          v-model="filter.search"
          @keyup.enter="loadData(1)"
          placeholder="Tìm tên môi giới hoặc tên gói..."
          class="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
      </div>

      <button
        @click="loadData(1)"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 font-semibold transition shadow-sm"
      >
        Lọc
      </button>
    </div>

    <div
      class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="p-4 border-b bg-white flex justify-between items-center">
        <h3 class="font-bold text-gray-700">Danh sách đăng ký</h3>
        <span
          class="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold"
        >
          Tổng cộng: {{ pagination.total }} lượt mua
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left align-middle border-collapse">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider"
              >
                Môi giới
              </th>
              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center"
              >
                Gói tin
              </th>

              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center"
              >
                Ngày mua
              </th>
              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center"
              >
                Ngày hết hạn
              </th>

              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center"
              >
                Trạng thái
              </th>

              <th
                class="p-4 text-xs text-gray-500 uppercase font-bold tracking-wider text-center"
              >
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in danhSachSuDung"
              :key="item.id"
              class="border-b hover:bg-blue-50/30 transition text-sm"
            >
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <img
                    :src="`https://ui-avatars.com/api/?name=${item.moi_gioi?.ten}&background=random`"
                    class="w-9 h-9 rounded-full shadow-sm"
                  />
                  <div class="font-bold text-gray-800">
                    {{ item.moi_gioi?.ten }}
                  </div>
                </div>
              </td>
              <td class="p-4 text-center font-semibold text-indigo-600">
                {{ item.goi_tin?.ten_goi }}
              </td>

              <td class="p-4 text-center text-gray-600">
                {{ formatDateTime(item.ngay_bat_dau) }}
              </td>
              <td
                class="p-4 text-center font-bold"
                :class="
                  isExpired(item.ngay_ket_thuc)
                    ? 'text-red-500'
                    : 'text-gray-600'
                "
              >
                {{ formatDateTime(item.ngay_ket_thuc) }}
              </td>

              <td class="p-4 text-center">
                <span
                  :class="
                    !isExpired(item.ngay_ket_thuc)
                      ? 'bg-green-100 text-green-600 border-green-200'
                      : 'bg-red-100 text-red-600 border-red-200'
                  "
                  class="px-3 py-1 rounded-full text-[10px] font-black uppercase border"
                >
                  {{ !isExpired(item.ngay_ket_thuc) ? "Hiệu lực" : "Hết hạn" }}
                </span>
              </td>

              <td class="p-4 text-center">
                <button
                  @click="thongBaoMoiGioi(item)"
                  class="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-600 hover:text-white transition text-xs font-bold flex items-center gap-2 mx-auto"
                >
                  <i class="fa-solid fa-bell"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-xs text-gray-500 font-bold uppercase italic">
          Trang {{ pagination.current_page }} / {{ pagination.last_page }}
        </span>
        <div class="flex gap-1">
          <button
            @click="loadData(pagination.current_page - 1)"
            :disabled="pagination.current_page === 1"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition shadow-sm"
          >
            ‹
          </button>
          <button
            @click="loadData(pagination.current_page + 1)"
            :disabled="pagination.current_page === pagination.last_page"
            class="px-3 py-1.5 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 transition shadow-sm"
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
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
    };
  },

  mounted() {
    this.loadData(1);
  },

  methods: {
    loadData(page = 1) {
      this.isLoading = true;
      const params = {
        page: page,
        per_page: 10,
        search: this.filter.search,
      };

      axios
        .get("/admin/goi-tin/lich-su-mua", { params })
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
          this.toaster.error("Lỗi khi tải lịch sử mua gói");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    isExpired(dateStr) {
      if (!dateStr) return false;
      return new Date(dateStr) < new Date();
    },

    formatDateTime(dateStr) {
      if (!dateStr) return "-";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },

    thongBaoMoiGioi(item) {
      this.toaster.info(
        `Đã gửi yêu cầu thông báo tới môi giới: ${item.moi_gioi?.ten}`
      );
      // Chức năng thông báo (Gửi mail/Push) sẽ được cài đặt sau
    },

    exportToExcel() {
      const data = this.danhSachSuDung.map((i) => ({
        "Môi giới": i.moi_gioi?.ten,
        "Gói tin": i.goi_tin?.ten_goi,
        "Ngày mua": this.formatDateTime(i.ngay_bat_dau),
        "Ngày hết hạn": this.formatDateTime(i.ngay_ket_thuc),
        "Tình trạng": this.isExpired(i.ngay_ket_thuc) ? "Hết hạn" : "Còn hạn",
      }));

      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "LichSuMua");
      XLSX.writeFile(wb, "Lich_Su_Mua_Goi_Tin.xlsx");
      this.toaster.success("Đã xuất báo cáo Excel");
    },
  },
};
</script>