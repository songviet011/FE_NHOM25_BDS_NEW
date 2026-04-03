import axios from "axios";
import { createToaster } from "@meforma/vue-toaster";

const toaster = createToaster({ position: "top-right" });

export default function (to, from, next) {
    const token = localStorage.getItem("moigioi_token");

    if (!token) {
        toaster.error("Vui lòng đăng nhập để tiếp tục");
        return next("/moi-gioi/dang-nhap"); // Sửa lại route đăng nhập của Môi giới nếu cần
    }

    axios.get("http://localhost:8000/api/moi-gioi/check-token", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
        .then((res) => {
            if (res.status === 200 || res.data.status === "success") {
                next();
            } else {
                toaster.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
                localStorage.removeItem("moigioi_token");
                next("/moi-gioi/dang-nhap");
            }
        })
        .catch((error) => {
            toaster.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
            localStorage.removeItem("moigioi_token");
            next("/moi-gioi/dang-nhap");
        });
}