# Mẫu Bộ Nhãn Dán & Ví Dụ Thực Tế - AI Sticker Maker

Tài liệu gồm 2 blueprint (bộ cá nhân 12 biểu cảm & bộ bán hàng 8 biểu cảm) cùng 1 ví dụ hoàn chỉnh bằng tiếng Việt.

---

## Mẫu 1: Blueprint Bộ Sticker Cá Nhân 12 Biểu Cảm (Chibi 2D)

```markdown
### [CHARACTER ANCHOR - KHÓA NHÂN VẬT]
- Giới tính / Độ tuổi / Chủ thể: [Nam/Nữ/Bé/Mèo/Chó]
- Tóc & Khuôn mặt: [Màu tóc, kiểu tóc, mắt to/kính tròn...]
- Trang phục cố định: [Áo hoodie vàng / Áo thun trắng...]
- Phong cách: Cute 2D Chibi vector illustration, thick clean black outline, thick white die-cut sticker border, isolated on pure solid #FFFFFF background.

### [DANH SÁCH 12 BIỂU CẢM]
1. Chào: Vẫy tay tươi cười rạng rỡ | Caption: "HELO!"
2. OK: Giơ ngón tay cái / ký hiệu OK nháy mắt | Caption: "OK LA"
3. Cảm ơn: Chắp tay cúi đầu cảm động, có trái tim nhỏ | Caption: "CẢM ƠN"
4. Haha: Cười lăn lộn chảy nước mắt | Caption: "HAHA"
5. Buồn: Mắt rưng rưng, mây mưa nhỏ trên đầu | Caption: "Huhu..."
6. Yêu: Hai mắt biến thành hình trái tim | Caption: "YÊU QUÁ"
7. Ngạc nhiên: Mắt mở to, há hốc mồm, dấu chấm than | Caption: "ỦA?!"
8. Ngủ ngon: Ôm gối ngủ say, chữ Zzz | Caption: "NGỦ NGON"
9. Chờ xíu: Đeo đồng hồ, vẫy tay ra hiệu đợi | Caption: "CHỜ XÍU"
10. Đói quá: Cầm đũa gõ bát, mắt long lanh | Caption: "ĐÓI QUÁ"
11. Cố lên: Buộc băng trán quyết tâm, giơ nắm đấm | Caption: "CỐ LÊN!"
12. Tạm biệt: Quay lưng bước đi vẫy tay | Caption: "BYE BYE"
```

---

## Mẫu 2: Blueprint Bộ Sticker Bán Hàng Online (8 Biểu Cảm - Zalo OA / Messenger)

```markdown
1. Chốt đơn: Cầm búa gõ bảng / giơ ngón cái - "CHỐT ĐƠN!"
2. Tư vấn: Đeo tai nghe, mỉm cười thân thiện - "DẠ CÓ Ạ"
3. Đang ship: Đội mũ bảo hiểm chạy xe giao hàng - "ĐANG GIAO"
4. Freeship: Cầm hộp quà có cánh bay - "FREESHIP"
5. Cảm ơn khách: Cúi chào 90 độ kèm tim - "CẢM ƠN"
6. Kiểm tra tin: Cầm kính lúp soi màn hình - "ĐỢI SHOP XÍU"
7. Hết hàng: Gãi đầu bối rối, bảng Sold Out - "HẾT MẤT RỒI"
8. Giảm giá: Mắt sáng rực, cầm biển % - "GIẢM SỐC"
```

---

## Ví Dụ Hoàn Chỉnh: Bộ Sticker "Mèo Mướp Chủ Shop" (12 Biểu Cảm)

- **Nhân vật cố định:** Mèo mướp cam béo tròn (orange tabby chubby cat), đeo tạp dề xanh mint có túi trước, đeo kính tròn gọng đen.
- **Phong cách:** Chibi 2D nét dày, tô màu phẳng tươi sáng, viền trắng die-cut dày.

**Prompt tạo bảng lưới 4×3 (12 sticker trên 1 ảnh để cắt):**
> `A 4x3 grid sticker sheet of 12 cute 2D chibi vector stickers featuring the exact same chubby orange tabby cat wearing a mint green apron and round black glasses. Expressions: 1) waving hello cheerfully, 2) thumbs up OK wink, 3) bowing gratefully with hearts, 4) laughing hysterically with tears, 5) crying sadly under a rain cloud, 6) heart eyes in love, 7) shocked surprised face, 8) slamming a gavel happily, 9) riding a scooter delivering a box, 10) sleeping with Zzz, 11) cheering with fist up, 12) waving goodbye. Each sticker has a thick white die-cut border, bold clean outlines, flat bright colors, isolated on a solid uniform light gray background, no text --ar 4:3`

**Quy trình hoàn thiện & Xuất file:**
1. Tách nền từng ô bằng công cụ tách nền (giữ nguyên phần viền trắng die-cut dày ~8-12px).
2. Thêm chữ tiếng Việt bằng font **Baloo 2 ExtraBold** (màu chữ nổi bật, thêm viền trắng `stroke 4px` + bóng nhẹ).
3. Xuất file đúng chuẩn nền tảng:
   - **Zalo:** `320 × 320 px`, PNG trong suốt, nén dưới `100 KB`/file.
   - **Telegram:** `512 × 512 px`, WebP trong suốt, dưới `512 KB`/file.
   - **Messenger:** `512 × 512 px`, PNG trong suốt.
