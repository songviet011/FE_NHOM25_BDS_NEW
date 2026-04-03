<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Duyệt Tin Bất Động Sản</h2>
        <p class="text-gray-500 text-sm mt-1">
          Kiểm tra và phê duyệt các bài đăng mới từ Môi giới và Khách hàng.
        </p>
      </div>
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
          @keyup.enter="loadBDS(1)"
          placeholder="Tìm tiêu đề tin, địa chỉ hoặc người đăng..."
          class="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
      </div>

      <select
        v-model="filter.is_duyet"
        @change="loadBDS(1)"
        class="border border-gray-200 rounded-lg px-4 py-2 text-gray-600 outline-none"
      >
        <option value="">Tất cả trạng thái</option>
        <option value="0">Chờ duyệt ⏳</option>
        <option value="1">Đã duyệt ✅</option>
      </select>

      <button
        @click="loadBDS(1)"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 font-semibold transition shadow-sm"
      >
        Lọc tin
      </button>
    </div>

    <div
      class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full text-left align-middle border-collapse">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider"
              >
                Thông tin BĐS
              </th>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider"
              >
                Người đăng
              </th>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-right"
              >
                Giá niêm yết
              </th>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center"
              >
                Ngày đăng
              </th>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center"
              >
                Trạng thái
              </th>
              <th
                class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center"
              >
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td
                colspan="6"
                class="p-12 text-center text-gray-500 font-medium"
              >
                <div
                  class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"
                ></div>
                <div>Đang kiểm tra kho tin...</div>
              </td>
            </tr>

            <tr
              v-for="item in danhSachBDS"
              :key="item.id"
              class="border-b hover:bg-blue-50/20 transition"
            >
              <td class="p-4">
                <div class="flex items-center gap-4">
                  <div
                    class="w-20 h-14 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 shadow-sm border border-gray-100"
                  >
                    <img
                      :src="
                        item.hinh_anh ||
                        'https://via.placeholder.com/150x100?text=No+Image'
                      "
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div class="max-w-[300px]">
                    <div
                      class="font-bold text-gray-800 text-sm truncate"
                      :title="item.tieu_de"
                    >
                      {{ item.tieu_de }}
                    </div>
                    <div
                      class="text-[11px] text-gray-400 flex items-center gap-1 mt-1"
                    >
                      <i class="fa-solid fa-location-dot"></i>
                      {{ item.dia_chi || "Chưa cập nhật" }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <img
                    :src="`https://ui-avatars.com/api/?name=${item.moi_gioi?.ten}&background=random`"
                    class="w-8 h-8 rounded-full"
                  />
                  <span class="font-bold text-gray-700 text-sm">
                    {{ item.moi_gioi ? item.moi_gioi.ten : "Ẩn danh" }}
                  </span>
                </div>
              </td>
              <td class="p-4 text-right font-black text-blue-600 text-sm">
                {{ formatCurrency(item.gia_ban) }}
              </td>
              <td class="p-4 text-center text-xs text-gray-500 font-medium">
                {{ formatDateTime(item.created_at) }}
              </td>
              <td class="p-4 text-center">
                <span
                  :class="
                    item.is_duyet
                      ? 'bg-green-100 text-green-600 border-green-200'
                      : 'bg-orange-100 text-orange-600 border-orange-200'
                  "
                  class="px-3 py-1 rounded-full text-[10px] font-black uppercase border"
                >
                  {{ item.is_duyet ? "Đã duyệt" : "Chờ duyệt" }}
                </span>
              </td>
              <td class="p-4">
                <div class="flex justify-center gap-2">
                  <button
                    v-if="!item.is_duyet"
                    @click="duyetTin(item)"
                    class="bg-emerald-500 text-white w-8 h-8 rounded-lg hover:bg-emerald-600 transition shadow-sm"
                    title="Phê duyệt bài đăng"
                  >
                    <i class="fa-solid fa-check text-xs"></i>
                  </button>

                  <button
                    class="bg-blue-50 text-blue-600 w-8 h-8 rounded-lg hover:bg-blue-600 hover:text-white transition shadow-sm border border-blue-100"
                  >
                    <i class="fa-solid fa-eye text-xs"></i>
                  </button>

                  <button
                    @click="xoaTin(item.id)"
                    class="bg-red-50 text-red-500 w-8 h-8 rounded-lg hover:bg-red-600 hover:text-white transition shadow-sm border border-red-100"
                  >
                    <i class="fa-solid fa-trash-can text-xs"></i>
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="!isLoading && danhSachBDS.length === 0">
              <td colspan="6" class="p-20 text-center text-gray-400 italic">
                <i
                  class="fa-regular fa-folder-open text-4xl mb-3 block opacity-20"
                ></i>
                Không tìm thấy tin đăng nào cần xử lý.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-xs font-bold text-gray-400 uppercase italic">
          Trang {{ pagination.current_page }} / {{ pagination.last_page }}
        </span>
        <div class="flex gap-1">
          <button
            @click="loadBDS(pagination.current_page - 1)"
            :disabled="pagination.current_page === 1"
            class="w-10 h-10 border rounded-xl bg-white hover:bg-gray-100 disabled:opacity-30 transition flex items-center justify-center shadow-sm"
          >
            ‹
          </button>
          <button
            @click="loadBDS(pagination.current_page + 1)"
            :disabled="pagination.current_page === pagination.last_page"
            class="w-10 h-10 border rounded-xl bg-white hover:bg-gray-100 disabled:opacity-30 transition flex items-center justify-center shadow-sm"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "../../../axios/config";
import { createToaster } from "@meforma/vue-toaster";

export default {
  data() {
    return {
      toaster: createToaster({ position: "top-right" }),
      danhSachBDS: [],
      isLoading: true,
      filter: {
        search: "",
        is_duyet: "", // 0: chờ duyệt, 1: đã duyệt
      },
      pagination: {
        current_page: 1,
        last_page: 1,
        total: 0,
      },
    };
  },

  mounted() {
    this.loadBDS(1);
  },

  methods: {
    loadBDS(page = 1) {
      this.isLoading = true;
      const params = {
        page: page,
        per_page: 10,
        search: this.filter.search,
        is_duyet: this.filter.is_duyet,
      };

      axios
        .get("/admin/bds/data", { params })
        .then((res) => {
          if (res.data && res.data.data) {
            const data = res.data.data;
            this.danhSachBDS = data.data || data;
            this.pagination = {
              current_page: data.current_page || 1,
              last_page: data.last_page || 1,
              total: data.total || 0,
            };
          }
        })
        .catch(() => {
          this.toaster.error("Lỗi khi kết nối kho dữ liệu tin đăng");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    duyetTin(item) {
      if (!confirm(`Xác nhận phê duyệt tin: "${item.tieu_de}"?`)) return;

      axios
        .post("/admin/bds/status", { id: item.id })
        .then(() => {
          this.toaster.success("Đã phê duyệt tin đăng thành công!");
          item.is_duyet = 1; // Cập nhật UI ngay lập tức
        })
        .catch(() => {
          this.toaster.error("Lỗi hệ thống khi phê duyệt");
        });
    },

    xoaTin(id) {
      if (!confirm("Xóa bài đăng này khỏi hệ thống?")) return;
      axios.post("/admin/bds/delete", { id }).then(() => {
        this.toaster.success("Đã gỡ bài đăng");
        this.loadBDS(this.pagination.current_page);
      });
    },

    formatCurrency(value) {
      if (!value) return "Thỏa thuận";
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    },

    formatDateTime(dateStr) {
      if (!dateStr) return "-";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },
  },
};
</script>

<style scoped>
/* Chỉnh ảnh BĐS cho chuyên nghiệp */
img {
  transition: transform 0.5s;
}
tr:hover img {
  transform: scale(1.1);
}
</style>