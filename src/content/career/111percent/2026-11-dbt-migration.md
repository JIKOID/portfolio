---
year: 2026
month: 11
period: 2026.11 – 진행 중
org: 111퍼센트 · 데이터 엔지니어
company: 111퍼센트
title: 데이터 파이프라인 dbt 마이그레이션
current: true
---

보안 정책상 Gitlab에서 SQL을 관리할 수 없게 되어, 적재 쿼리를 dbt 모델로 전환하고 있습니다.

### 배경
- 보안상 Gitlab을 통한 SQL 관리 중단이 결정됨
- 대체 방안의 조건과 선택지를 정리한 검토 문서를 작성해 공유하고, 회의를 거쳐 dbt 이관으로 결정

### 업무 내용
- 로컬 환경에서 dbt profiles·project 설정, 모델 생성 테스트, Airflow 연동 가능 여부 검증
- game, marketing, probability 도메인별로 dbt 프로젝트 분리 설계
- 게임 이벤트 로그 적재 쿼리 18개 모델 전환 및 마케팅 13개 모델 전환
- 컬럼 타입 및 중복 방지, 필수 컬럼 정의 등 모델별 테스트 코드로 데이터 품질 검증 자동화
- NULL이 포함된 unique_key를 비교할 수 있도록 BigQuery용 커스텀 매크로 작성 (BigQuery에는 기본 매크로가 없음)
