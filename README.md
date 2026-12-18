# AI Sticker Maker

> **EN:** Create personal sticker packs from photos | **VI:** Tạo bộ nhãn dán cá nhân từ ảnh
> **Target Users / Đối tượng:** Chat App Users / Người dùng ứng dụng chat | **Group:** Dễ lan truyền | **Categories:** `Design, Lifestyle`

Create personal sticker packs from photos. Tạo bộ nhãn dán cá nhân từ ảnh.

---

## When to Use / Khi nào sử dụng

- Người dùng muốn biến ảnh selfie, ảnh bé, ảnh thú cưng hoặc linh vật shop thành bộ sticker chat hằng ngày.
- Người dùng cần bộ sticker bán hàng / chăm sóc khách hàng trên Zalo OA, Messenger (ví dụ: *Chốt đơn*, *Đang ship*, *Cảm ơn*, *Hết hàng*).
- Người dùng gặp tình trạng nhân vật bị biến dạng mặt giữa các sticker, nền không trong suốt hoặc sai kích thước khi tải lên Zalo/Telegram.
- Người dùng muốn chuẩn bị prompt tạo ảnh lưới sticker (sticker sheet) để cắt nhanh thành từng file riêng lẻ.

## Workflow / Quy trình thực hiện

1. Lỗi thường gặp & Cách khắc phục

## Inside This Skill / Tài liệu bên trong

- [skills/ai-sticker-maker/SKILL.md](./skills/ai-sticker-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-sticker-maker/references/templates.md](./skills/ai-sticker-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-sticker-maker.git
```

### Antigravity (Plugin)
Copy `ai-sticker-maker/` into your plugins directory / Chép thư mục `ai-sticker-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-sticker-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-sticker-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-sticker-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-sticker-maker/SKILL.md` and bilingual templates in `skills/ai-sticker-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng muốn biến ảnh selfie, ảnh bé, ảnh thú cưng hoặc linh vật shop thành bộ sticker chat hằng ngày"*
- *"Người dùng cần bộ sticker bán hàng / chăm sóc khách hàng trên Zalo OA, Messenger (ví dụ: *Chốt đơn*, *Đang ship*, *Cảm ơn*, *Hết hàng*)"*
- *"Người dùng gặp tình trạng nhân vật bị biến dạng mặt giữa các sticker, nền không trong suốt hoặc sai kích thước khi tải lên Zalo/Telegram"*

## English Overview & Agent Prompts

- **Summary:** Create personal sticker packs from photos
- **Target Audience:** Chat App Users
- **Operating Manual:** See [skills/ai-sticker-maker/SKILL.md](./skills/ai-sticker-maker/SKILL.md) for full English/Vietnamese instructions, smart defaults, and validation checklists.
- **Sample English Prompts:**
- *"Use ai-sticker-maker to create personal sticker packs from photos."*

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
