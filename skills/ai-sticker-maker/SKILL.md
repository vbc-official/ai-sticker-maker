---
name: ai-sticker-maker
description: Tạo bộ nhãn dán (sticker) cá nhân hoặc linh vật thương hiệu từ ảnh chân dung/mô tả, đồng nhất nhân vật qua 8-16 biểu cảm tiếng Việt, viền trắng die-cut sắc nét và chuẩn thông số xuất file Zalo, Telegram, Messenger.
metadata:
  code: "AI-45"
  title: "AI Sticker Maker"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Người dùng ứng dụng chat"
  menu_categories: ["Design", "Lifestyle"]
  version: "1.0.0"
---

# AI Sticker Maker - Tạo Bộ Nhãn Dán Cá Nhân Từ Ảnh

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này giúp chuyển ảnh chân dung thật, thú cưng hoặc linh vật (mascot) thành một bộ nhãn dán (sticker pack) đồng nhất về nét vẽ, trang phục và biểu cảm tiếng Việt tự nhiên, sẵn sàng tách nền và tải lên Zalo, Telegram hoặc Messenger.

## Khi nào kích hoạt (When to Use)

- Người dùng muốn biến ảnh selfie, ảnh bé, ảnh thú cưng hoặc linh vật shop thành bộ sticker chat hằng ngày.
- Người dùng cần bộ sticker bán hàng / chăm sóc khách hàng trên Zalo OA, Messenger (ví dụ: *Chốt đơn*, *Đang ship*, *Cảm ơn*, *Hết hàng*).
- Người dùng gặp tình trạng nhân vật bị biến dạng mặt giữa các sticker, nền không trong suốt hoặc sai kích thước khi tải lên Zalo/Telegram.
- Người dùng muốn chuẩn bị prompt tạo ảnh lưới sticker (sticker sheet) để cắt nhanh thành từng file riêng lẻ.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa nêu rõ toàn bộ yêu cầu, áp dụng **Smart Defaults** để xuất ngay bộ sticker hoàn chỉnh:

| Hạng mục | Đầu vào cần thiết | Smart Default (nếu thiếu) |
| :--- | :--- | :--- |
| Chủ thể & Ảnh gốc | Ảnh chân dung / Thú cưng / Mascot mô tả chi tiết | Yêu cầu mô tả đặc điểm nhận diện cố định (tóc, kính, màu áo) |
| Phong cách vẽ | Chibi 2D, 3D Pixar/Clay, Line Art tối giản, Hoạt hình Nhật | **Chibi 2D nét dày (bold outline)** - dễ đọc chữ trên màn hình nhỏ |
| Số lượng biểu cảm | 8, 12 hoặc 16 sticker | **Bộ 12 biểu cảm** thông dụng nhất khi chat tiếng Việt |
| Ngôn ngữ chữ (Caption) | Có chữ hay không chữ (no-text) | Kèm chữ ngắn **1-3 từ tiếng Việt** nét dày có viền trắng/đen |
| Nền tảng đích | Zalo, Telegram, Messenger | Xuất thông số cho cả **Zalo (240×240 / 320×320 PNG)** & **Telegram (512×512 WebP)** |

### Nguyên tắc Đồng nhất Nhân vật (Consistency Rules)

