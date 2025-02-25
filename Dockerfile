# 1. Node.js 18 이미지 사용
FROM node:18

# 2. 작업 디렉토리 생성 및 이동
WORKDIR /app

# 3. package.json과 package-lock.json 먼저 복사
COPY package.json package-lock.json ./

# 4. 의존성 설치
RUN npm install

# 5. 전체 프로젝트 복사 (이전 단계까지 캐싱 활용)
COPY . . 

# 6. Vite 개발 서버 실행 (호스트 접근 허용)
CMD ["npm", "run", "dev", "--", "--host"]
