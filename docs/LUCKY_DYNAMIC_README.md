# Vòng Quay May Mắn Động (Dynamic Lucky Wheel)

## Tổng quan

Phiên bản vòng quay may mắn hoàn toàn động, tất cả dữ liệu (text, image, rule, field) đều lấy từ API, không hard-code.

## Luồng màn hình

1. **Select Language** - Chọn ngôn ngữ
2. **Rule** - Thể lệ
3. **User Information** - Thông tin người dùng
4. **Wheel** - Vòng quay
5. **Receive Code** (chỉ kịch bản 1) - Nhận mã
6. **Finish** - Kết thúc

## Cấu trúc file

```
pages/
  └── sslucky-dynamic.vue          # Page chính với state machine

components/luckyDynamic/
  ├── SelectLanguage.vue           # Màn chọn ngôn ngữ
  ├── Rule.vue                     # Màn thể lệ
  ├── UserInformation.vue          # Màn form đăng ký
  ├── Wheel.vue                    # Màn vòng quay
  ├── ReceiveCode.vue               # Modal nhận mã (chỉ kịch bản 1)
  └── Finish.vue                    # Màn kết thúc

services/
  └── gameEventService.js          # API service layer

utils/
  └── gameStateManager.js          # State management
```

## API Endpoints

Tất cả API endpoints được định nghĩa trong `services/gameEventService.js`:

- `GET /api/v1/game/event/detail?id_event=:idEvent` - Lấy thông tin event
- `GET /api/v1/game/event/get-script?id_event=:idEvent` - Lấy kịch bản
- `GET /api/v1/game/event/get-translation?id_event=:idEvent` - Lấy translation
- `GET /api/v1/game/event/get-rule?id_event=:idEvent` - Lấy thể lệ
- `GET /api/v1/game/event/get-application?id_event=:idEvent` - Lấy form đăng ký
- `POST /api/v1/game/event/submit-application` - Submit form
- `GET /api/v1/game/event/get-background?id_event=:idEvent` - Lấy background
- `GET /api/v1/game/event/play?token=:token` - Quay vòng quay
- `GET /api/v1/game/event/get-receive-code?id_event=:idEvent` - Lấy receive code
- `GET /api/v1/game/event/get-survey?id_event=:idEvent` - Lấy survey

## Cách sử dụng

### 1. Truy cập page

```
/sslucky-dynamic?event=:eventId
```

Hoặc với ngôn ngữ:

```
/sslucky-dynamic/en?event=:eventId
```

### 2. State Management

State được quản lý bởi `GameStateManager`:

- `eventId` - ID của event
- `eventDetail` - Chi tiết event
- `script` - Kịch bản (script1 hoặc script2)
- `locale` - Ngôn ngữ hiện tại (vi/en)
- `translations` - Dữ liệu translation
- `userForm` - Dữ liệu form người dùng
- `selectedPrize` - Giải thưởng đã trúng
- `winningCode` - Mã trúng thưởng

### 3. Kịch bản

Hệ thống hỗ trợ 2 kịch bản:

- **Kịch bản 1**: Sau khi quay → Hiển thị modal Receive Code → Finish
- **Kịch bản 2**: Sau khi quay → Bỏ qua modal → Finish

Kịch bản được xác định từ API `get-script`, field `result.name`.

### 4. Đa ngôn ngữ

Hệ thống hỗ trợ đa ngôn ngữ (vi/en):

- Ngôn ngữ mặc định: `vi`
- Nếu route có `/en`: tự động chuyển sang `en`
- Ngôn ngữ được lưu trong state và áp dụng cho toàn bộ flow

## Cấu trúc dữ liệu API

### Event Detail Response

```json
{
  "code": 200,
  "result": {
    "awardList": [...],
    "locales": ["vi", "en"]
  }
}
```

### Script Response

```json
{
  "code": 200,
  "result": {
    "name": "script1" // hoặc "script2"
  }
}
```

### Translation Response

```json
{
  "code": 200,
  "result": {
    "backgroundImageUrl": ["desktop_url", "mobile_url"],
    "locales": {
      "vi": {
        "name": "Tiếng Việt",
        "flagImageUrl": "..."
      },
      "en": {
        "name": "English",
        "flagImageUrl": "..."
      }
    }
  }
}
```

### Application Response

```json
{
  "code": 200,
  "result": {
    "title": "...",
    "image_url": "...",
    "use_full_name": true,
    "use_email": true,
    "use_phone": true,
    "use_nationality": false,
    "use_link_bio": false,
    "use_play_code": false, // chỉ kịch bản 2
    "fullNameLabel": "...",
    "emailLabel": "...",
    // ... các field labels và placeholders
  }
}
```

## Tính năng

✅ **Hoàn toàn động**: Không hard-code text/image  
✅ **Đa ngôn ngữ**: Hỗ trợ vi/en  
✅ **Responsive**: Tự động điều chỉnh theo mobile/desktop  
✅ **State Machine**: Quản lý flow rõ ràng  
✅ **Mở rộng được**: Dễ dàng thêm kịch bản mới  
✅ **Clean Architecture**: Tách biệt logic và UI  

## Lưu ý

1. **API Base URL**: Được cấu hình trong `nuxt.config.js` hoặc environment variable `API_BASE_URL`

2. **Token**: Token người dùng được lưu trong `localStorage` với key `user_token` sau khi submit form thành công

3. **Background Images**: 
   - Desktop: `imageUrl[0]`
   - Mobile: `imageUrl[1]`

4. **Form Fields**: Các field được hiển thị dựa trên `use_*` flags từ API:
   - `use_full_name: true` → Required
   - `use_full_name: false` → Optional
   - Không có trong response → Không hiển thị

5. **Script Detection**: 
   - Script 1: `name` chứa "1" hoặc "script1"
   - Script 2: `name` chứa "2" hoặc "script2"

## Troubleshooting

### Lỗi "Không tìm thấy event ID"

Đảm bảo URL có query parameter `event`:
```
/sslucky-dynamic?event=123
```

### Lỗi API

Kiểm tra:
1. API Base URL trong config
2. Endpoint có đúng format không
3. Response structure có đúng không

### Component không hiển thị

Kiểm tra:
1. Props có được truyền đúng không
2. API response có đúng structure không
3. Console có lỗi gì không

## Phát triển tiếp

Để thêm kịch bản mới:

1. Cập nhật logic trong `pages/sslucky-dynamic.vue` method `onSpinComplete`
2. Thêm step mới vào `STEPS` constant nếu cần
3. Tạo component mới nếu cần

