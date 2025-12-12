// APIルート: ジム一覧を返すエンドポイント
// URL: /api/gyms

import { NextResponse } from 'next/server';
import { getGyms } from '@/lib/db';

// GET リクエストを処理する関数
export async function GET() {
  try {
    // データベースからジム一覧を取得
    const gyms = await getGyms();

    // JSON形式でレスポンスを返す
    return NextResponse.json({
      success: true,
      data: gyms,
      count: Array.isArray(gyms) ? gyms.length : 0
    });
  } catch (error) {
    // エラーが発生した場合
    console.error('Database error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch gyms',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
