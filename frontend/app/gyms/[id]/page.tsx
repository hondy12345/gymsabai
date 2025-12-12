// ジム詳細ページ
// 動的ルーティング: /gyms/[id] で特定のジムの詳細を表示

import { getGymById, getGymFacilities } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';

// Gym型の定義
type Gym = {
  id: number;
  name_en: string;
  name_ja: string | null;
  name_th: string | null;
  city: string;
  area: string;
  address_en: string;
  address_th: string | null;
  latitude: number;
  longitude: number;
  visitor_allowed: boolean;
  visitor_price_thb: number | null;
  description_en: string | null;
  description_ja: string | null;
  website_url: string | null;
  phone: string | null;
  opening_hours: string | null; // JSON文字列
  created_at: string;
  updated_at: string;
};

// Facility型の定義
type Facility = {
  id: number;
  gym_id: number;
  facility_type: string;
  description: string | null;
};

// 設備タイプの日本語表示マップ
const facilityTypeMap: { [key: string]: { label: string; icon: string } } = {
  free_weights: { label: 'フリーウェイト', icon: '🏋️' },
  machines: { label: 'マシン', icon: '⚙️' },
  cardio: { label: '有酸素マシン', icon: '🏃' },
  shower: { label: 'シャワー', icon: '🚿' },
  locker: { label: 'ロッカー', icon: '🔒' },
  parking: { label: '駐車場', icon: '🅿️' },
  wifi: { label: 'Wi-Fi', icon: '📶' },
};

// 営業時間をパース
function parseOpeningHours(hoursJson: string | null) {
  if (!hoursJson) return null;
  try {
    return JSON.parse(hoursJson);
  } catch {
    return null;
  }
}

// 営業時間の表示用
const dayLabels: { [key: string]: string } = {
  monday: '月曜日',
  tuesday: '火曜日',
  wednesday: '水曜日',
  thursday: '木曜日',
  friday: '金曜日',
  saturday: '土曜日',
  sunday: '日曜日',
};

