// データベース接続用のユーティリティ
// mysql2パッケージを使用してMariaDBに接続します

import mysql from 'mysql2/promise';

// 環境変数からデータベース接続情報を取得
const DATABASE_URL = process.env.DATABASE_URL || 'mysql://gymsabai_user:gymsabai_pass123@mariadb:3306/gymsabai';

// データベース接続プールを作成
// プールを使用することで、接続の再利用が可能になり、パフォーマンスが向上します
export async function getConnection() {
  const connection = await mysql.createConnection(DATABASE_URL);
  return connection;
}

// ジム一覧を取得する関数
export async function getGyms() {
  const connection = await getConnection();

  try {
    // gymsテーブルから全てのジム情報を取得
    const [rows] = await connection.execute(
      'SELECT * FROM gyms ORDER BY id ASC'
    );
    return rows;
  } finally {
    // 接続を閉じる（重要：メモリリークを防ぐ）
    await connection.end();
  }
}

// 特定のジムの詳細情報を取得する関数
export async function getGymById(id: number) {
  const connection = await getConnection();

  try {
    const [rows] = await connection.execute(
      'SELECT * FROM gyms WHERE id = ?',
      [id]
    );
    // 配列の最初の要素を返す（1件のみ）
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } finally {
    await connection.end();
  }
}

// 特定のジムの設備情報を取得する関数
export async function getGymFacilities(gymId: number) {
  const connection = await getConnection();

  try {
    const [rows] = await connection.execute(
      'SELECT * FROM gym_facilities WHERE gym_id = ?',
      [gymId]
    );
    return rows;
  } finally {
    await connection.end();
  }
}
