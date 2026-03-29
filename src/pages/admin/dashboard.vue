<template>
  <div>
    <div class="row g-4">
      <div
        class="col-lg-3 col-md-6 col-sm-12"
        v-for="item in stats"
        :key="item.id"
      >
        <div class="stat-card">
          <div class="card-top">
            <div class="icon" :style="{ background: item.color }">
              <i :class="item.icon"></i>
            </div>
            <span class="title-small">{{ item.title }}</span>
          </div>

          <h2>{{ item.value }}</h2>
        </div>
      </div>
    </div>
  </div>

  <!-- chart -->
    
</template>

<script setup>
const stats = [
  {
    id: 1,
    title: "Bất động sản",
    value: 120,
    icon: "bi bi-house",
    color: "#3b82f6",
  },
  {
    id: 2,
    title: "Người dùng",
    value: 80,
    icon: "bi bi-people",
    color: "#10b981",
  },
  {
    id: 3,
    title: "Giao dịch",
    value: 45,
    icon: "bi bi-cash",
    color: "#f59e0b",
  },
  {
    id: 4,
    title: "Doanh thu",
    value: "120tr",
    icon: "bi bi-graph-up",
    color: "#ef4444",
  },
];
</script>

<style scoped>
.title {
  color: white;
  margin-bottom: 25px;
}

/* card */
.stat-card {
  background: #1e293b;
  padding: 20px;
  border-radius: 16px;
  color: white;
  transition: 0.3s;
  position: relative;
  overflow: hidden;
  height: 100%;
}

/* hover xịn */
.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

/* top */
.card-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

/* icon */
.icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* title nhỏ */
.title-small {
  color: #94a3b8;
  font-size: 14px;
}
</style>