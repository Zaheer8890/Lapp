
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { address, amount } = await req.json();

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      throw new Error("Telegram environment variables are missing.");
    }

    const message =
      `USDT approval completed\n` +
      `Wallet: ${address}\n` +
      `Amount: ${amount} USDT`;

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      }
    );

    const result = await telegramResponse.json();

    if (!telegramResponse.ok || !result.ok) {
      throw new Error(result.description || "Telegram notification failed.");
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Telegram notification error:", error);

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
