import { createRouter, createWebHistory } from 'vue-router';
import checkAdmin from './checkAdmin';
import checkMoGioi from './checkMoiGioi';
import checkKhachHang from './checkKhachHang';

const routes = [
	// Admin
	{
		path: "/admin/dang-nhap",
		component: () => import("../components/Admin/DangNhap/index.vue"),
		meta: { layout: "blank" },
	},
	{
		path: "/admin/trang-chu",
		component: () => import("../components/Admin/TrangChu/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/quan-ly-khach-hang",
		component: () => import("../components/Admin/QuanLyNguoiDung/KhachHang/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/quan-ly-moi-gioi",
		component: () => import("../components/Admin/QuanLyNguoiDung/MoiGioi/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/quan-ly-goi-tin-dang",
		component: () => import("../components/Admin/QuanLyGoiTin/GoiMuaTin/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/quan-ly-nguoi-dung-goi-tin",
		component: () => import("../components/Admin/QuanLyGoiTin/SuDungGoiTin/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/phan-quyen",
		component: () => import("../components/Admin/PhanQuyen/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/duyet-tin-dang",
		component: () => import("../components/Admin/BatDongSan/index.vue"),
		beforeEnter: checkAdmin,
	},
	{
		path: "/admin/giao-dich",
		component: () => import("../components/Admin/GiaoDich/index.vue"),
		beforeEnter: checkAdmin,
	},

	//Môi Giới


];

const router = createRouter({
	history: createWebHistory(),
	routes: routes,
});

export default router;