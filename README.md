# japan-postcode-api

API lấy thông tin location Nhật Bản qua postcode (mã bưu điện).

## Sử dụng

1. Cài đặt dependencies:
   ```
   npm install
   ```

2. Chạy server:
   ```
   npm start
   ```

3. Gọi API:
   ```
   GET http://localhost:3000/japan-location?postcode=100-0001
   ```

**Phản hồi mẫu:**
```json
{
  "postcode": "100-0001",
  "prefecture": "Tokyo",
  "city": "Chiyoda",
  "area": "Ichibancho",
  "latitude": 35.6846,
  "longitude": 139.7532
}
```