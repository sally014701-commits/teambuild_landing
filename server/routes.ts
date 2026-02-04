import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/leads", async (req, res) => {
    try {
      const data = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(data);
      
      try {
        console.log("Attempting to send email via Resend to sally014701@g.skku.edu");
        const { client, fromEmail } = await getUncachableResendClient();
        console.log("Resend client initialized with fromEmail:", fromEmail);
        
        const emailResult = await client.emails.send({
          from: `who2meet <onboarding@resend.dev>`,
          to: "sally014701@g.skku.edu",
          subject: `[새 신청] ${data.name}님이 who2meet에 관심을 보였습니다.`,
          html: `
            <h3>새로운 리드 신청</h3>
            <p><strong>이름:</strong> ${data.name}</p>
            <p><strong>이메일:</strong> ${data.email}</p>
            <p>신청 시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}</p>
          `,
        });
        console.log("Resend send result:", emailResult);
      } catch (emailErr) {
        console.error("Failed to send email via Resend:", emailErr);
      }

      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        console.error("Route error:", err);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
