# MOV — Personal Style Consulting

**퍼스널컬러와 개인의 취향·분위기를 바탕으로 어울리는 스타일을 제안하는 퍼스널 스타일 컨설팅 웹사이트입니다.**

- **Live Demo:** https://mov-phi.vercel.app/
- **Repository:** https://github.com/leeyeonhui050-creator/mov

## 프로젝트 소개

MOV의 브랜드와 컨설팅 서비스를 소개하고, 방문자가 상담 신청 페이지로 이동할 수 있도록 구성한 웹사이트입니다. 브랜드 소개부터 컨설팅 안내, 진행 과정, 리뷰, FAQ까지 한 페이지에서 탐색할 수 있도록 제작했습니다.

## 주요 기능

- 브랜드 소개 및 퍼스널 스타일 컨설팅 안내
- 컨설팅 종류와 진행 과정 소개
- 리뷰 및 FAQ 콘텐츠 표시
- 데스크톱 내비게이션과 모바일 메뉴
- 상담 신청 페이지 연결
- 이벤트 팝업 및 다시 보기 제어
- 페이지 공통 영역을 JavaScript 컴포넌트로 분리해 로드

## 기술 스택

- **Frontend:** HTML, CSS, JavaScript
- **Data / Form Integration:** Google Apps Script, Google Sheets
- **Deployment:** Vercel

## 프로젝트 구조

```text
mov/
├── components/
│   ├── about/
│   ├── apply/
│   │   ├── google-apps-script/
│   │   ├── index.html
│   │   └── script.js
│   ├── consulting/
│   ├── faq/
│   ├── footer/
│   ├── header/
│   ├── process/
│   └── review/
├── css/
├── event/
├── img/
├── js/
│   ├── components.js
│   ├── main.js
│   ├── popup.js
│   └── review.js
├── index.html
└── settings.json
```

## 구현 내용

### 1. 페이지 구성 및 컴포넌트 분리

메인 페이지의 각 섹션과 공통 영역을 별도 파일로 나누고 JavaScript를 통해 필요한 위치에 불러오도록 구성했습니다. 이를 통해 헤더, 푸터, 소개 영역 등 반복되는 UI를 분리해 관리할 수 있도록 했습니다.

### 2. 반응형 내비게이션

화면 크기에 따라 데스크톱 내비게이션과 모바일 메뉴를 구분하고, 메뉴 버튼의 열림 상태를 제어하도록 구현했습니다.

### 3. 사용자 인터랙션

리뷰 표시, 이벤트 팝업, 팝업 닫기 및 일정 시간 동안 다시 보지 않기 등의 동작을 JavaScript로 구현했습니다.

### 4. 상담 신청 흐름

상담 신청 전용 페이지를 별도로 구성했습니다. 신청 데이터 처리에는 Google Apps Script 및 Google Sheets 연동을 사용합니다.

## 실행

정적 웹 프로젝트이므로 로컬 웹 서버 또는 정적 호스팅 환경에서 실행할 수 있습니다. 프로젝트의 경로 구조를 유지해야 컴포넌트와 이미지 리소스가 정상적으로 로드됩니다.

## 개발 과정에서의 경험

- 여러 페이지 영역을 컴포넌트 단위로 나누어 관리
- 반응형 레이아웃과 내비게이션 인터랙션 구현
- 폼과 외부 데이터 저장 서비스 연동
- 실제 배포 주소에서 페이지 및 사용자 흐름 확인
- AI 도구를 활용한 코드 초안 작성, 오류 분석 및 개선

