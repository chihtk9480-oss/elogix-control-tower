# FMEA Risk Explorer — Nhóm 4

Ứng dụng mô phỏng ca vận hành tại trung tâm hoàn tất đơn hàng thương mại điện tử. Người dùng trực tiếp lựa chọn cách xử lý tại các điểm kiểm soát trong kho; kết quả ca cho thấy lỗi phát sinh, lỗi được ngăn chặn, tác động và điểm FMEA tương ứng.

## Chạy local

Trong thư mục `fmea-risk-explorer`, chạy:

```bash
python -m http.server 4173
```

Mở `http://localhost:4173`. Ứng dụng là static site, không cần backend hay API key.

## Trải nghiệm chính

- **Ca vận hành:** tình huống Peak Sale gồm sáu điểm quyết định: sai lệch tồn kho (I1), FEFO (I4), kiểm soát hàng giá trị cao (I3), nhặt sai SKU (P1), dán nhầm nhãn (K2), và nguy cơ vi phạm SLA (P4).
- **Kết quả ca:** phân biệt lỗi đã phát sinh và lỗi đã được chặn; hiển thị tác động, biện pháp kiểm soát và S–O–D/RPN nền cho từng Failure Mode.
- **13 lỗi vận hành:** thư viện để tra cứu và đánh giá thêm lỗi theo Picking, Packing, Inventory Control & Put-away.
- **Kiểm soát xử lý:** theo dõi trạng thái triển khai giải pháp theo từng lỗi.
- Giao diện responsive, có điều hướng riêng cho desktop và điện thoại.

## Nguồn dữ liệu

- Tên và mô tả 13 Failure Modes, kết quả RPN và nhóm giải pháp được lấy từ slide của Nhóm 4.
- Sáu lỗi có điểm cơ sở được sử dụng trong ca mô phỏng: I1 (8–6–7, RPN 336), I4 (8–4–8, RPN 256), I3 (9–3–9, RPN 243), P1 (8–6–6, RPN 288), K2 (9–4–8, RPN 288), P4 (7–6–6, RPN 252).
- Thông tin đơn hàng, mã SKU, số lượng tồn, lô/hạn sử dụng và giờ cut-off trong ca là dữ liệu tình huống được dựng để minh họa quy trình, không phải số liệu vận hành của một doanh nghiệp cụ thể.
- Các điểm S–O–D trong kết quả ca là điểm nền theo slide; lựa chọn của người dùng thay đổi trạng thái lỗi phát sinh/đã chặn, không tự ý thay đổi điểm đánh giá.

## Triển khai Vercel

Repository `chihtk9480-oss/elogix-control-tower`, branch `fmea-risk-explorer`, Root Directory `fmea-risk-explorer`, Framework Preset `Other`, Build Command để trống, Output Directory `.`.
