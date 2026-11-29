---
year: 2026
month: 1
period: 2026.01 – 현재
org: 111퍼센트 · 데이터 엔지니어
company: 111퍼센트
title: 마케팅 데이터 파이프라인 구축·운영
current: true
---

마케팅팀이 사용하는 광고 네트워크·퍼블리셔·MMP(AppsFlyer) 데이터 수집 파이프라인을 운영하고, 수작업 집계를 자동 수집 파이프라인으로 전환했습니다.

### 수집 파이프라인 운영 (상시)
- Moloco, AppLovin, Unity Ads, Google Ads 등 광고 네트워크 API 수집, Airflow 작업을 Cloud Run에서 게임(Bundle ID)별 병렬 처리
- 네트워크별 API 토큰 갱신, 신규 게임 소프트 런칭 시 수집 파이프라인 적용
- 단일 DAG를 KPI·소재·리텐션 등 목적별 DAG로 분리 리팩토링, AppsFlyer SSoT 체계로 전환하며 SKAN API 파이프라인 제거
- AppsFlyer 코호트 수집 기간을 30일에서 90일로 확장하고 과거 데이터 백필 (D60 이상 지표 요청 대응)

### 광고 소재 데이터 수집 (2026.03 – 2026.04)
- 마케터 요구사항 정리, 마케터가 개별 관리하던 광고 소재 정보 수집
- AppsFlyer API(소재 KPI)와 Data Locker(매출 코호트)로 소재별 KPI·설치·구매·매출 코호트 집계, 데이터 마트 및 Looker Studio 연동
- 광고 소재 정보 100% 통합 관리, AppsFlyer 대시보드 대비 정합성 98% 검증

### 캠페인 구매 데이터 수집 (2026.05 – 2026.07)
- 엑셀 수작업 집계를 Data Locker·AppsFlyer API 기반 자동 수집으로 전환 (일별 파트너 집계, af_purchase 코호트)
- 매번 재집계되는 코호트 데이터 특성을 고려해 파티션 교체(Partition-Replacement) 방식 적재 구조 설계
- 게임별 4회 반복하던 수작업 제거, 데이터 반영 주기 1~2일 → 당일, 마케팅팀 Self-Service 조회 체계로 전환
- Data Locker Actual Revenue 불일치를 AppsFlyer 티켓으로 확인(AMM 약관 미동의 네트워크가 restricted 소스로 분류)하고, 관리 포인트를 고려해 대시보드 기준 확인으로 결정

### API 제한 대응
- 코호트 API의 쿼리당 30,000행 반환 제한과 호출 제한(429)에 대응해 직전 수집 건수 기반으로 청크 크기를 동적으로 분할, 소요 시간 약 19분 → 12분 (약 37% 단축)
- Cloud Run Job API의 간헐적 503 에러에 대응해 Job 조회·생성·실행 호출에 재시도 로직 추가
