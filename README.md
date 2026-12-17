# AI Sticker Maker (`AI-45`)

> **Tạo bộ nhãn dán cá nhân từ ảnh.** — Dành cho **Người dùng ứng dụng chat** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Design, Lifestyle`

Tạo bộ nhãn dán cá nhân từ ảnh.

---

## Khi nào sử dụng (When to Use)

- Người dùng muốn biến ảnh selfie, ảnh bé, ảnh thú cưng hoặc linh vật shop thành bộ sticker chat hằng ngày.
- Người dùng cần bộ sticker bán hàng / chăm sóc khách hàng trên Zalo OA, Messenger (ví dụ: *Chốt đơn*, *Đang ship*, *Cảm ơn*, *Hết hàng*).
- Người dùng gặp tình trạng nhân vật bị biến dạng mặt giữa các sticker, nền không trong suốt hoặc sai kích thước khi tải lên Zalo/Telegram.
- Người dùng muốn chuẩn bị prompt tạo ảnh lưới sticker (sticker sheet) để cắt nhanh thành từng file riêng lẻ.

## Quy trình thực hiện (Workflow)

1. **Khóa Đặc Điểm Nhân Vật (Character Consistency Sheet):**
2. **Thiết kế Ma trận 8–16 Biểu cảm Tiếng Việt:**
3. **Chuẩn hóa Prompt Tạo Lưới Sticker (Sticker Sheet / Single Pose):**
4. **Quy chuẩn Tách nền & Xuất File Theo Nền Tảng:**

## Tài liệu bên trong

- [skills/ai-sticker-maker/SKILL.md](./skills/ai-sticker-maker/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-sticker-maker/references/templates.md](./skills/ai-sticker-maker/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-sticker-maker.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-sticker-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-sticker-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-sticker-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-sticker-maker/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
