export interface ArchitectureNode {
  title: string
  detail: string
}

export interface ProjectBlueprint {
  diagramTitle: string
  nodes: ArchitectureNode[]
  orchestration?: string
  outcome: string
  outcomeLabel: string
  outcomeHeading?: string
  parallel?: boolean
  returnPath?: string
}

// 경력 항목(src/content/career)의 title과 같은 키로 구성도를 연결합니다.
// 원티드 이력서와 111퍼센트 업무 정리에 적힌 내용만 사용합니다.
export const projectBlueprints: Record<string, ProjectBlueprint> = {
  // 111퍼센트
  '데이터 플랫폼 · BI 대시보드 운영': {
    diagramTitle: '데이터 플랫폼 수집·적재 구성',
    nodes: [
      { title: '게임 이벤트 로그', detail: '이벤트 로그 설계·수집 파이프라인' },
      { title: '메타데이터 · Firestore', detail: '게임 배포 시 동기화 · 백업 → GCS 업로드' },
      { title: 'BigQuery', detail: '데이터 웨어하우스 적재' },
      { title: 'Redash', detail: '게임별 지표 대시보드' },
    ],
    orchestration: 'Airflow 배치 스케줄링 / Pub/Sub 데드레터 구독 / 예약 쿼리 Append → Merge',
    outcome: '일간 약 1억 건 · 월간 약 2TB',
    outcomeLabel: 'BigQuery 기반 데이터 웨어하우스 수집 규모',
  },
  '마케팅 데이터 파이프라인 구축·운영': {
    diagramTitle: '마케팅 데이터 수집·집계 흐름',
    nodes: [
      { title: '광고 네트워크 · MMP', detail: 'Moloco·AppLovin·Unity Ads·Google Ads · AppsFlyer' },
      { title: 'Airflow', detail: 'KPI·소재·리텐션 목적별 DAG' },
      { title: 'Cloud Run', detail: '게임별(Bundle ID) 병렬 처리' },
      { title: 'Data Mart', detail: '코호트 파티션 교체 적재' },
      { title: 'Looker Studio', detail: '마케팅팀 Self-Service 조회' },
    ],
    orchestration: '직전 수집 건수 기반 동적 청크 분할 / Cloud Run Job API 재시도 로직',
    outcome: '약 19분 → 12분',
    outcomeLabel: 'AppsFlyer 코호트 데이터 수집 소요 시간 약 37% 단축',
  },
  'Text2SQL 서비스 운영 및 RAG 지식 베이스 구축': {
    diagramTitle: '여러 에이전트가 공유하는 컨텍스트 검색 구조',
    nodes: [
      { title: '컨텍스트 수집', detail: '비즈니스 로직·Few-shot 예제·이벤트 로그·BigQuery 스키마' },
      { title: '변경 감지 · 설명 보강', detail: '해시값 기반 업데이트 · LLM 설명 자동 추가' },
      { title: 'BigQuery 임베딩', detail: 'Pgvector 저장소 통합 이전' },
      { title: 'Vector Search', detail: '질문 임베딩과 비교·검색' },
      { title: 'Text2SQL 에이전트', detail: '생성 쿼리를 Redash 대시보드에 반영' },
    ],
    orchestration: '사내 LLM Gateway / 카카오 클라우드 Docker 기반 Airflow·MLflow·Langfuse',
    outcome: '응답 정확도 70% → 90%',
    outcomeLabel: 'Few-shot 예제 확대(19개 → 49개)와 컨텍스트 설명 보강',
    returnPath: '분석에 사용한 쿼리 → 예제 쿼리 컨텍스트에 반영',
  },
  '데이터 분석을 위한 RAG 보강 및 자동화 파이프라인 구축': {
    diagramTitle: 'RAG 보강과 회귀 평가 흐름',
    nodes: [
      { title: 'RAG 데이터 수집', detail: '비즈니스 로직·예제 쿼리·게임 공지사항' },
      { title: '검증 · 보완', detail: '생성 쿼리 정합성 검증 · 베타 피드백 반영' },
      { title: '벡터 스토어', detail: '업데이트 자동화 (수동 → 일 배치)' },
      { title: 'Langfuse 평가', detail: '주력 게임 4종 질문·정답 쿼리 데이터셋' },
    ],
    orchestration: 'DEV/PROD 테이블·스토리지 분리 / 메타데이터 테이블·컬럼 명세 반영',
    outcome: '정답률 약 60% → 약 90%',
    outcomeLabel: 'Text2SQL 생성 쿼리 정답률 (주력 게임 4종 평가 데이터셋 기준)',
    returnPath: 'RAG 변경 → 평가 데이터셋으로 정답률 정량 비교',
  },
  '데이터 파이프라인 dbt 마이그레이션': {
    diagramTitle: '적재 쿼리의 dbt 모델 전환',
    nodes: [
      { title: '대체 방안 검토', detail: 'Gitlab SQL 관리 중단 → 검토 문서·회의로 dbt 결정' },
      { title: '로컬 검증', detail: 'profiles·project 설정 · Airflow 연동 확인' },
      { title: '도메인별 프로젝트', detail: 'game · marketing · probability' },
      { title: '모델 · 테스트', detail: '모델별 테스트 · BigQuery 커스텀 매크로' },
    ],
    outcome: '게임 18개 · 마케팅 13개 모델 전환',
    outcomeLabel: '모델별 테스트 코드로 데이터 품질 검증 자동화 (진행 중)',
  },
  '어뷰징 탐지 배치 파이프라인 구축': {
    diagramTitle: '탐지 이후 알림·제재 확인 처리 흐름',
    nodes: [
      { title: '이벤트 로그 테이블', detail: '탐지 대상 데이터' },
      { title: '탐지 쿼리', detail: '쿼리 비용 사전 산정·문서화' },
      { title: 'Slack', detail: '탐지 결과 알림' },
      { title: 'Google Drive', detail: '탐지 데이터 업로드 · 제재 여부 필터링' },
    ],
    orchestration: 'Airflow DAG 기반 주기 실행',
    outcome: '탐지·알림·후속 처리 자동화',
    outcomeLabel: '수작업 탐지·확인 프로세스를 자동 알림 체계로 전환',
  },
  '확률 데이터 분석 및 파이프라인 구축': {
    diagramTitle: '대외 공개 확률 정보의 집계 구조',
    nodes: [
      { title: '게임 이벤트 로그', detail: '집계 불가 케이스 로그 설계·제안' },
      { title: '일 배치', detail: '확률 데이터 가공·적재' },
      { title: '디멘전 · 팩트 마트', detail: '11종을 단일 스키마로 수용' },
      { title: '유저 노출 페이지', detail: '실측 확률 검증 결과 연동' },
    ],
    outcome: '확률 컨텐츠 11종 전체',
    outcomeLabel: '집계 커버리지 확보 · 컨텐츠 추가 시 마트 변경 없이 확장',
  },

  // 두핸즈
  '데이터 웨어하우스 · BI 환경 구축 및 운영': {
    diagramTitle: '운영과 분석을 분리한 데이터 흐름',
    nodes: [
      { title: '운영 DB', detail: '서비스 데이터' },
      { title: 'Delta Lake · S3', detail: '일자별 파티션 증분 적재' },
      { title: 'PostgreSQL', detail: '온프레미스 · Docker 데이터 웨어하우스' },
      { title: 'Data Mart', detail: '2025.09 – 11 AWS RDS 이관' },
      { title: 'Redash · Grafana', detail: '사내 대시보드 · 물류센터 실시간 현황' },
    ],
    orchestration: '온프레미스 Docker 기반 Airflow로 적재·가공 자동화',
    outcome: '운영 서비스 부하 100% 감소',
    outcomeLabel: 'Redash 대시보드 구축으로 데이터 문의 약 90% 감소',
  },
  '고객사 리포트': {
    diagramTitle: '고객사 리포트 제공 흐름',
    nodes: [
      { title: '사내 데이터', detail: '추출·가공' },
      { title: '데이터 추출 자동화', detail: '리포트용 데이터' },
      { title: '고객사 리포트', detail: '일반 고객사 5곳에 제공' },
    ],
    outcome: '5개 고객사 제공',
    outcomeLabel: '리포트를 제공한 5개 고객사로부터 긍정적인 피드백',
  },
  '통계 서비스 API 서버 이관': {
    diagramTitle: '통계 서비스 데이터 제공 구조',
    nodes: [
      { title: '통계 Data Mart', detail: '통계 서비스 데이터 마트 구축' },
      { title: 'FastAPI', detail: 'Node.js에서 이관 · 인증·Health Check 구현' },
      { title: 'AWS EKS', detail: '통계 서비스 API 서버 배포' },
    ],
    orchestration: '모놀리식 → MSA 전환 / 서브 쿼리 제거 등 쿼리 최적화',
    outcome: '쿼리 실행 속도 약 2배',
    outcomeLabel: '쿼리 최적화와 데이터 마트 구축',
  },
  'AI Agent 개발': {
    diagramTitle: '슬랙에서 사내 데이터를 조회하는 AI Agent',
    nodes: [
      { title: 'Slack', detail: '멘션으로 질문' },
      { title: 'FastAPI', detail: '슬랙 소켓 서버 연동' },
      { title: 'LangGraph', detail: 'LangChain Tool Calling · Text-to-SQL' },
      { title: 'BigQuery', detail: '데이터 마트' },
    ],
    orchestration: 'Gemini 2.5 Flash · few-shot 프롬프팅',
    outcome: '답변 정확도 50% → 80% 이상',
    outcomeLabel: '슬랙 멘션으로 사내 데이터를 조회해 답변',
    returnPath: '쿼리 결과를 통해 답변 생성 → Slack 응답',
  },

  // (주)이젤
  '옥션 데이터 파이프라인 구축·운영': {
    diagramTitle: '옥션 데이터 수집부터 웨어하우스 적재까지',
    nodes: [
      { title: '옥션 사이트', detail: 'BeautifulSoup4·Selenium 스크래퍼' },
      { title: 'LangChain · OpenAI', detail: '데이터 추출·카테고리화' },
      { title: 'AWS S3', detail: '데이터 레이크' },
      { title: 'EMR · PySpark', detail: '정규화·통합·분산 처리' },
      { title: 'AWS RDS', detail: '데이터 웨어하우스' },
    ],
    orchestration: 'AWS EC2 · Docker 기반 Airflow / EMR Operator로 클러스터 생성·종료 / 테스트 전용 Airflow 분리',
    outcome: '필요한 시점에만 EMR 실행',
    outcomeLabel: '작업 실행 시점에만 클러스터를 생성·종료해 비용 절감',
  },
  '사내 데이터 분석 · 메타데이터 플랫폼 구축': {
    diagramTitle: '분석·메타데이터 플랫폼 구성',
    nodes: [
      { title: 'Streamlit', detail: '데이터 분석 플랫폼 개발·배포' },
      { title: 'Datahub', detail: 'Docker Compose 서버 · 스케줄러로 메타데이터 수집' },
      { title: 'GitHub Actions', detail: 'Datahub 배포 CD 스크립트' },
    ],
    parallel: true,
    outcome: '분석·메타데이터 플랫폼 구축',
    outcomeLabel: '테이블·그래프 시각화 제공과 테이블 메타데이터 수집',
  },
  '데이터 API 서버 고도화': {
    diagramTitle: 'API 서버를 구성하는 주요 요소',
    nodes: [
      { title: 'EC2 · Auto Scaling', detail: '다중 서버 · 사용량 기반 스케일 아웃' },
      { title: 'Polars', detail: '병렬 처리가 가능한 데이터 계산' },
      { title: 'PostgreSQL', detail: 'Connection pool 적용' },
    ],
    parallel: true,
    orchestration: 'CloudWatch 경보 · EC2 자동 재시작 · Docker 컨테이너 재시작',
    outcome: '작업 속도 4~5배',
    outcomeLabel: 'Pandas에서 Polars로 마이그레이션',
  },

  // (주)키다리스튜디오
  '하둡 데이터 웨어하우스 운영 및 배치 스케줄러 운영': {
    diagramTitle: 'Hadoop 데이터 처리 및 작업 배포 구성',
    nodes: [
      { title: 'GitLab', detail: 'Spark Application 빌드·배포' },
      { title: 'Scala · SparkSQL', detail: 'ETL 작업' },
      { title: 'HDFS · S3', detail: '데이터 웨어하우스 저장' },
      { title: 'Hive · Presto', detail: '메타데이터 관리·ad-hoc 분석' },
    ],
    orchestration: 'Oozie workflow·coordinator · Hue / Rundeck · App Engine Cron Job · MySQL 이벤트·프로시저 배치',
    outcome: '7시간 → 3분 이내',
    outcomeLabel: '약 7만 개 파티션 동적 검색을 정적 파티셔닝으로 변경',
  },
  'GCP to AWS 서비스 데이터 마이그레이션': {
    diagramTitle: '서비스 데이터 이전 흐름',
    nodes: [
      { title: 'GCP', detail: 'Datastore · CloudSQL' },
      { title: '스키마 재설계', detail: 'NoSQL → RDBMS 구조 설계·검증' },
      { title: 'AWS RDS', detail: 'MySQL' },
    ],
    orchestration: 'Oozie 데이터 웨어하우스 파이프라인 및 App Engine 배치의 엔드포인트·쿼리 변경',
    outcome: '데이터베이스 이관 100% 완료',
    outcomeLabel: '2개 플랫폼에 나뉘어 있던 리소스를 하나로 통합',
  },
}
