<template>
  <div
    class="container-fluid p-4"
    style="background-color: #f8fafc; min-height: 100vh"
  >
    <section
      class="card border-0 mb-4 shadow-sm"
      style="
        border-radius: 24px;
        background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%);
        color: #ffffff;
      "
    >
      <div
        class="card-body p-4 p-md-5 d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-4"
      >
        <div>
          <p
            class="text-uppercase fw-semibold mb-2"
            style="
              font-size: 13px;
              letter-spacing: 0.08em;
              color: rgba(255, 255, 255, 0.72);
            "
          >
            Bảng điều khiển
          </p>
          <h1 class="fw-bold mb-3" style="font-size: 30px">
            Tổng quan vận hành hệ thống
          </h1>
          <p
            class="mb-0"
            style="
              max-width: 640px;
              font-size: 15px;
              line-height: 1.7;
              color: rgba(255, 255, 255, 0.82);
            "
          >
            Theo dõi hiệu suất kinh doanh, trạng thái xử lý hồ sơ và các đầu
            việc ưu tiên trong ngày.
          </p>
        </div>
        <div
          class="p-3"
          style="
            min-width: 180px;
            border-radius: 18px;
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(8px);
          "
        >
          <span
            class="d-block text-center"
            style="font-size: 12px; color: rgba(255, 255, 255, 0.72)"
            >Cập nhật gần nhất</span
          >
          <strong class="d-block text-center">{{ thoiGianCapNhat }}</strong>
        </div>
      </div>
    </section>

    <section class="row g-4 mb-4">
      <div
        class="col-12 col-sm-6 col-xl-3"
        v-for="item in kpiCards"
        :key="item.id"
      >
        <article
          class="card border-0 shadow-sm h-100"
          style="border-radius: 22px"
        >
          <div class="card-body p-4 d-flex align-items-center gap-3">
            <div
              class="d-flex align-items-center justify-content-center"
              :style="{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                fontSize: '24px',
                ...getIconStyle(item.tone),
              }"
            >
              <i :class="item.icon"></i>
            </div>
            <div class="flex-grow-1">
              <p class="mb-1" style="color: #64748b; font-size: 14px">
                {{ item.label }}
              </p>
              <h3 class="fw-bold mb-1" style="color: #0f172a; font-size: 28px">
                {{ item.value }}
              </h3>
              <p
                class="mb-0 fw-semibold d-flex align-items-center gap-1"
                style="font-size: 13px"
                :class="
                  item.changeType === 'is-up' ? 'text-success' : 'text-danger'
                "
              >
                <i
                  :class="
                    item.changeType === 'is-up'
                      ? 'bx bx-trending-up'
                      : 'bx bx-trending-down'
                  "
                ></i>
                {{ item.change }}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="row g-4 mb-4">
      <div class="col-12 col-xl-8">
        <div class="card border-0 shadow-sm h-100" style="border-radius: 22px">
          <div class="card-body p-4">
            <div
              class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-start gap-3 mb-4"
            >
              <div>
                <h2
                  class="fw-bold mb-1"
                  style="color: #0f172a; font-size: 20px"
                >
                  Phân tích tăng trưởng theo tháng
                </h2>
                <p class="mb-0" style="color: #64748b; font-size: 14px">
                  Hiệu suất khách hàng, giao dịch và doanh thu 6 tháng gần nhất
                </p>
              </div>
              <div
                class="px-3 py-2 fw-bold"
                style="
                  border-radius: 999px;
                  background: #eff6ff;
                  color: #2563eb;
                  font-size: 12px;
                "
              >
                6 tháng
              </div>
            </div>
            <div id="dashboard-main-chart" style="min-height: 365px"></div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-4">
        <div class="card border-0 shadow-sm h-100" style="border-radius: 22px">
          <div class="card-body p-4">
            <div class="mb-4">
              <h2 class="fw-bold mb-1" style="color: #0f172a; font-size: 20px">
                Trạng thái duyệt
              </h2>
              <p class="mb-0" style="color: #64748b; font-size: 14px">
                Phân bổ hồ sơ đang xử lý trong hệ thống
              </p>
            </div>
            <div id="dashboard-status-chart" style="min-height: 280px"></div>

            <div class="d-flex flex-column gap-2 mt-3">
              <div
                v-for="item in statusItems"
                :key="item.label"
                class="d-flex align-items-center gap-3 p-3"
                style="border-radius: 16px; background: #f8fafc"
              >
                <span
                  :style="{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    flexShrink: 0,
                  }"
                ></span>
                <div class="d-flex flex-column">
                  <strong style="color: #0f172a; font-size: 15px">{{
                    item.value
                  }}</strong>
                  <span style="color: #64748b; font-size: 13px">{{
                    item.label
                  }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="row g-4">
      <div class="col-12 col-xl-6">
        <div class="card border-0 shadow-sm h-100" style="border-radius: 22px">
          <div class="card-body p-4">
            <div class="mb-4">
              <h2 class="fw-bold mb-1" style="color: #0f172a; font-size: 20px">
                Hoạt động gần đây
              </h2>
              <p class="mb-0 text-muted" style="font-size: 14px">
                Tương tác của khách hàng với các bài đăng của bạn
              </p>
            </div>

            <div class="d-flex flex-column gap-3">
              <article
                v-for="activity in activities"
                :key="activity.id"
                class="d-flex align-items-start gap-3 p-3 border-0 transition"
                style="border-radius: 18px; background: #f8fafc"
              >
                <div class="avatar-wrapper flex-shrink-0">
                  <img
                    :src="activity.avatar"
                    class="rounded-circle"
                    style="width: 45px; height: 45px; object-fit: cover ;border: 2px solid #fff shadow-sm"
                  />
                </div>

                <div class="flex-grow-1">
                  <p
                    class="mb-1 text-dark"
                    style="font-size: 14px; line-height: 1.5"
                  >
                    <span class="fw-bold text-indigo-600">{{
                      activity.name
                    }}</span>
                    {{ activity.title }}
                  </p>

                  <div class="d-flex align-items-center gap-3">
                    <span class="text-muted text-[12px]"
                      ><i class="fa-regular fa-clock me-1"></i
                      >{{ activity.time }}</span
                    >
                    <span
                      class="badge bg-indigo-100 text-indigo-600 border-0 rounded-pill px-2 py-1"
                      style="font-size: 10px"
                    >
                      <i class="fa-solid fa-heart me-1"></i>{{ activity.type }}
                    </span>
                  </div>
                </div>

                <button class="btn btn-light btn-sm rounded-circle shadow-sm">
                  <i
                    class="fa-solid fa-chevron-right text-muted"
                    style="font-size: 10px"
                  ></i>
                </button>
              </article>

              <div v-if="activities.length === 0" class="text-center py-5">
                <i class="fa-solid fa-bell-slash text-gray-200 fs-1 mb-3"></i>
                <p class="text-muted">Chưa có tương tác mới nào.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-xl-6">
        <div class="card border-0 shadow-sm h-100" style="border-radius: 22px">
          <div class="card-body p-4">
            <div class="mb-4">
              <h2 class="fw-bold mb-1" style="color: #0f172a; font-size: 20px">
                Công việc ưu tiên
              </h2>
              <p class="mb-0" style="color: #64748b; font-size: 14px">
                Danh sách nhiệm vụ cần xử lý trong hôm nay
              </p>
            </div>
            <div class="d-flex flex-column gap-3">
              <article
                v-for="task in quickTasks"
                :key="task.id"
                class="d-flex align-items-start gap-3 p-3"
                style="border-radius: 18px; background: #f8fafc"
              >
                <div
                  class="d-flex align-items-center justify-content-center"
                  :style="{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    fontSize: '20px',
                    flexShrink: 0,
                    background: task.completed ? '#dcfce7' : '#dbeafe',
                    color: task.completed ? '#16a34a' : '#2563eb',
                  }"
                >
                  <i
                    :class="task.completed ? 'bx bx-check' : 'bx bx-time-five'"
                  ></i>
                </div>

                <div class="flex-grow-1">
                  <h3
                    class="fw-bold mb-1"
                    style="color: #0f172a; font-size: 16px"
                  >
                    {{ task.title }}
                  </h3>
                  <p
                    class="mb-0"
                    style="color: #64748b; line-height: 1.6; font-size: 14px"
                  >
                    {{ task.description }}
                  </p>
                </div>

                <span
                  class="px-3 py-2 fw-bold text-center"
                  :style="{
                    borderRadius: '999px',
                    fontSize: '12px',
                    minWidth: '88px',
                    flexShrink: 0,
                    ...getPriorityStyle(task.priorityClass),
                  }"
                >
                  {{ task.priority }}
                </span>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import axios from "../../../axios/config";
