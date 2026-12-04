# Text & Layer Selector

Figma에서 검색 범위를 선택하고 텍스트나 레이어 이름을 검색·변경합니다. 프레임, 그룹, 오토레이아웃, 컴포넌트도 유형별로 찾아 구조를 바꿀 수 있습니다.

## 실행 및 빌드

1. Figma Desktop에서 `Plugins → Development → Import plugin from manifest…`를 열고 이 폴더의 `manifest.json`을 선택합니다.
2. UI 스타일이나 로고를 수정한 뒤 `npm run build`를 실행하면 스타일과 로고가 `ui.html`에 포함됩니다.
3. 플러그인의 실행 로직은 `code.js`에서 관리합니다. `npm run typecheck`는 TypeScript 예제를 검사합니다.
4. 플러그인과 내장 도움말은 Figma의 밝은 테마와 어두운 테마를 따릅니다.

## 로컬 가이드

`npm run dev`를 실행한 뒤 [사용 가이드](http://127.0.0.1:5500/guide/) 또는 [버전 히스토리](http://127.0.0.1:5500/history/)를 엽니다. Windows PowerShell에서는 `npm.cmd run dev`를 사용할 수 있습니다.

## 플러그인 UI

Figma에서 실행되는 플러그인 화면은 `ui.html`을 기준으로 관리합니다. 버튼과 한 줄 입력칸은 공통 34px 높이를 사용합니다. 여러 줄 입력란은 내용을 편집할 공간을 유지합니다. [Figma 플러그인 UI 개발 문서](https://developers.figma.com/docs/plugins/creating-ui/)

## 버전 히스토리 작성 기준

- 현재 버전은 `package.json`의 `version`을 기준으로 `history/index.html`에 표시합니다. 버전이 바뀌면 현재 버전 표시를 갱신하고 기존 버전의 기록은 남깁니다.
- 사용자가 체감할 수 있는 기능 추가, 변경, 수정, 삭제를 기록합니다. 변경된 점을 쉬운 말로 설명하고, 사용 방법이 있다면 실제 화면에 표시되는 버튼이나 메뉴 이름으로 안내합니다.

## GitHub Pages

main 브랜치에 푸시하면 GitHub Actions가 사용 가이드와 버전 히스토리를 배포합니다. [사용 가이드](https://geulrara.github.io/text-layer-selector/guide/) · [버전 히스토리](https://geulrara.github.io/text-layer-selector/history/)

## 공통 파일 구조

- `manifest.json`, `code.ts`, `code.js`, `ui.html` — Figma 진입점, 소스 및 실행 파일
- `index.html`, `guide/index.html`, `history/index.html` — 가이드 진입점, 사용 안내와 버전 히스토리
- `css/common.css` — 공통 색상, 글꼴, 간격, 컨트롤과 모션 토큰
- `css/guide.css`, `css/ui.css` — 공통 가이드 레이아웃과 플러그인 전용 레이아웃
- `build.cjs`, `dev-server.cjs` — 빌드 및 자동 새로고침을 지원하는 로컬 서버

각 플러그인은 개별 폴더에서 실행하고 배포할 수 있도록 같은 `common.css`와 `guide.css`를 포함합니다. 공통 스타일 변경 시 세 폴더에 함께 반영하세요. 가이드 모션은 시스템의 동작 줄이기 설정을 따릅니다.
