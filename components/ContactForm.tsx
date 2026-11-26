"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const fields = [
  { name: "name", label: "Họ và tên", type: "text", required: true },
  { name: "phone", label: "Số điện thoại", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "company", label: "Tên công ty", type: "text", required: true },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setError(payload.error || "Chưa gửi được yêu cầu. Vui lòng thử lại.");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Chưa gửi được yêu cầu. Vui lòng thử lại.");
    }
  }

  return (
    <form id="tu-van" onSubmit={onSubmit} className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Nhận tư vấn</h2>
      <p className="mt-1 text-sm text-muted">Điền một vài thông tin. OneRelicStudio sẽ liên hệ lại.</p>
      <div className="mt-5 space-y-3">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-medium">
            {field.label}
            <input
              name={field.name}
              type={field.type}
              required={field.required}
              autoComplete={field.name === "company" ? "organization" : field.name}
              className="mt-1 h-11 w-full rounded-xl border border-line px-3 font-normal outline-none focus:border-accent"
            />
          </label>
        ))}
        <label className="block text-sm font-medium">
          Nhu cầu
          <textarea
            name="message"
            rows={4}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2 font-normal outline-none focus:border-accent"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 h-11 w-full rounded-full bg-accent text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "submitting" ? "Đang gửi..." : "Gửi yêu cầu tư vấn"}
      </button>
      {status === "success" ? (
        <p className="mt-3 text-sm font-medium text-accent" role="status">
          Đã nhận yêu cầu tư vấn.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
