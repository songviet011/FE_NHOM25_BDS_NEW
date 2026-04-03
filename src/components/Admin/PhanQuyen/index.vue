<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Phân quyền Hệ thống</h2>
        <p class="text-gray-500 text-sm mt-1">Quản lý các vai trò (Roles) và giới hạn quyền truy cập của từng nhân sự.</p>
      </div>
      <button
        class="bg-indigo-600 text-white px-5 py-2 rounded-xl shadow hover:bg-indigo-700 transition font-bold flex items-center gap-2"
        @click="moModalThemVaiTro"
      >
        <i class="fa-solid fa-shield-halved"></i> + Thêm Vai Trò
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
        <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">A</div>
        <div>
          <div class="text-xs text-gray-400 font-bold uppercase">Quản trị viên</div>
          <div class="text-lg font-black text-gray-700">01</div>
        </div>
      </div>
      <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
        <div class="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold">M</div>
        <div>
          <div class="text-xs text-gray-400 font-bold uppercase">Môi giới</div>
          <div class="text-lg font-black text-gray-700">12</div>
        </div>
      </div>
      <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
        <div class="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center font-bold">K</div>
        <div>
          <div class="text-xs text-gray-400 font-bold uppercase">Khách hàng</div>
          <div class="text-lg font-black text-gray-700">136</div>
        </div>
      </div>
      <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
        <div class="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center font-bold">?</div>
        <div>
          <div class="text-xs text-gray-400 font-bold uppercase">Chưa cấp quyền</div>
          <div class="text-lg font-black text-gray-700">05</div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      <div class="lg:col-span-4">
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-4 border-b bg-gray-50 font-bold text-gray-700 text-sm uppercase tracking-wider">
            Danh sách Vai trò
          </div>
          <div class="p-2">
            <div 
              v-for="role in danhSachVaiTro" 
              :key="role.id"
              @click="vaiTroDangChon = role"
              :class="vaiTroDangChon.id === role.id ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' : 'hover:bg-gray-50 border-transparent text-gray-600'"
              class="flex items-center justify-between p-3 mb-1 rounded-lg cursor-pointer border transition-all"
            >
              <div class="flex items-center gap-3">
                <i class="fa-solid fa-user-gear opacity-50"></i>
                <span class="font-bold text-sm">{{ role.ten_vai_tro }}</span>
              </div>
              <i class="fa-solid fa-chevron-right text-[10px] opacity-30"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
          <div class="p-4 border-b bg-white flex justify-between items-center">
            <h3 class="font-bold text-gray-800">
              Quyền hạn của: <span class="text-indigo-600">{{ vaiTroDangChon.ten_vai_tro }}</span>
            </h3>
            <button 
              @click="luuPhanQuyen"
              class="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-700 transition"
            >
              LƯU CẤU HÌNH
            </button>
          </div>

          <div class="p-0">
            <table class="w-full text-left align-middle border-collapse">
              <thead class="bg-gray-50 border-b">
                <tr>
                  <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider">Chức năng hệ thống</th>
                  <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Xem</th>
                  <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Thêm/Sửa</th>
                  <th class="p-4 text-xs text-gray-400 uppercase font-bold tracking-wider text-center">Xóa</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="module in danhSachModule" :key="module.id" class="border-b hover:bg-gray-50/50 transition">
                  <td class="p-4">
                    <div class="font-bold text-gray-700 text-sm">{{ module.ten_module }}</div>
                    <div class="text-[10px] text-gray-400 uppercase font-medium">{{ module.slug }}</div>
                  </td>
                  <td class="p-4 text-center">
                    <input type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer" v-model="module.can_view">
                  </td>
                  <td class="p-4 text-center">
                    <input type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer" v-model="module.can_edit">
                  </td>
                  <td class="p-4 text-center">
                    <input type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer" v-model="module.can_delete">
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div v-if="danhSachModule.length === 0" class="p-20 text-center text-gray-300 italic">
            Chọn một vai trò bên trái để cấu hình quyền hạn.
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import axios from "../../../../axios/config";
import { createToaster } from "@meforma/vue-toaster";

export default {
  data() {
    return {
      toaster: createToaster({ position: "top-right" }),
      isLoading: false,
      vaiTroDangChon: { id: 1, ten_vai_tro: "Quản trị viên tối cao" },
      danhSachVaiTro: [
        { id: 1, ten_vai_tro: "Quản trị viên tối cao" },
        { id: 2, ten_vai_tro: "Quản lý nội dung" },
        { id: 3, ten_vai_tro: "Chăm sóc khách hàng" },
        { id: 4, ten_vai_tro: "Kế toán hệ thống" },
      ],
      danhSachModule: [
        { id: 1, ten_module: "Quản lý Người dùng", slug: "user_management", can_view: true, can_edit: true, can_delete: true },
        { id: 2, ten_module: "Duyệt Tin BĐS", slug: "post_approval", can_view: true, can_edit: true, can_delete: false },
        { id: 3, ten_module: "Quản lý Gói tin", slug: "package_management", can_view: true, can_edit: false, can_delete: false },
        { id: 4, ten_module: "Lịch sử Giao dịch", slug: "transaction_history", can_view: true, can_edit: false, can_delete: false },
        { id: 5, ten_module: "Cấu hình Phân quyền", slug: "permission_settings", can_view: true, can_edit: true, can_delete: true },
      ]
    };
  },

  methods: {
    luuPhanQuyen() {
      this.toaster.success("Đã cập nhật phân quyền cho " + this.vaiTroDangChon.ten_vai_tro);
      // Gọi API POST /admin/phan-quyen/update ở đây
    },
    moModalThemVaiTro() {
      this.toaster.info("Mở form thêm vai trò mới!");
    }
  }
};
</script>

<style scoped>
/* Tinh chỉnh checkbox cho đẹp */
input[type="checkbox"] {
  accent-color: #4f46e5;
}
</style>