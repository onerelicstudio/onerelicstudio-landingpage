import { NextResponse } from "next/server";

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  message?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !phone || !email || !company) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng điền đủ các trường bắt buộc." },
      { status: 400 },
    );
  }

  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Email chưa đúng định dạng." }, { status: 400 });
  }

  if (phone.replace(/\D/g, "").length < 8) {
    return NextResponse.json({ ok: false, error: "Số điện thoại chưa hợp lệ." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "consultant@onerelicstudio.com";
  const from = process.env.CONTACT_FROM_EMAIL || "info@onerelicstudio.com";

  if (!apiKey) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const text = [
    `Họ tên: ${name}`,
    `Điện thoại: ${phone}`,
    `Email: ${email}`,
    `Công ty: ${company}`,
    `Nhu cầu: ${message || "(không có)"}`,
  ].join("\n");

  const resend = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Yêu cầu tư vấn từ ${company}`,
      text,
    }),
  });

  if (!resend.ok) {
    return NextResponse.json(
      { ok: false, error: "Chưa gửi được yêu cầu. Vui lòng thử lại." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, delivered: true });
}
