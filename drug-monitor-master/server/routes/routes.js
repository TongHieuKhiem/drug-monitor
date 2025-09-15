const express = require('express');
const route = express.Router(); 
// Tạo 1 instance router của Express → dùng để định nghĩa route riêng biệt thay vì viết hết trong server.js

const services = require('../services/render'); 
// Import file render.js trong thư mục services → chứa các hàm render view EJS

const controller = require('../controller/controller'); 
// Import controller chính → chứa logic CRUD với MongoDB (create, find, update, delete, purchase)

const validateDrug = require('../middleware/validateDrug'); 
// Import middleware validate → kiểm tra dữ liệu đầu vào trước khi lưu / update thuốc

// ------------------- PAGE ROUTES -------------------
// Các route này trả về view (EJS)
route.get('/', services.home);              // Trang chủ
route.get('/manage', services.manage);      // Trang quản lý thuốc
route.get('/dosage', services.dosage);      // Trang liều lượng thuốc
route.get('/purchase', services.purchase);  // Trang mua thuốc
route.get('/add-drug', services.addDrug);   // Trang thêm thuốc
route.get('/update-drug', services.updateDrug); // Trang cập nhật thuốc

// ------------------- API ROUTES -------------------
// Các route này dùng để thao tác dữ liệu qua API (JSON)

// Thêm thuốc mới (có validate input)
route.post('/api/drugs', validateDrug, controller.create);

// Lấy danh sách tất cả thuốc hoặc 1 thuốc theo id (query param)
route.get('/api/drugs', controller.find);

// Cập nhật thuốc theo id (có validate input)
route.put('/api/drugs/:id', validateDrug, controller.update);

// Xóa thuốc theo id
route.delete('/api/drugs/:id', controller.delete);

// Mua 1 thuốc (giảm số pack đi 1)
route.post('/api/drugs/:id/purchase', controller.purchase);

// Xuất router để dùng trong server.js
module.exports = route;
