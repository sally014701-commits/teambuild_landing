import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { Resend } from "resend";
import { leads } from "../shared/schema";
import { insertLeadSchema } from "../shared/schema";
import { z } from "zod";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const data = insertLeadSchema.parse(req.body);

    const [lead] = await db.insert(leads).values(data).returning();

    try {
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey) {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "who2meet <onboarding@resend.dev>",
          to: "sally014701@g.skku.edu",
          subject: `[새 신청] ${data.name}님이 who2meet에 관심을 보였습니다.`,
          html: `
            <h3>새로운 리드 신청</h3>
            <p><strong>이름:</strong> ${data.name}</p>
            <p><strong>이메일:</strong> ${data.email}</p>
            <p>신청 시간: ${new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}</p>
          `,
        });
      }
    } catch (emailErr) {
      console.error("Failed to send email:", emailErr);
    }

    return res.status(201).json(lead);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: err.errors[0].message });
    }
    console.error("Route error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}
