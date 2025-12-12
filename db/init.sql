-- Gymsabai データベース初期化スクリプト
-- MariaDBコンテナ起動時に自動実行されます

-- 既存のテーブルがあれば削除（開発用）
DROP TABLE IF EXISTS gym_facilities;
DROP TABLE IF EXISTS gyms;

-- ジム情報テーブル
CREATE TABLE gyms (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ジムID',
    name_en VARCHAR(255) NOT NULL COMMENT 'ジム名（英語）',
    name_ja VARCHAR(255) NULL COMMENT 'ジム名（日本語）',
    name_th VARCHAR(255) NULL COMMENT 'ジム名（タイ語）',
    area VARCHAR(100) NOT NULL COMMENT 'エリア名（例: Sukhumvit, Silom）',
    address_en TEXT NOT NULL COMMENT '住所（英語）',
    address_th TEXT NULL COMMENT '住所（タイ語）',
    latitude DECIMAL(10, 8) NOT NULL COMMENT '緯度',
    longitude DECIMAL(11, 8) NOT NULL COMMENT '経度',
    visitor_allowed BOOLEAN NOT NULL DEFAULT TRUE COMMENT 'ビジター利用可否',
    visitor_price_thb INT NULL COMMENT 'ビジター1日料金（タイバーツ）',
    description_en TEXT NULL COMMENT '説明（英語）',
    description_ja TEXT NULL COMMENT '説明（日本語）',
    website_url VARCHAR(500) NULL COMMENT 'ウェブサイトURL',
    phone VARCHAR(50) NULL COMMENT '電話番号',
    opening_hours JSON NULL COMMENT '営業時間（JSON形式）',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '作成日時',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新日時',
    INDEX idx_area (area),
    INDEX idx_visitor_allowed (visitor_allowed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ジム情報テーブル';

-- ジム設備テーブル
CREATE TABLE gym_facilities (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT '設備ID',
    gym_id INT NOT NULL COMMENT 'ジムID（外部キー）',
    facility_type ENUM(
        'free_weights',     -- フリーウェイト
        'machines',         -- マシン
        'cardio',          -- 有酸素マシン
        'shower',          -- シャワー
        'locker',          -- ロッカー
        'parking',         -- 駐車場
        'wifi'             -- Wi-Fi
    ) NOT NULL COMMENT '設備タイプ',
    description TEXT NULL COMMENT '設備の説明',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '作成日時',
    FOREIGN KEY (gym_id) REFERENCES gyms(id) ON DELETE CASCADE,
    INDEX idx_gym_id (gym_id),
    INDEX idx_facility_type (facility_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ジム設備テーブル';

-- サンプルデータの投入
-- 1. Fitness First Platinum (Sukhumvit)
INSERT INTO gyms (
    name_en, name_ja, name_th, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Fitness First Platinum',
    'フィットネスファースト プラチナム',
    'ฟิตเนส เฟิร์สท์ แพลทินัม',
    'Sukhumvit',
    '399 Sukhumvit Road, Khlong Toei Nuea, Watthana, Bangkok',
    '399 ถนนสุขุมวิท แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพมหานคร',
    13.73931000,
    100.56076000,
    TRUE,
    500,
    'Premium gym with full equipment, located in EmQuartier mall',
    'エンクオーティアモール内の高級ジム。充実した設備が魅力',
    'https://www.fitnessfirst.co.th',
    '+66 2 003 6301',
    '{"monday": "06:00-22:00", "tuesday": "06:00-22:00", "wednesday": "06:00-22:00", "thursday": "06:00-22:00", "friday": "06:00-22:00", "saturday": "08:00-20:00", "sunday": "08:00-20:00"}'
);

-- 2. Virgin Active (Silom)
INSERT INTO gyms (
    name_en, name_ja, name_th, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Virgin Active',
    'ヴァージン・アクティブ',
    'เวอร์จิน แอคทีฟ',
    'Silom',
    '1060 Silom Road, Bangrak, Bangkok',
    '1060 ถนนสีลม แขวงบางรัก เขตบางรัก กรุงเทพมหานคร',
    13.72746000,
    100.53112000,
    TRUE,
    600,
    'Modern gym with swimming pool and group fitness classes',
    'プール付きの現代的なジム。グループレッスンも充実',
    'https://www.virginactive.co.th',
    '+66 2 231 2345',
    '{"monday": "05:30-22:00", "tuesday": "05:30-22:00", "wednesday": "05:30-22:00", "thursday": "05:30-22:00", "friday": "05:30-22:00", "saturday": "07:00-20:00", "sunday": "07:00-20:00"}'
);

-- 3. True Fitness (Siam)
INSERT INTO gyms (
    name_en, name_ja, name_th, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'True Fitness Siam Paragon',
    'トゥルーフィットネス サイアムパラゴン',
    'ทรู ฟิตเนส สยามพารากอน',
    'Siam',
    '991 Rama 1 Road, Pathum Wan, Bangkok',
    '991 ถนนพระราม 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพมหานคร',
    13.74660000,
    100.53489000,
    TRUE,
    450,
    'Spacious gym in Siam Paragon shopping center with complete facilities',
    'サイアムパラゴン内の広々としたジム。設備が充実',
    'https://www.truefitness.com',
    '+66 2 129 4635',
    '{"monday": "06:00-22:00", "tuesday": "06:00-22:00", "wednesday": "06:00-22:00", "thursday": "06:00-22:00", "friday": "06:00-22:00", "saturday": "08:00-21:00", "sunday": "08:00-21:00"}'
);

-- 4. Muscle Factory (Asoke)
INSERT INTO gyms (
    name_en, name_ja, name_th, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Muscle Factory',
    'マッスルファクトリー',
    'มัสเซิล แฟคทอรี่',
    'Asoke',
    'Terminal 21, 88 Sukhumvit Soi 19, Khlong Toei Nuea, Watthana, Bangkok',
    'เทอร์มินอล 21, 88 ซอยสุขุมวิท 19 แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพมหานคร',
    13.73758000,
    100.56029000,
    TRUE,
    300,
    'Budget-friendly gym focused on strength training, popular among locals',
    'コスパ重視の筋トレ特化型ジム。地元の人に人気',
    'https://www.musclefactory.co.th',
    '+66 2 108 0888',
    '{"monday": "06:00-23:00", "tuesday": "06:00-23:00", "wednesday": "06:00-23:00", "thursday": "06:00-23:00", "friday": "06:00-23:00", "saturday": "07:00-22:00", "sunday": "07:00-22:00"}'
);

-- 5. Jetts Fitness (Thonglor)
INSERT INTO gyms (
    name_en, name_ja, name_th, area, address_en, address_th,
    latitude, longitude, visitor_allowed, visitor_price_thb,
    description_en, description_ja, website_url, phone, opening_hours
) VALUES (
    'Jetts Fitness Thonglor',
    'ジェッツフィットネス トンロー',
    'เจ็ทส์ ฟิตเนส ทองหล่อ',
    'Thonglor',
    '123 Sukhumvit 55 (Thonglor), Khlong Tan Nuea, Watthana, Bangkok',
    '123 สุขุมวิท 55 (ทองหล่อ) แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร',
    13.73334000,
    100.58391000,
    TRUE,
    350,
    '24-hour gym with modern equipment, perfect for travelers with flexible schedules',
    '24時間営業のモダンなジム。時間を気にせず利用できる',
    'https://www.jetts.co.th',
    '+66 2 714 9999',
    '{"monday": "24 hours", "tuesday": "24 hours", "wednesday": "24 hours", "thursday": "24 hours", "friday": "24 hours", "saturday": "24 hours", "sunday": "24 hours"}'
);

-- 設備データの投入（サンプル）
-- Fitness First Platinumの設備
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(1, 'free_weights', 'Complete dumbbell set up to 50kg'),
(1, 'machines', 'Latest Technogym equipment'),
(1, 'cardio', 'Treadmills, ellipticals, bikes'),
(1, 'shower', 'Premium shower facilities'),
(1, 'locker', 'Secure lockers with digital locks'),
(1, 'wifi', 'High-speed WiFi available');

-- Virgin Activeの設備
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(2, 'free_weights', 'Olympic weights and dumbbells'),
(2, 'machines', 'Life Fitness equipment'),
(2, 'cardio', 'Cardio area with TV screens'),
(2, 'shower', 'Clean shower rooms'),
(2, 'locker', 'Day-use lockers available'),
(2, 'parking', 'Building parking available');

-- True Fitnessの設備
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(3, 'free_weights', 'Full range of free weights'),
(3, 'machines', 'Variety of strength machines'),
(3, 'cardio', 'Large cardio section'),
(3, 'shower', 'Spacious shower facilities'),
(3, 'locker', 'Locker rental available'),
(3, 'wifi', 'Free WiFi');

-- Muscle Factoryの設備
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(4, 'free_weights', 'Heavy weights up to 60kg dumbbells'),
(4, 'machines', 'Basic but sufficient equipment'),
(4, 'cardio', 'Limited cardio equipment'),
(4, 'shower', 'Basic showers'),
(4, 'locker', 'Simple lockers');

-- Jetts Fitnessの設備
INSERT INTO gym_facilities (gym_id, facility_type, description) VALUES
(5, 'free_weights', 'Modern free weight area'),
(5, 'machines', 'New equipment'),
(5, 'cardio', 'Full cardio section'),
(5, 'shower', '24-hour shower access'),
(5, 'locker', 'Smart lockers'),
(5, 'wifi', 'WiFi included'),
(5, 'parking', 'Street parking nearby');

-- 初期化完了メッセージ
SELECT 'Database initialization completed!' AS Status;
SELECT COUNT(*) AS 'Total Gyms' FROM gyms;
SELECT COUNT(*) AS 'Total Facilities' FROM gym_facilities;
