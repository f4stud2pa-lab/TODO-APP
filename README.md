# 투두 리스트 앱

React + TypeScript + Vite + Tailwind CSS로 만든 현대적인 투두 리스트 애플리케이션입니다.

## 기능

- ✅ 할 일 추가/삭제
- ✅ 할 일 완료 체크/언체크
- ✅ 할 일 수정 (더블클릭)
- ✅ 필터링 (전체/진행중/완료)
- ✅ 완료된 항목 일괄 삭제
- ✅ localStorage를 통한 데이터 저장 (새로고침 후에도 유지)
- ✅ 반응형 디자인
- ✅ 아름다운 UI/UX

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 으로 접속하세요.

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 사용 방법

1. 상단 입력창에 할 일을 입력하고 "추가" 버튼을 클릭하거나 Enter를 누르세요
2. 체크박스를 클릭하여 할 일을 완료 처리할 수 있습니다
3. 할 일 텍스트를 더블클릭하면 수정할 수 있습니다
4. 마우스를 올리면 나타나는 수정/삭제 버튼을 사용하세요
5. 필터 버튼으로 원하는 항목만 볼 수 있습니다

## 기술 스택

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빠른 빌드 도구
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **localStorage** - 브라우저 저장소

## 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── TodoInput.tsx   # 할 일 입력 폼
│   ├── TodoItem.tsx    # 개별 할 일 항목
│   ├── TodoList.tsx    # 할 일 목록
│   └── TodoFilters.tsx # 필터 버튼
├── hooks/              # 커스텀 훅
│   └── useTodos.ts     # 투두 관리 로직
├── types/              # TypeScript 타입
│   └── todo.ts         # Todo 인터페이스
├── App.tsx             # 메인 앱 컴포넌트
├── main.tsx            # 엔트리 포인트
└── index.css           # 글로벌 스타일
```

## 라이선스

MIT
