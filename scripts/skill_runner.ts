import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