import ApexCharts from "apexcharts";
import { createToaster } from "@meforma/vue-toaster";

const toaster = createToaster({ position: "top-right" });

// --- STATE QUẢN LÝ DỮ LIỆU ---
const thoiGianCapNhat = ref("");
const kpiCards = ref([
  {
    id: 1,
    label: "Tổng khách hàng",
    value: "0",
    change: "...",
    changeType: "is-up",
    icon: "bx bx-user-voice",
    tone: "is-blue",
  },
  {
    id: 2,
    label: "Giao dịch thành công",
    value: "0",
    change: "...",
    changeType: "is-up",
    icon: "bx bx-check-shield",
    tone: "is-green",
  },
  {
    id: 3,
    label: "Hồ sơ chờ duyệt",
    value: "0",
    change: "...",
    changeType: "is-down",
    icon: "bx bx-folder-open",
    tone: "is-orange",
  },
  {
    id: 4,
    label: "Doanh thu ước tính",
    value: "0 đ",
    change: "...",
    changeType: "is-up",
    icon: "bx bx-line-chart",
    tone: "is-purple",
  },
]);

const statusItems = ref([
  { label: "Đã duyệt", value: "0%", color: "#3b82f6" },
  { label: "Chờ duyệt", value: "0%", color: "#f59e0b" },
]);

