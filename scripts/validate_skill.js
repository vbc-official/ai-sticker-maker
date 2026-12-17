#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-sticker-maker",
  "title": "AI Sticker Maker - Create personal sticker packs from photos | Tạo bộ nhãn dán cá nhân từ ảnh",
  "description": "Create personal sticker packs from photos. Tạo bộ nhãn dán cá nhân từ ảnh. Target: Chat App Users / Người dùng ứng dụng chat.",
  "prompts": [
    "Người dùng muốn biến ảnh selfie, ảnh bé, ảnh thú cưng hoặc linh vật shop thành bộ sticker chat hằng ngày",
    "Người dùng cần bộ sticker bán hàng / chăm sóc khách hàng trên Zalo OA, Messenger (ví dụ: *Chốt đơn*, *Đang ship*, *Cảm ơn*, *Hết hàng*)",
    "Người dùng gặp tình trạng nhân vật bị biến dạng mặt giữa các sticker, nền không trong suốt hoặc sai kích thước khi tải lên Zalo/Telegram"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
