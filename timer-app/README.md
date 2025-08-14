# Ứng dụng Hẹn giờ (Expo React Native)

Ứng dụng di động đa nền tảng (Android, iOS, Web) cho phép tạo nhiều hẹn giờ, bắt đầu/tạm dừng/đặt lại, lưu trạng thái, và nhắc khi hết giờ bằng thông báo cục bộ.

## Chạy dự án

1. Cài đặt phụ thuộc:

```bash
npm install
```

2. Chạy ứng dụng:

```bash
npm run android   # hoặc
npm run ios       # yêu cầu macOS hoặc dùng Expo Go
npm run web
```

Quét QR code bằng ứng dụng Expo Go để chạy trên thiết bị thật.

## Tính năng

- Tạo nhiều hẹn giờ với nhãn tuỳ chọn
- Bắt đầu / Tạm dừng / Đặt lại / Xoá
- Lưu và khôi phục trạng thái (AsyncStorage)
- Thông báo khi hết giờ (expo-notifications)

## Cấu trúc mã

- `src/types.ts`: Định nghĩa kiểu `TimerModel`
- `src/utils/time.ts`: Hàm định dạng thời gian
- `src/storage.ts`: Lưu/đọc timers
- `src/notifications.ts`: Quyền và lịch thông báo
- `src/hooks/useTimers.ts`: Logic quản lý timers
- `src/components/TimerForm.tsx`: Form tạo timer
- `src/components/TimerItem.tsx`: Hiển thị từng timer
- `src/AppRoot.tsx`: Màn chính

## Lưu ý

- Trên Android 13+, cần quyền `POST_NOTIFICATIONS`. Ứng dụng sẽ hỏi quyền khi khởi động.
- Trên iOS, thông báo chỉ hoạt động trên thiết bị thật.