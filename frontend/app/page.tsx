// ホームページ（ジム一覧ページ）
// Server Componentでデータを取得し、Client Componentに渡す

import { getGyms } from '@/lib/db';
import GymList from './components/GymList';

// Gym型の定義
type Gym = {
  id: number;
  name_en: string;
  name_ja: string | null;
  city: string;
  area: string;
  visitor_price_thb: number | null;
  description_ja: string | null;
};

// Server Componentとして実装（データベースからデータを取得）
export default async function Home() {
  let gyms: Gym[] = [];
  let error = null;

  try {
    // データベースからジム一覧を取得
    const result = await getGyms();
    gyms = result as Gym[];
  } catch (e) {
    // エラーが発生した場合
    error = e instanceof Error ? e.message : 'データベース接続エラー';
    console.error('Error fetching gyms:', error);
  }

  // エラーがある場合はエラー表示
  if (error) {
    return (
      <div>
        <h2 className="text-3xl font-bold mb-6 text-thai-blue">🇹🇭 タイのジム一覧</h2>
        <div className="mb-6 p-4 bg-thai-red/10 border-2 border-thai-red text-thai-red rounded-lg">
          <p className="font-bold">エラーが発生しました</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // データがない場合
  if (gyms.length === 0) {
    return (
      <div>
        <h2 className="text-3xl font-bold mb-6 text-thai-blue">🇹🇭 タイのジム一覧</h2>
        <div className="p-8 text-center text-gray-500">
          <p>ジムデータがありません</p>
        </div>
      </div>
    );
  }

  // GymListコンポーネントにデータを渡す
  return <GymList gyms={gyms} />;
}
