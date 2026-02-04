import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/leads", async (req, res) => {
    try {
      const data = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(data);
      
      // Email sending logic via Resend
      if (process.env.RESEND_API_KEY) {
        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: "TeamMatch <onboarding@resend.dev>",
              to: "sally014701@g.skku.edu",
              subject: `[새 신청] ${data.name}님이 팀매치에 관심을 보였습니다.`,
              html: `
                <h3>새로운 리드 신청</h3>
                <p><strong>이름:</strong> ${data.name}</p>
                <p><strong>이메일:</strong> ${data.email}</p>
                <p>신청 시간: ${new Date().toLocaleString('ko-KR')}</p>
              `,
            }),
          });
          
          if (!response.ok) {
            console.error("Resend API error:", await response.text());
          }
        } catch (emailErr) {
          console.error("Failed to send email via Resend:", emailErr);
        }
      } else {
        console.warn("RESEND_API_KEY not found. Email not sent.");
      }

      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