// ページコンポーネント
export default async function GymDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const gymId = parseInt(params.id, 10);

  // IDが不正な場合は404
  if (isNaN(gymId)) {
    notFound();
  }

  // ジム情報と設備情報を並行取得
  const [gym, facilities] = await Promise.all([
    getGymById(gymId),
    getGymFacilities(gymId),
  ]);

  // ジムが見つからない場合は404
  if (!gym) {
    notFound();
  }

  const gymData = gym as Gym;
  const facilitiesData = facilities as Facility[];
  const openingHours = parseOpeningHours(gymData.opening_hours);

  return (
    <div className="max-w-4xl mx-auto">
      {/* 戻るボタン */}
      <Link
        href="/"
        className="inline-flex items-center text-thai-blue hover:text-thai-blue/80 mb-4"
      >
        ← 一覧に戻る
      </Link>

      {/* ジム名セクション */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-thai-blue/20">
        <h1 className="text-3xl font-bold text-thai-blue mb-2">
          {gymData.name_ja || gymData.name_en}
        </h1>
        <p className="text-lg text-gray-600 mb-1">{gymData.name_en}</p>
        {gymData.name_th && (
          <p className="text-md text-gray-500">{gymData.name_th}</p>
        )}

        {/* 都市・エリアバッジ */}
        <div className="mt-4 flex gap-2 flex-wrap">
          <span className="inline-block bg-thai-blue/10 text-thai-blue text-sm font-medium px-4 py-2 rounded-full border border-thai-blue/30">
            🏙️ {gymData.city}
          </span>
          <span className="inline-block bg-thai-blue/10 text-thai-blue text-sm font-medium px-4 py-2 rounded-full border border-thai-blue/30">
            📍 {gymData.area}
          </span>
        </div>
      </div>

      {/* 料金情報 */}
      {gymData.visitor_allowed && gymData.visitor_price_thb && (
        <div className="bg-thai-red/5 rounded-lg shadow-md p-6 mb-6 border-2 border-thai-red/30">
          <h2 className="text-xl font-bold text-thai-red mb-3">
            💰 ビジター料金
          </h2>
          <p className="text-3xl font-bold text-thai-red">
            ฿{gymData.visitor_price_thb.toLocaleString()}{' '}
            <span className="text-lg font-normal">/ 日</span>
          </p>
          <p className="text-sm text-gray-600 mt-2">
            ※ビジター利用可能です
          </p>
        </div>
      )}

      {/* 説明 */}
      {gymData.description_ja && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-thai-blue/20">
          <h2 className="text-xl font-bold text-thai-blue mb-3">📝 説明</h2>
          <p className="text-gray-700 leading-relaxed">{gymData.description_ja}</p>
          {gymData.description_en && (
            <p className="text-gray-600 leading-relaxed mt-4 text-sm border-t pt-4">
              {gymData.description_en}
            </p>
          )}
        </div>
      )}

      {/* 設備情報 */}
      {facilitiesData.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-thai-blue/20">
          <h2 className="text-xl font-bold text-thai-blue mb-4">🏋️ 設備</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {facilitiesData.map((facility) => {
              const facilityInfo = facilityTypeMap[facility.facility_type] || {
                label: facility.facility_type,
                icon: '✓',
              };
              return (
                <div
                  key={facility.id}
                  className="bg-thai-blue/5 p-3 rounded-lg border border-thai-blue/20"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{facilityInfo.icon}</span>
                    <span className="text-sm font-medium text-thai-blue">
                      {facilityInfo.label}
                    </span>
                  </div>
                  {facility.description && (
                    <p className="text-xs text-gray-600 mt-1">
                      {facility.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 営業時間 */}
      {openingHours && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-thai-blue/20">
          <h2 className="text-xl font-bold text-thai-blue mb-4">🕒 営業時間</h2>
          <div className="space-y-2">
            {Object.entries(dayLabels).map(([dayEn, dayJa]) => {
              const hours = openingHours[dayEn];
              return (
                <div
                  key={dayEn}
                  className="flex justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <span className="font-medium text-gray-700">{dayJa}</span>
                  <span className="text-gray-600">{hours || '休み'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 住所・連絡先 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-thai-blue/20">
        <h2 className="text-xl font-bold text-thai-blue mb-4">📍 アクセス情報</h2>

        {/* 住所 */}
        <div className="mb-4">
          <h3 className="text-sm font-bold text-gray-700 mb-1">住所</h3>
          <p className="text-gray-700">{gymData.address_en}</p>
          {gymData.address_th && (
            <p className="text-gray-600 text-sm mt-1">{gymData.address_th}</p>
          )}
        </div>

        {/* 電話番号 */}
        {gymData.phone && (
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-700 mb-1">電話番号</h3>
            <a
              href={`tel:${gymData.phone}`}
              className="text-thai-blue hover:underline"
            >
              📞 {gymData.phone}
            </a>
          </div>
        )}

        {/* ウェブサイト */}
        {gymData.website_url && (
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-700 mb-1">ウェブサイト</h3>
            <a
              href={gymData.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-thai-blue hover:underline break-all"
            >
              🌐 {gymData.website_url}
            </a>
          </div>
        )}

        {/* Google Maps */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-1">地図</h3>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${gymData.name_en}, ${gymData.address_en}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-sm text-white bg-thai-blue hover:bg-thai-blue/90 px-4 py-2 rounded-lg transition-colors"
          >
            🗺️ Google Mapsで開く →
          </a>
          <p className="text-gray-500 text-xs mt-2">
            緯度: {gymData.latitude}, 経度: {gymData.longitude}
          </p>
        </div>
      </div>

      {/* 戻るボタン（下部） */}
      <div className="text-center mb-8">
        <Link
          href="/"
          className="inline-block bg-thai-blue hover:bg-thai-blue/90 text-white font-medium py-3 px-8 rounded-lg transition-colors shadow-sm hover:shadow-md"
        >
          ← 一覧に戻る
        </Link>
      </div>
    </div>
  );
}