- **Không thay đổi trang phục giữa các biểu cảm** (trừ khi kịch bản yêu cầu hóa trang theo chủ đề cụ thể như Tết/Noel).
- **Cố định 1-2 phụ kiện nhận diện:** Ví dụ kính tròn gọng đen, nơ cài tóc, tạp dề xanh hoặc khăn quàng cổ để người xem nhận ra ngay nhân vật ở kích thước nhỏ 240px.
- **Tỷ lệ đầu-thân Chibi chuẩn (1:1 hoặc 1:1.2):** Đầu to giúp biểu cảm mắt, miệng và tay dễ đọc hơn hẳn trên màn hình điện thoại.
- **Màu sắc tươi sáng, độ bão hòa vừa phải:** Tránh dùng màu neon quá gắt hoặc chi tiết bóng đổ quá tối khiến sticker bị bệt khi thu nhỏ xuống 240px.
- **Tách biệt rõ chủ thể và đạo cụ:** Nếu có đạo cụ (ly trà sữa, hộp quà, điện thoại), đặt lệch sang một bên để không che mất biểu cảm khuôn mặt.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Khóa Đặc Điểm Nhân Vật (Character Consistency Sheet):**
   - Trích xuất 4-5 đặc điểm bất biến từ ảnh gốc: *kiểu tóc & màu tóc, phụ kiện (kính, nơ, mũ), trang phục cố định, màu da/lông*.
   - Đưa cụm mô tả này thành **Base Character Prompt** dùng chung cho toàn bộ 8-16 biểu cảm để tránh AI đổi mặt hoặc đổi quần áo.
2. **Thiết kế Ma trận 8-16 Biểu cảm Tiếng Việt:**
   - Chọn bộ từ khóa ngắn gọn, giàu cảm xúc, phù hợp văn hóa chat Việt Nam:
     - *Nhóm giao tiếp cơ bản:* `Chào`, `OK`, `Cảm ơn`, `Xin lỗi`, `Haha`, `Buồn`, `Yêu`, `Ngạc nhiên`.
     - *Nhóm mở rộng (đời sống/bán hàng):* `Chốt đơn`, `Đang tới`, `Hết tiền`, `Ngủ ngon`, `Cố lên`, `Đói quá`, `Chờ xíu`, `Tuyệt vời`.
3. **Chuẩn hóa Prompt Tạo Lưới Sticker (Sticker Sheet / Single Pose):**
   - Luôn chỉ định: `thick white die-cut sticker border`, `solid flat uniform background` (nền phẳng đồng nhất để tách nền sạch, tránh nền trắng tinh nếu viền cũng màu trắng - nên dùng nền xám nhạt `#E5E7EB` hoặc xanh lá phẳng), `bold clean outlines`, `expressive exaggerated facial features`.
   - Lưu ý: AI thường vẽ sai dấu tiếng Việt; khuyến khích tạo **sticker không chữ** (`no text`) trước, sau đó chèn chữ tiếng Việt bằng font nét tròn dày (như *SVN-Bubblegum, Baloo 2, Montserrat Black*) có viền trắng/đen để đọc rõ trên cả nền sáng lẫn nền tối (Dark Mode).
4. **Quy chuẩn Tách nền & Xuất File Theo Nền Tảng:**
   - **Zalo Sticker:** Ảnh **PNG nền trong suốt**, kích thước `240 × 240 px` (hoặc `320 × 320 px` cho bản HD), dung lượng dưới `100 KB`/sticker (bản tĩnh), chừa lề an toàn `12-16 px` xung quanh viền trắng. Đặt tên file đánh số `01.png` đến `16.png` và chuẩn bị thêm 1 icon đại diện bộ sticker (`96×96 px` hoặc `240×240 px`).
   - **Telegram:** Ảnh **WebP hoặc PNG nền trong suốt**, một cạnh đúng `512 px` (cạnh còn lại `≤ 512 px`, chuẩn `512 × 512 px`), dung lượng dưới `512 KB`, bắt buộc có viền trắng/bóng nhẹ để nổi bật trên Dark Mode. Tải lên qua bot `@Stickers` trên Telegram.
   - **Messenger (Facebook):** PNG nền trong suốt `512 × 512 px` (hiển thị đẹp nhất khi có viền trắng dày 8-12px và độ tương phản màu cao).

### Lỗi thường gặp & Cách khắc phục

