# homesweethome-scraper

Seoul 시청 청소년 프로그램 게시판(bbsListJson)을 조회하여 오늘자 항목을 MongoDB에 저장하는 간단한 TypeScript 스크래퍼입니다.

## 주요 기능

- POST 요청으로 `bbsListJson.json` API를 호출해 게시물 목록을 가져옵니다.
- 응답의 `resultList`에서 오늘자(optn3)가 포함된 항목만 필터링합니다.
- MongoDB가 설정돼 있으면 항목을 upsert 방식으로 저장합니다.

## 전제(Prerequisites)

- Node.js 16+ (권장)
- npm
- (선택) MongoDB 인스턴스 — 저장을 원하면 필요

## 설치

프로젝트 루트에서 의존성을 설치하세요:

```bash
npm install
```

## 환경 변수

프로젝트는 `.env` 파일 또는 환경 변수를 통해 MongoDB 연결 정보를 읽습니다. 다음 변수를 설정할 수 있습니다:

- MONGO_URI: MongoDB 연결 문자열 (예: `mongodb://user:pass@host:27017`)
- MONGO_DB: 저장할 데이터베이스 이름
- MONGO_COLLECTION: 저장할 컬렉션 이름

예시 `.env`:

```
MONGO_URI=mongodb://localhost:27017
MONGO_DB=homesweethome
MONGO_COLLECTION=bbs
```

MongoDB 관련 변수가 설정되지 않으면, 스크래퍼는 데이터를 DB에 저장하지 않고 로그만 남깁니다.

## 스크립트

package.json에 정의된 주요 스크립트:

- `npm run start` — `ts-node`로 `index.ts`를 직접 실행
- `npm run build` — TypeScript 컴파일러로 빌드

## 사용법

기본 실행 (ts-node 사용):

```bash
npm run start -- <옵션들>
```

인수는 공백으로 구분되는 `key=value` 형식으로 전달합니다. 전달한 키는 내부 `form` 객체의 필드를 덮어씁니다. 기본 폼 필드는 다음과 같습니다:

```text
bbsId: 'BMSR00015'
pageIndex: '1'
searchAdresGu: ''
searchCondition: ''
searchKeyword: ''
optn2: ''
optn5: ''
```

예: `pageIndex`와 `bbsId`를 변경해서 실행

```bash
npm run start -- pageIndex=2 bbsId=BMSR00020
```

빌드 후 실행 (옵션)

```bash
npm run build
node index.js
```

(프로젝트의 `tsconfig.json` 설정에 따라 컴파일 결과물의 경로가 달라질 수 있습니다. `index.js`가 빌드 출력에 생성되는지 확인하세요.)

## 예시 출력

- MongoDB 연결 문자열이 없으면 콘솔에 `MONGO_URI not set — skipping MongoDB insert.`가 출력됩니다.
- MongoDB에 정상 저장되면 `MongoDB bulkWrite OK:` 로그가 출력됩니다.

## 오류 처리

- 네트워크 요청 실패는 에러 메시지와 함께 프로세스 종료 코드 1로 설정될 수 있습니다.

## 커스터마이징

- `defaultForm`을 변경하거나 `buildFormFromArgs()` 로직을 사용해 추가 인자를 파싱할 수 있습니다.
- 저장 방식(예: 별도의 중복 체크)을 변경하려면 `saveToMongo` 함수를 수정하세요.

## 라이선스

MIT

---

필요하면 README에 더 자세한 예제(응답 JSON 샘플, 더 많은 실행 시나리오)나 `tsconfig.json`/빌드 경로에 맞춘 실행 예시를 추가해 드릴게요.