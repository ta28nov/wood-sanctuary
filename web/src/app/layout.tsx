import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wood Sanctuary | Tuyệt Tác Đồ Gỗ Mỹ Nghệ Độc Bản',
  description: 'Nền tảng trưng bày và thương mại điện tử các tác phẩm tượng điêu khắc, phù điêu gỗ quý độc bản đỉnh cao.',
  keywords: 'đồ gỗ mỹ nghệ, tượng gỗ phong thủy, trầm hương khánh hòa, tượng phật di lặc, tượng quan công, phù điêu gỗ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="bg-[#0A0A0A] text-[#EDEDED] antialiased selection:bg-[#C5A059] selection:text-black">
        {children}
      </body>
    </html>
  );
}
