import type { ReactNode } from "react";

import "./globals.css";

export const metadata = {
  title: "Kozgan.kz — родовое дерево",
  description: "Соцсеть и генеалогия для казахов"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          {children}
        </div>
      </body>
    </html>
  );
}
