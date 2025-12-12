# Next.js開発環境用Dockerfile
FROM node:20-alpine

# 作業ディレクトリを設定
WORKDIR /app

# package.jsonとpackage-lock.jsonをコピー（依存関係のインストール用）
COPY package*.json ./

# 依存関係をインストール
RUN npm install

# アプリケーションのソースコードをコピー
COPY . .

# ポート3000を公開
EXPOSE 3000

# 開発サーバーを起動（docker-compose.ymlでコマンド指定しているのでここでは不要）
# CMD ["npm", "run", "dev"]
