# OneRelicStudio

Landing page giới thiệu giải pháp phần mềm doanh nghiệp và AI trong vận hành.

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000

Sửa câu chữ, sản phẩm và đối tác trong `content/site.ts`.

## Form tư vấn

Form nhận tư vấn gửi về `consultant@onerelicstudio.com`, gửi từ `info@onerelicstudio.com`.

Không có khóa mail thì form vẫn báo đã nhận, không gửi email đi đâu.

Khi cần gửi mail, copy `.env.example` thành `.env.local` và điền `RESEND_API_KEY`. `CONTACT_FROM_EMAIL` phải là địa chỉ đã xác thực trên Resend.

## Deploy Vercel

Import repo trên Vercel, hoặc chạy `npx vercel`. Thêm `RESEND_API_KEY` nếu muốn form gửi mail về `consultant@onerelicstudio.com`. Chưa trỏ domain `onerelicstudio.com`.
# onerelicstudio-landingpage
# onerelicstudio-landingpage
