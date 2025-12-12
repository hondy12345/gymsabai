'use client';

// クライアントコンポーネント: ジム一覧と検索機能
// ユーザーのインタラクション（検索・フィルター）を処理するため、Client Componentとして実装

import { useState, useMemo } from 'react';
import Link from 'next/link';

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

type GymListProps = {
  gyms: Gym[];
};

export default function GymList({ gyms }: GymListProps) {
  // 検索・フィルターの状態管理
  const [searchText, setSearchText] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  // ユニークな都市とエリアのリストを取得
  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(gyms.map(gym => gym.city)));
    return uniqueCities.sort();
  }, [gyms]);

  const areas = useMemo(() => {
    // 選択された都市のエリアのみ表示
    const filteredGyms = selectedCity
      ? gyms.filter(gym => gym.city === selectedCity)
      : gyms;
    const uniqueAreas = Array.from(new Set(filteredGyms.map(gym => gym.area)));
    return uniqueAreas.sort();
  }, [gyms, selectedCity]);

  // フィルタリングされたジムリスト
  const filteredGyms = useMemo(() => {
    return gyms.filter(gym => {
      // テキスト検索（ジム名）
      const matchesSearch = searchText === '' ||
        (gym.name_ja && gym.name_ja.toLowerCase().includes(searchText.toLowerCase())) ||
        gym.name_en.toLowerCase().includes(searchText.toLowerCase());

      // 都市フィルター
      const matchesCity = selectedCity === '' || gym.city === selectedCity;

      // エリアフィルター
      const matchesArea = selectedArea === '' || gym.area === selectedArea;

      return matchesSearch && matchesCity && matchesArea;
    });
  }, [gyms, searchText, selectedCity, selectedArea]);

  // フィルターリセット
  const handleReset = () => {
    setSearchText('');
    setSelectedCity('');
    setSelectedArea('');
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-thai-blue">🇹🇭 タイのジム一覧</h2>

      {/* 検索・フィルターエリア */}
      <div className="mb-6 p-5 bg-white rounded-lg shadow-sm border-2 border-thai-blue/20">
        {/* テキスト検索 */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-thai-blue">
            🔍 ジム名で検索
          </label>
          <input
            type="text"
            placeholder="ジム名を入力..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="border-2 border-thai-blue/30 rounded-lg p-2 w-full focus:border-thai-blue focus:outline-none focus:ring-2 focus:ring-thai-blue/20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 都市フィルター */}
          <div>
            <label className="block text-sm font-medium mb-2 text-thai-blue">
              🏙️ 都市で絞り込み
            </label>
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                // 都市を変更したらエリアフィルターをリセット
                setSelectedArea('');
              }}
              className="border-2 border-thai-blue/30 rounded-lg p-2 w-full focus:border-thai-blue focus:outline-none focus:ring-2 focus:ring-thai-blue/20"
            >
              <option value="">全都市</option>
              {cities.map(city => (
                <option key={city} value={city}>
                  {city === 'Bangkok' ? 'バンコク (Bangkok)' :
                   city === 'Chiang Mai' ? 'チェンマイ (Chiang Mai)' : city}
                </option>
              ))}
            </select>
          </div>

          {/* エリアフィルター */}
          <div>
            <label className="block text-sm font-medium mb-2 text-thai-blue">
              📍 エリアで絞り込み
            </label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="border-2 border-thai-blue/30 rounded-lg p-2 w-full focus:border-thai-blue focus:outline-none focus:ring-2 focus:ring-thai-blue/20"
              disabled={areas.length === 0}
            >
              <option value="">全エリア</option>
              {areas.map(area => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
          </div>
        </div>

        {/* フィルター状態表示とリセットボタン */}
        {(searchText || selectedCity || selectedArea) && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {filteredGyms.length}件のジムが見つかりました
            </div>
            <button
              onClick={handleReset}
              className="text-sm text-thai-blue hover:text-thai-blue/80 underline"
            >
              フィルターをリセット
            </button>
          </div>
        )}
      </div>

      {/* ジム一覧 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGyms.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-500 bg-white rounded-lg border-2 border-gray-200">
            <p className="text-xl mb-2">😅</p>
            <p>条件に一致するジムが見つかりませんでした</p>
            <button
              onClick={handleReset}
              className="mt-4 text-thai-blue hover:text-thai-blue/80 underline"
            >
              フィルターをリセット
            </button>
          </div>
        ) : (
          filteredGyms.map((gym) => (
            <div
              key={gym.id}
              className="border-2 border-thai-blue/20 rounded-lg p-5 shadow-md hover:shadow-xl transition-all bg-white hover:border-thai-blue/40"
            >
              {/* ジム名 */}
              <h3 className="text-xl font-bold mb-2 text-thai-blue">
                {gym.name_ja || gym.name_en}
              </h3>
              <p className="text-sm text-gray-500 mb-3">{gym.name_en}</p>

              {/* 都市とエリア */}
              <div className="mb-3 flex gap-2 flex-wrap">
                <span className="inline-block bg-thai-blue/10 text-thai-blue text-xs font-medium px-3 py-1 rounded-full border border-thai-blue/30">
                  🏙️ {gym.city}
                </span>
                <span className="inline-block bg-thai-blue/10 text-thai-blue text-xs font-medium px-3 py-1 rounded-full border border-thai-blue/30">
                  📍 {gym.area}
                </span>
              </div>

              {/* ビジター料金 */}
              {gym.visitor_price_thb && (
                <div className="mb-3 bg-thai-red/5 p-3 rounded-lg border border-thai-red/20">
                  <p className="text-lg font-bold text-thai-red">
                    ฿{gym.visitor_price_thb.toLocaleString()}{' '}
                    <span className="text-sm font-normal">/ 日</span>
                  </p>
                </div>
              )}

              {/* 説明 */}
              {gym.description_ja && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {gym.description_ja}
                </p>
              )}

              {/* 詳細ボタン */}
              <Link
                href={`/gyms/${gym.id}`}
                className="block w-full bg-thai-blue hover:bg-thai-blue/90 text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm hover:shadow-md text-center"
              >
                詳細を見る →
              </Link>
            </div>
          ))
        )}
      </div>

      {/* 総数表示 */}
      {filteredGyms.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-thai-blue font-medium">
            全 <span className="text-2xl font-bold text-thai-red">{filteredGyms.length}</span> 件のジムが見つかりました
            {(searchText || selectedCity || selectedArea) && (
              <span className="text-sm text-gray-500 ml-2">
                (全{gyms.length}件中)
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
