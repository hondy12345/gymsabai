-- 都市カラム追加マイグレーション
-- gymsテーブルにcityカラムを追加し、既存データにBangkokを設定

-- cityカラムを追加
ALTER TABLE gyms
ADD COLUMN city VARCHAR(100) NOT NULL DEFAULT 'Bangkok' COMMENT '都市名（例: Bangkok, Chiang Mai）' AFTER name_th;

-- インデックスを追加（都市で検索する際のパフォーマンス向上）
ALTER TABLE gyms
ADD INDEX idx_city (city);

-- チェンマイのジムデータを追加
-- 1. Fitness First Chiang Mai (Chiang Mai)
INSERT INTO gyms (
    name_en, name_ja, name_th, city, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Fitness First Chiang Mai Central Festival',
    'フィットネスファースト チェンマイセントラルフェスティバル',
    'ฟิตเนส เฟิร์สท์ เชียงใหม่ เซ็นทรัล เฟสติวัล',
    'Chiang Mai',
    'Central Festival',
    '99, 99/1 Moo 4, Superhighway Chiang Mai-Lampang Road, Chiang Mai',
    '99, 99/1 หมู่ 4 ถนนซุปเปอร์ไฮเวย์เชียงใหม่-ลำปาง เชียงใหม่',
    18.79651000,
    98.96842000,
    TRUE,
    400,
    'Modern gym in Central Festival shopping mall with full equipment',
    'セントラルフェスティバル内の充実した設備のジム',
    'https://www.fitnessfirst.co.th',
    '+66 52 080 777',
    '{"monday": "06:00-22:00", "tuesday": "06:00-22:00", "wednesday": "06:00-22:00", "thursday": "06:00-22:00", "friday": "06:00-22:00", "saturday": "08:00-20:00", "sunday": "08:00-20:00"}'
);

-- 2. Punch Gym Chiang Mai (Old City)
INSERT INTO gyms (
    name_en, name_ja, name_th, city, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Punch Gym Chiang Mai',
    'パンチジム チェンマイ',
    'พั้นช์ ยิม เชียงใหม่',
    'Chiang Mai',
    'Old City',
    '177 Ratchapakhinai Rd, Tambon Si Phum, Chiang Mai',
    '177 ถนนราชภาคินัย ตำบลศรีภูมิ เชียงใหม่',
    18.78892000,
    98.98564000,
    TRUE,
    250,
    'Budget-friendly local gym popular with expats, great for serious lifters',
    'コスパ最高の地元ジム。本格的なトレーニーに人気',
    NULL,
    '+66 89 433 2211',
    '{"monday": "06:00-22:00", "tuesday": "06:00-22:00", "wednesday": "06:00-22:00", "thursday": "06:00-22:00", "friday": "06:00-22:00", "saturday": "06:00-22:00", "sunday": "06:00-22:00"}'
);

-- 3. Tony's Gym Chiang Mai (Nimman)
INSERT INTO gyms (
    name_en, name_ja, name_th, city, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Tony''s Gym',
    'トニーズジム',
    'โทนี่ ยิม',
    'Chiang Mai',
    'Nimman',
    'Soi 13, Nimmanhaemin Road, Chiang Mai',
    'ซอย 13 ถนนนิมมานเหมินท์ เชียงใหม่',
    18.80234000,
    98.96123000,
    TRUE,
    300,
    'Popular gym in trendy Nimman area, well-equipped with modern facilities',
    'ニマンヘミンの人気ジム。モダンな設備が充実',
    'https://www.facebook.com/tonysgymchiangmai',
    '+66 53 895 456',
    '{"monday": "06:00-21:00", "tuesday": "06:00-21:00", "wednesday": "06:00-21:00", "thursday": "06:00-21:00", "friday": "06:00-21:00", "saturday": "07:00-20:00", "sunday": "07:00-20:00"}'
);

-- チェンマイのジムの設備データを追加
-- Fitness First Chiang Mai
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(6, 'free_weights', 'Complete range of dumbbells and barbells'),
(6, 'machines', 'Technogym equipment'),
(6, 'cardio', 'Variety of cardio machines'),
(6, 'shower', 'Clean shower facilities'),
(6, 'locker', 'Secure lockers'),
(6, 'wifi', 'Free WiFi');

-- Punch Gym
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(7, 'free_weights', 'Heavy duty equipment, up to 60kg dumbbells'),
(7, 'machines', 'Basic machines'),
(7, 'cardio', 'Limited cardio equipment'),
(7, 'shower', 'Basic showers'),
(7, 'locker', 'Simple lockers');

-- Tony's Gym
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(8, 'free_weights', 'Good selection of free weights'),
(8, 'machines', 'Modern equipment'),
(8, 'cardio', 'Full cardio section'),
(8, 'shower', 'Nice shower rooms'),
(8, 'locker', 'Lockers available'),
(8, 'wifi', 'WiFi included'),
(8, 'parking', 'Parking available');

-- 完了メッセージ
SELECT 'Migration completed! City column added and Chiang Mai gyms inserted.' AS Status;
SELECT city, COUNT(*) as gym_count FROM gyms GROUP BY city;
