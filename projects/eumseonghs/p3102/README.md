# 곁 — 신학 공부 질문 노트

## 실행하기

정적 파일만 여는 대신 Node.js 서버를 실행해야 질문 답변 기능을 사용할 수 있어요. Node.js 18 이상이 필요합니다.

1. `.env.example`을 복사해 `.env` 파일을 만듭니다.
2. `.env`에 OpenAI API 키와 DailyGod Bible API 키를 입력합니다. OpenAI API는 사용량에 따라 비용이 발생할 수 있습니다.
3. 터미널에서 프로젝트 폴더로 이동해 `npm start`를 실행합니다.
4. 브라우저에서 `http://localhost:4173`을 엽니다.

API 키는 서버에서만 읽도록 되어 있어요. `.env` 파일을 공개 저장소에 올리거나 브라우저 코드에 입력하지 마세요. OpenAI API 키는 [OpenAI API 키 페이지](https://platform.openai.com/api-keys)에서 관리하고, DailyGod Bible API 키는 [DailyGod 개발자 페이지](https://dailygod.org/developers)에서 발급할 수 있습니다.

## 답변이 만들어지는 방식

질문과 대화 맥락에 맞는 성경 구절을 고른 뒤, 서버가 DailyGod의 한국어 Daily Version(KDV) 본문을 조회합니다. AI는 실제로 조회된 본문을 근거로 답하고, 화면에 확인한 구절을 함께 표시합니다. 본문을 확인하지 못하면 추측으로 답하지 않고 추가 정보를 요청합니다. 답변 생성 시 본문 내용과 해석을 구분하고, 교단이나 학자에 따라 해석이 달라지는 주제는 그 차이를 설명하도록 안내합니다.

AI가 본문을 잘못 적용하거나 구절 선택이 질문과 맞지 않을 수 있으므로 중요한 과제나 신앙 관련 판단에는 수업 자료와 사용 중인 성경 번역본도 함께 확인하세요. 사이트는 Korean Daily Version(KDV)을 사용합니다.

KDV 본문 출처 표기: “Korean Daily Version (KDV) — DailyGod”.
