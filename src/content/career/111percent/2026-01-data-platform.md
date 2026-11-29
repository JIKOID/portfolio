---
year: 2026
month: 1
period: 2026.01 – 현재
org: 111퍼센트 · 데이터 엔지니어
company: 111퍼센트
title: 데이터 플랫폼 운영 및 고도화
current: true
---

게임 이벤트 로그와 메타데이터를 수집하는 BigQuery 기반 데이터 플랫폼(일간 약 1억 건, 월간 약 2TB)과 BI 대시보드를 운영하고, 적재 쿼리를 dbt로 전환하고 있습니다.

### 데이터 플랫폼 및 파이프라인 운영 (상시)
- BigQuery 기반 데이터 웨어하우스 운영, Airflow 배치 스케줄링
- 이벤트 로그 설계 및 수집 파이프라인, 게임 배포 시 메타데이터 동기화 파이프라인 운영
- Firestore 백업 → GCS → BigQuery 적재 파이프라인 운영, 이벤트 로그 수집 에러용 Pub/Sub 데드레터 구독 연동
- BigQuery 예약 쿼리 기반 준실시간 지표 수집의 멱등성을 위해 쿼리 로직 개선 (Append → Merge)

### BI 대시보드 운영 (상시)
- Redash로 월간·버전별 종합 지표, ROAS D1~D180 코호트, 게임별 신규 컨텐츠, 신작 모니터링 등 대시보드 구축
- 사내 CMS에 Redash 사용 가이드(SQL 작성, 시각화·ECharts, 대시보드, 유의사항 등)를 작성해 전사 배포

### 장애·이슈 대응
- **Redash 서버 메모리 장애**: 약 6천만 행을 반환하는 쿼리 결과가 Redis에 누적되어 서버가 중단(전사 대시보드 조회 약 1시간 중단) → `query_runner`에 결과 크기 임계값 기반 실행 차단 로직 추가, 리소스 증설 → 동일 원인 재발 0건
- **BigQuery 예약 작업 중복 실행**: 멀티 리전 상태 동기화 지연 시 재시도하는 알려진 이슈 → Append 쿼리를 Merge로 전환해 멱등성 확보
- **Airflow 로그 미적재**: 서비스 계정 연동 설정 오류 → 연동 재설정
- **google-cloud-storage 3.0 TypeError**: 체크섬 기본값 변경으로 바이트 스트림 필수 → StringIO 업로드를 BytesIO로 수정
- **Airflow 센서 미감지**: 대상 DAG와 logical_date 불일치 → `execution_date_fn`으로 실행 시간 명시

### dbt 마이그레이션 (2026.11 – 진행 중)
- 보안 정책상 GitLab에서 SQL을 관리할 수 없게 되어, 대체 방안 검토 문서를 작성·공유하고 회의를 거쳐 dbt 이관으로 결정
- 로컬에서 dbt 설정·모델 생성·Airflow 연동 가능 여부 검증, game · marketing · probability 도메인별 프로젝트 분리 설계
- 게임 이벤트 로그 적재 쿼리 18개, 마케팅 쿼리 13개 모델 전환
- 모델별 테스트(컬럼 타입, 중복 방지, 필수 컬럼)로 데이터 품질 검증 자동화, NULL이 포함된 unique_key 비교용 BigQuery 커스텀 매크로 작성