const activities = ref([]);
const quickTasks = ref([]);

// Biến lưu trữ chart
let mainChart = null;
let statusChart = null;

// --- HELPER: ĐỊNH DẠNG ---
const formatVND = (val) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    val
  );

const getIconStyle = (tone) => {
  const styles = {
    "is-blue": {
      color: "#2563eb",
      backgroundColor: "rgba(59, 130, 246, 0.12)",
    },
    "is-green": {
      color: "#059669",
      backgroundColor: "rgba(16, 185, 129, 0.12)",
    },
    "is-orange": {
      color: "#d97706",
      backgroundColor: "rgba(245, 158, 11, 0.14)",
    },
    "is-purple": {
      color: "#7c3aed",
      backgroundColor: "rgba(139, 92, 246, 0.14)",
    },
  };
  return styles[tone] || {};
};

const getPriorityStyle = (pClass) => {
  const styles = {
    "is-high": { color: "#dc2626", backgroundColor: "#fee2e2" },
    "is-medium": { color: "#d97706", backgroundColor: "#fef3c7" },
    "is-success": { color: "#16a34a", backgroundColor: "#dcfce7" },
  };
  return styles[pClass] || {};
};

// --- API: LẤY DỮ LIỆU ---
const fetchData = async () => {
  try {
    const payloadDate = { start_date: "2026-01-01", end_date: "2026-12-31" };

    // Gọi API
    const [resDT, resUser, resBDS, resGD] = await Promise.all([
      axios.post("/admin/doanh-thu", payloadDate),
      axios.post("/admin/user", payloadDate),
      axios.get("/admin/bds/data"),
      axios.get("/admin/giao-dich/data"),
    ]);

    // --- GÁN DỮ LIỆU ---
    kpiCards.value[0].value = resUser.data.tong_khach_hang || 0;
    kpiCards.value[1].value =
      resGD.data.data.total || resDT.data.tong_giao_dich || 0;

    const listBDS = resBDS.data.data.data || [];
    const pendingCount = listBDS.filter((item) => !item.is_duyet).length;
    kpiCards.value[2].value = pendingCount;
    kpiCards.value[3].value = formatVND(resDT.data.tong_so_tien || 0);

    // --- TÍNH TOÁN CHO BIỂU ĐỒ TRÒN ---
    const totalBDS = listBDS.length || 1;
    const approvedCount = listBDS.filter((item) => item.is_duyet).length;
    const approvedPer = Math.round((approvedCount / totalBDS) * 100);
    const pendingPer = 100 - approvedPer;

    statusItems.value[0].value = approvedPer + "%";
    statusItems.value[1].value = pendingPer + "%";

    // --- QUAN TRỌNG: GỌI VẼ BIỂU ĐỒ SAU KHI DỮ LIỆU ĐÃ CÓ ---
    // Dùng setTimeout(..., 0) hoặc nextTick để đảm bảo DOM đã nhận ID
    setTimeout(() => {
      renderMainChart(resDT.data.chi_tiet || []);
      renderStatusChart(approvedPer, pendingPer);
    }, 200);
  } catch (error) {
    console.error("Lỗi khi lấy dữ liệu:", error);
  }
};

