// 404ページ - ジムが見つからない場合
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto text-center py-16">
      <div className="bg-white rounded-lg shadow-md p-8 border-2 border-thai-blue/20">
        <div className="text-6xl mb-4">🏋️❓</div>
        <h1 className="text-3xl font-bold text-thai-blue mb-4">
          ジムが見つかりません
        </h1>
        <p className="text-gray-600 mb-6">
          お探しのジムは存在しないか、削除された可能性があります。
        </p>
        <Link
          href="/"
          className="inline-block bg-thai-blue hover:bg-thai-blue/90 text-white font-medium py-3 px-8 rounded-lg transition-colors shadow-sm hover:shadow-md"
        >
          ← トップページに戻る
        </Link>
      </div>
    </div>
  );
}
