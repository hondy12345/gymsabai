import type { Metadata } from "next";
import "./globals.css";

// メタデータ設定（SEO用）
export const metadata: Metadata = {
  title: "Gymsabai - タイのジム検索",
  description: "タイ旅行中に利用できるジムを簡単に検索できるサービス",
};

// ルートレイアウト: 全ページで共通のHTML構造
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased bg-gray-50">
        {/* ヘッダー - タイブルーをメインカラーに */}
        <header className="bg-thai-blue text-white p-4 shadow-md">
          <div className="container mx-auto">
            <h1 className="text-3xl font-bold">🏋️ Gymsabai</h1>
            <p className="text-sm mt-1 opacity-90">タイで使えるジムを探そう</p>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main className="container mx-auto p-4 min-h-screen">
          {children}
        </main>

        {/* フッター - タイブルーで統一感を出す */}
        <footer className="bg-thai-blue text-white p-6 mt-8">
          <div className="container mx-auto text-center">
            <p className="text-sm font-medium">&copy; 2024 Gymsabai. All rights reserved.</p>
            <p className="text-xs mt-2 opacity-80">
              タイで最高のジム体験を <span className="text-thai-red">❤️</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