// SỬA LẠI HÀM VẼ BIỂU ĐỒ ĐƯỜNG (Main Chart)
const renderMainChart = (dataAPI) => {
  const element = document.querySelector("#dashboard-main-chart");
  if (!element) return; // Nếu không tìm thấy ID thì thoát để tránh lỗi

  if (mainChart) mainChart.destroy(); // Hủy biểu đồ cũ nếu có

  // Kiểm tra nếu dataAPI trống thì lấy data mặc định để biểu đồ không bị trắng
  const chartData =
    dataAPI.length > 0 ? dataAPI.map((i) => i.so_tien) : [0, 0, 0, 0, 0, 0];
  const chartLabels =
    dataAPI.length > 0
      ? dataAPI.map((i) => "Th" + i.thang)
      : ["T1", "T2", "T3", "T4", "T5", "T6"];

  const options = {
    series: [{ name: "Doanh thu", data: chartData }],
    chart: { height: 360, type: "area", toolbar: { show: false } }, // Đổi sang 'area' cho đẹp giống mẫu
    colors: ["#1d4ed8"],
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.05 },
    },
    stroke: { curve: "smooth", width: 3 },
    xaxis: { categories: chartLabels },
    dataLabels: { enabled: false },
  };

  mainChart = new ApexCharts(element, options);
  mainChart.render();
};

// SỬA LẠI HÀM VẼ BIỂU ĐỒ TRÒN (Status Chart)
const renderStatusChart = (approvedPer, pendingPer) => {
  const element = document.querySelector("#dashboard-status-chart");
  if (!element) return;

  if (statusChart) statusChart.destroy();

  const options = {
    series: [approvedPer, pendingPer],
    chart: { type: "donut", height: 280 },
    labels: ["Đã duyệt", "Chờ duyệt"],
    colors: ["#3b82f6", "#f59e0b"],
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Trạng thái",
              formatter: () => approvedPer + "%",
            },
          },
        },
      },
    },
    legend: { show: false },
    dataLabels: { enabled: false },
  };

  statusChart = new ApexCharts(element, options);
  statusChart.render();
};

const capNhatGio = () => {
  const now = new Date();
  thoiGianCapNhat.value = `Hôm nay, ${String(now.getHours()).padStart(
    2,
    "0"
  )}:${String(now.getMinutes()).padStart(2, "0")}`;
};

onMounted(() => {
  capNhatGio();
  fetchData();
});

onUnmounted(() => {
  if (mainChart) mainChart.destroy();
  if (statusChart) statusChart.destroy();
});

const fetchRecentActivities = async () => {
  try {
    const res = await axios.get("/moi-gioi/recent-activities");
    if (res.data && res.data.status === 1) {
      // Chuyển đổi dữ liệu từ DB sang định dạng hiển thị của Card
      activities.value = res.data.data.map((item) => ({
        id: item.id,
        name: item.khach_hang?.ten || "Khách hàng ẩn danh",
        title: `đã yêu thích bài viết "${item.bat_dong_san?.tieu_de}" của bạn.`,
        time: formatTimeAgo(item.created_at), // Hàm tính: 5 phút trước, 1 giờ trước...
        type: "Yêu thích",
        avatar: `https://ui-avatars.com/api/?name=${item.khach_hang?.ten}&background=random`,
      }));
    }
  } catch (error) {
    console.error("Lỗi lấy hoạt động:", error);
  }
};

// Hàm bổ trợ định dạng thời gian (Cơ bản)
const formatTimeAgo = (dateStr) => {
  const date = new Date(dateStr);
  return (
    date.toLocaleDateString("vi-VN") +
    " " +
    date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
  );
};

onMounted(() => {
  fetchRecentActivities();
});
</script>