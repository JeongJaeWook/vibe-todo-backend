# Todo Backend

## 📝 프로젝트 개요
이 프로젝트는 Todo 애플리케이션의 백엔드 서버입니다. Node.js와 Express를 사용하여 구축되었으며, 사용자의 프롬프트 히스토리를 텍스트 파일로 기록하는 기능을 제공합니다.

## 🛠 기술 스택
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: JavaScript
- **Utilities**: cors, body-parser

## 🚀 시작하기 (Getting Started)

### 사전 요구사항
* Node.js가 설치되어 있어야 합니다.

### 설치 및 실행
```bash
# 의존성 설치
npm install

# 서버 실행
npm start
```

서버는 기본적으로 `http://localhost:5050`에서 실행됩니다. (macOS 환경에서 5000번 포트 충돌 방지를 위해 변경되었습니다.)

## 📡 API 명세

### 1. 기본 상태 확인
- **URL**: `/`
- **Method**: `GET`
- **Description**: 서버가 정상 작동 중인지 확인합니다.

### 2. 프롬프트 기록 (Record Prompt)
- **URL**: `/api/record-prompt`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
  ```json
  {
    "prompt": "기록할 프롬프트 내용"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Prompt recorded successfully"
  }
  ```
- **기능**: 요청받은 프롬프트 내용을 서버 시간과 함께 `prompt_history.txt` 파일에 타임스탬프와 함께 추가합니다.

### 3. 할일 추가 (Create Task)
- **URL**: `/api/tasks`
- **Method**: `POST`
- **Body**: `{ "task": "할일 내용" }`

### 4. 할일 목록 조회 (Get Tasks)
- **URL**: `/api/tasks`
- **Method**: `GET`

### 5. 할일 수정 (Update Task)
- **URL**: `/api/tasks/:id`
- **Method**: `PUT`
- **Body**: `{ "task": "수정할 내용" }`

### 6. 할일 삭제 (Delete Task)
- **URL**: `/api/tasks/:id`
- **Method**: `DELETE`

## 🖥 ️프론트엔드 연동 (Frontend Integration)
기존 프로젝트와 분리된 새로운 프론트엔드 앱이 구축되었습니다.
- **새 프로젝트 경로**: `/todo_node_app`
- **백엔드 주소**: `http://localhost:5050/api/tasks`
- **주요 기능**: 
  - 할 일 생성, 조회, 수정, 삭제 (Full CRUD)
  - 상태 순환 토글 (대기 -> 진행중 -> 완료 -> 미뤄짐)
  - 실시간 내용 수정 (Inline Editing)

## 📂 파일 구조
- `server.js`: 메인 서버 파일. 미들웨어 및 라우터 설정.
- `routers/tasks.js`: 할 일 관련 API 라우터.
- `models/Todo.js`: Todo 데이터베이스 스키마 및 모델 정의 파일.
- `prompt_history.txt`: 프롬프트 기록이 저장되는 파일.
- `package.json`: 프로젝트 의존성 및 스크립트 관리.

## 🔄 개발 변경 로그 (Changelog)
- **[2025-12-31]**: 
  - 백엔드 완전 연동형 신규 프론트엔드(`todo_node_app`) 구축.
  - 프론트엔드(`script.js`)를 Firebase에서 로컬 백엔드로 마이그레이션 테스트 완료.
  - 프론트엔드(`script.js`)를 Firebase에서 로컬 백엔드로 마이그레이션.
  - Todo 스키마 및 라우터에 `status` 필드(대기, 진행중, 완료, 미뤄짐) 지원 추가.
  - 할 일 삭제(`DELETE /api/tasks/:id`) 라우터 구현.
  - 할 일 수정(`PUT /api/tasks/:id`) 라우터 구현.
  - 할 일 조회(`GET /api/tasks`) 라우터 구현 및 명세 업데이트.
  - 라우터 폴더명 변경 (`routes` -> `routers`).
  - Express Router를 사용하여 API 모듈화 (`routers/tasks.js` 분리).
  - Todo 스키마 고도화: `isComplete` 필드 제거 및 별도 파일(`models/Todo.js`)로 분리.
  - Todo 데이터베이스 스키마 설계 및 모델 정의 (`task`, `createdAt`).
  - 할일 추가(`POST /api/tasks`) 및 조회(`GET /api/tasks`) API 구현.
  - `README.md` 및 `prompt_history.txt` 동시 업데이트 정책 적용.
  - 서버 포트 변경 (5000 -> 5050, macOS AirPlay 충돌 방지).
  - MongoDB 연결 로깅 및 에러 핸들링 추가.
  - MongoDB 연결 설정 추가 (Database: `todo_db`).
  - 프로젝트 초기화 및 환경 설정.
  - Express 서버 구축.
  - CORS 및 Body-Parser 미들웨어 적용.
  - `/api/record-prompt` 엔드포인트 구현 (파일 시스템 기록).
  - `npm start` 스크립트 추가.
  - `.gitignore` 파일 추가.