- **Nhân vật bị đổi kiểu tóc/áo giữa các ảnh:** Do thiếu *Character Anchor*; cần copy nguyên cụm mô tả ngoại hình vào đầu mọi prompt.
- **Viền trắng bị lẹm hoặc mất khi tách nền:** Nền ảnh gốc quá giống màu viền trắng; cần ép AI vẽ trên nền xám nhạt hoặc xanh lá phẳng (`solid flat background`).
- **Chữ tiếng Việt bị mất dấu/sai chính tả:** Không để AI vẽ chữ trực tiếp; luôn yêu cầu `no text` và chèn chữ bằng Canva/Figma/CapCut sau khi cắt ảnh.
- **Vượt dung lượng Zalo (< 100 KB):** Dùng công cụ nén PNG không mất nét (TinyPNG/Squoosh) sau khi resize về đúng `240×240 px` hoặc `320×320 px`.
- **Biểu cảm bị trùng lặp tư thế:** Đa dạng hóa góc mặt (nhìn thẳng, nghiêng 3/4, cận mặt) và cử chỉ tay (vẫy tay, giơ tim, cầm đạo cụ nhỏ).
- **Khó nhìn trên nền tối (Dark Mode):** Luôn giữ viền trắng die-cut dày tối thiểu `8-12 px` xung quanh cả nhân vật lẫn phần chữ caption.
- **Tỷ lệ khung hình không đồng đều khi cắt lưới:** Căn giữa từng sticker vào khung vuông `1:1` có khoảng thở đều 4 phía trước khi xuất file hàng loạt.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần trả lời phải trình bày đủ 5 khối sau:

1. **Hồ sơ Nhân vật Cố định (Character Anchor):**
   - Mô tả chi tiết đặc điểm ngoại hình (tóc, mắt, phụ kiện, trang phục) khóa cứng cho toàn bộ bộ sticker.
2. **Danh sách 8-16 Biểu cảm (Emotion Pack Matrix):**
   - Bảng gồm `[STT | Tên biểu cảm | Chữ hiển thị | Tư thế & Biểu cảm khuôn mặt]`.
3. **Bộ Prompt AI Tối ưu:**
   - 1 Prompt tạo cả bảng lưới (Sticker Sheet 3×3, 4×3 hoặc 4×4) để xem nhanh và cắt ô.
   - 1 Prompt mẫu từng sticker đơn lẻ (kèm biến `{EXPRESSION_POSE}`) để đạt độ nét cao nhất.
4. **Hướng dẫn Chèn Chữ Tiếng Việt & Tách Nền:**
   - Gợi ý font chữ nét tròn dày, độ dày viền (`stroke`) và quy trình tách nền sạch giữ nguyên viền trắng die-cut.
5. **Bảng Thông Số Xuất File (Export Specs):**
   - Zalo: `240×240 px` / `320×320 px`, PNG trong suốt, `< 100 KB`.
   - Telegram: `512×512 px`, WebP/PNG trong suốt, `< 512 KB`.
   - Messenger: `512×512 px`, PNG trong suốt có viền trắng dày.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Đối chiếu với các mẫu chuẩn trong [references/templates.md](./references/templates.md) trước khi bàn giao và xác nhận:

- [ ] Toàn bộ 8-16 sticker dùng chung một mô tả nhân vật cố định (tóc, trang phục, phụ kiện đồng nhất).
- [ ] Có viền trắng cắt bế (`thick white die-cut border`) rõ ràng để nổi bật trên cả giao diện chat sáng và tối.
- [ ] Không giao phó chữ tiếng Việt có dấu cho AI tự vẽ nếu công cụ dễ lỗi dấu; có hướng dẫn ghép chữ chuẩn font Việt.
- [ ] Đúng thông số xuất file: nền trong suốt (transparent PNG/WebP), Zalo (`240×240` / `320×320`), Telegram (`512×512` WebP), Messenger.
- [ ] Không có sticker nào bị cắt mất chóp đầu, bàn tay hoặc viền trắng sát mép khung hình.
- [ ] Đã chừa lề an toàn `12-16 px` xung quanh mỗi sticker và kiểm tra dung lượng dưới ngưỡng nền tảng (`< 100 KB` cho Zalo, `< 512 KB` cho Telegram).
- [ ] Tên file được đánh số thứ tự rõ ràng (`01`-`16`) và có gợi ý ảnh đại diện pack (`tray icon`) nếu tải lên Zalo/Telegram.
