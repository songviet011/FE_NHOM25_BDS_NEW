<template>
  <div class="p-6 bg-gray-100 min-h-screen" style="margin-top: 30px;">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Lịch sử Giao dịch Hệ thống</h2>
        <p class="text-gray-500 text-sm mt-1">Tra cứu và quản lý toàn bộ danh sách nạp tiền, mua gói của người dùng.</p>
      </div>
      <button
        class="bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700 transition font-bold flex items-center gap-2"
        @click="exportToExcel"
      >
        <i class="fa-solid fa-file-excel"></i> Xuất Lịch sử (Excel)
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="bg-white p-5 rounded-2xl shadow-sm border-b-4 border-blue-500">
        <div class="text-gray-400 text-[10px] font-bold uppercase">Tổng giá trị giao dịch</div>
        <div class="text-2xl font-black text-gray-800 mt-1">{{ formatCurrency(statistics.total_revenue) }}</div>
      </div>
      <div class="bg-white p-5 rounded-2xl shadow-sm border-b-4 border-emerald-500">
        <div class="text-gray-400 text-[10px] font-bold uppercase">Số lượng giao dịch</div>
        <div class="text-2xl font-black text-emerald-600 mt-1">{{ statistics.total_deals }} lượt</div>
      </div>
      <div class="bg-white p-5 rounded-2xl shadow-sm border-b-4 border-orange-500">
        <div class="text-gray-400 text-[10px] font-bold uppercase">Giao dịch mới (24h)</div>
        <div class="text-2xl font-black text-orange-500 mt-1">+12 đơn</div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-4 mb-6 flex gap-3 items-end border border-gray-100">
      <div class="flex-1">
        <label class="block text-[11px] font-bold text-gray-400 uppercase mb-1">Tìm kiếm giao dịch</label>
        <input
          v-model="filter.search"
          @keyup.enter="loadGiaoDich(1)"
          placeholder="Nhập mã GD, tên khách hàng..."
          class="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
      </div>

      <div class="w-48">
        <label class="block text-[11px] font-bold text-gray-400 uppercase mb-1">Thời gian</label>
        <select v-model="filter.range" @change="loadGiaoDich(1)" class="w-full border border-gray-200 rounded-lg px-3 py-2 outline-none">
          <option value="year">Tất cả trong năm</option>
          <option value="month">Tháng hiện tại</option>
          <option value="week">7 ngày gần nhất</option>
        </select>
      </div>

      <button
        @click="loadGiaoDich(1)"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 font-bold transition"
      >
        Lọc
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left align-middle border-collapse">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider">Mã Giao dịch</th>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider">Người thực hiện</th>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Nội dung</th>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-right">Số tiền</th>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Thời gian</th>
              <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td colspan="6" class="p-20 text-center text-gray-500">Đang tải lịch sử...</td>
            </tr>

            <tr v-for="item in danhSachGiaoDich" :key="item.id" class="border-b hover:bg-blue-50/20 transition">
              <td class="p-4 font-mono text-xs text-blue-600 font-bold">#{{ item.ma_giao_dich || 'GD' + item.id }}</td>
              <td class="p-4">
                <div class="flex items-center gap-3">
  <img :src="`https://ui-avatars.com/api/?name=${item.moi_gioi?.ten}&background=random`" class="w-8 h-8 rounded-full" />
  <span class="font-bold text-gray-700 text-sm">
      {{ item.moi_gioi ? item.moi_gioi.ten : 'Ẩn danh' }}
  </span>
</div>
              </td>
              <td class="p-4 text-center">
                <span class="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[10px] font-bold uppercase border border-blue-100">
    {{ item.goi_tin ? item.goi_tin.ten_goi : 'Nạp Ví' }}
</span>
              </td>
              <td class="p-4 text-right font-black text-gray-800">
                {{ formatCurrency(item.so_tien) }}
              </td>
              <td class="p-4 text-center text-xs text-gray-500">
                {{ formatDateTime(item.created_at) }}
              </td>
              <td class="p-4 text-center">
                <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                  Hoàn tất
                </span>
              </td>
            </tr>

            <tr v-if="!isLoading && danhSachGiaoDich.length === 0">
              <td colspan="6" class="p-16 text-center text-gray-400 italic font-medium">Không tìm thấy dữ liệu giao dịch.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-xs font-bold text-gray-400 uppercase">Trang {{ pagination.current_page }} / {{ pagination.last_page }}</span>
        <div class="flex gap-1">
          <button @click="loadGiaoDich(pagination.current_page - 1)" :disabled="pagination.current_page === 1" class="px-3 py-1 border rounded bg-white hover:bg-gray-100 transition shadow-sm disabled:opacity-30">‹</button>
          <button @click="loadGiaoDich(pagination.current_page + 1)" :disabled="pagination.current_page === pagination.last_page" class="px-3 py-1 border rounded bg-white hover:bg-gray-100 transition shadow-sm disabled:opacity-30">›</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "../../../axios/config";
import { createToaster } from "@meforma/vue-toaster";
import * as XLSX from "xlsx";

export default {
  data() {
    return {
      toaster: createToaster({ position: "top-right" }),
      danhSachGiaoDich: [],
      isLoading: true,
      statistics: {
        total_revenue: 0,
        total_deals: 0,
      },
      filter: {
        search: "",
        range: "year",
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
    };
  },

  mounted() {
    this.loadGiaoDich(1);
    this.fetchStatistics();
  },

  methods: {
    loadGiaoDich(page = 1) {
      this.isLoading = true;
      const params = {
        page: page,
        per_page: 10,
        search: this.filter.search,
        range: this.filter.range
      };

      axios.get("/admin/giao-dich/data", { params })
        .then((res) => {
    if (res.data && res.data.status === 1) {
        this.danhSachGiaoDich = res.data.data.data;
        this.pagination = {
            current_page: res.data.data.current_page,
            last_page: res.data.data.last_page,
            total: res.data.data.total,
        };
        // FIX LỖI NaN: Gán giá trị thống kê từ Backend trả về
        this.statistics.total_revenue = res.data.total_revenue;
        this.statistics.total_deals = res.data.total_deals;
    }
})
        .finally(() => {
          this.isLoading = false;
        });
    },

    fetchStatistics() {
        axios.post("/admin/doanh-thu", {
            start_date: "2026-01-01",
            end_date: "2026-12-31"
        }).then(res => {
            this.statistics.total_revenue = res.data.tong_so_tien;
            this.statistics.total_deals = res.data.tong_giao_dich || 0;
        });
    },

    formatCurrency(value) {
      return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);
    },

    formatDateTime(dateStr) {
      if (!dateStr) return "-";
      return new Date(dateStr).toLocaleDateString("vi-VN") + " " + new Date(dateStr).toLocaleTimeString("vi-VN", {hour: '2-digit', minute:'2-digit'});
    },

    exportToExcel() {
      const data = this.danhSachGiaoDich.map((i) => ({
        "Mã Giao dịch": i.ma_giao_dich,
        "Người thực hiện": i.ten_nguoi_dung,
        "Số tiền": i.so_tien,
        "Thời gian": this.formatDateTime(i.created_at),
      }));
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "LichSuGiaoDich");
      XLSX.writeFile(wb, "Lich_Su_Giao_Dich.xlsx");
    },
  },
};
</script>