const express = require('express');
const app = express();

// Dữ liệu postcode mẫu
const postcodeData = {
  "100-0001": {
    prefecture: "Tokyo",
    city: "Chiyoda",
    area: "Ichibancho",
    latitude: 35.6846,
    longitude: 139.7532
  },
  "160-0022": {
    prefecture: "Tokyo",
    city: "Shinjuku",
    area: "Shinjuku",
    latitude: 35.6938,
    longitude: 139.7034
  },
  "530-0001": {
    prefecture: "Osaka",
    city: "Kita",
    area: "Umeda",
    latitude: 34.7041,
    longitude: 135.4981
  }
};

app.get('/japan-location', (req, res) => {
  const postcode = req.query.postcode || req.params.postcode;
  if (!postcode) {
    return res.status(400).json({ error: "Vui lòng cung cấp postcode" });
  }
  const location = postcodeData[postcode];
  if (!location) {
    return res.status(404).json({ error: "Không tìm thấy thông tin postcode" });
  }
  res.json({ postcode, ...location });
});

// Ví dụ: /japan-location?postcode=100-0001

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Japan Postcode API đang chạy tại http://localhost:${PORT}`);
});