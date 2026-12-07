import { useLayoutEffect, useRef, useState } from 'react';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About/BrandStoryPage';
import './NoticePage.css';

type NoticeCategoryId = 'operation' | 'maintenance' | 'dining';

interface NoticeCategoryTab {
  id: NoticeCategoryId;
  label: string;
}

const NOTICE_TABS: readonly NoticeCategoryTab[] = [
  { id: 'operation', label: '운영 안내' },
  { id: 'maintenance', label: '시설 점검' },
  { id: 'dining', label: '다이닝 · 바' },
];

interface NoticePostItem {
  number: number;
  category: NoticeCategoryId;
  title: string;
  date: string;
  bodyParagraphs?: readonly (readonly string[])[];
}

const NOTICE_POSTS: readonly NoticePostItem[] = [
  {
    number: 5,
    category: 'operation',
    title: '[안내] 동계 시즌 부대시설 운영 시간 변경 안내',
    date: '2026.12.01',
    bodyParagraphs: [
      [
        '12월 1일부터 동계 시즌을 맞아 인피니티 풀, 루프탑 라운지 등 일부 야외 부대시설의 운영 시간이 단축 조정됩니다.',
        '이용 전 세부 운영 시간을 확인해 주시기 바랍니다.',
      ],
      ['2026년 12월 1일(화) ~ 2027년 2월 28일(일)'],
      [
        '온수풀 & 사우나: 07:00 ~ 21:00 (기존 대비 1시간 단축 운영, 19:00 이후 노키즈존 운영)',
        'Shala: 06:30 ~ 20:30 (정규 세션 외 자유 명상 이용 가능)',
        'Forest Trail: 일몰 안전을 위해 17:30 이후 출입 제한',
      ],
      [
        '안내 사항: 기상 악화 및 폭설 시 안전을 위해 야외 부대시설 운영이 조기 종료될 수 있습니다.',
      ],
    ],
  },
  {
    number: 4,
    category: 'operation',
    title: '[공지] 연말연시 투숙객 체크인·체크아웃 시간 및 셔틀버스 증편 안내',
    date: '2026.11.28',
    bodyParagraphs: [
      ['대상 기간: 2026년 12월 24일(목) ~ 2027년 1월 3일(일)'],
      [
        '체크인·체크아웃 안내:',
        '- 원활한 객실 정비와 프라이빗 라운지 대기를 위해 체크인은 15:00, 체크아웃은 11:00 정시 운영됩니다. (해당 기간 내 레이트 체크아웃 신청 제한)',
      ],
      [
        '프라이빗 셔틀버스 증편:',
        '- 인근 KTX 역 ↔ 테메노스 메인 로비 구간 하루 4회 → 하루 6회 증편 운영',
        '- 사전 예약제(투숙 1일 전 18:00까지 컨시어지 접수 필수)',
      ],
    ],
  },
  {
    number: 3,
    category: 'operation',
    title: '[안내] 친환경 캠페인 동참을 위한 일회용 어메니티 제공 기준 변경',
    date: '2026.11.20',
    bodyParagraphs: [
      ['시행 일자: 2026년 11월 15일(일)부터'],
      [
        '변경 내용:',
        '- 자원순환법에 따라 객실 내 일회용 칫솔, 치약, 면도기 무상 비치가 중단됩니다.',
        '- 바스 어메니티(샴푸, 컨디셔너, 바디워시, 핸드워시)는 테메노스 시그니처 아로마가 담긴 대용량 리필 디스펜서로 제공됩니다.',
      ],
      [
        "구매 안내: 대나무 칫솔 및 고체 치약 등으로 구성된 '테메노스 에코 키트'는 웰컴 라운지 및 인룸 미니바에서 유상 구매하실 수 있습니다.",
      ],
    ],
  },
  {
    number: 2,
    category: 'operation',
    title: '[공지] 멤버십 리워즈 포인트 유효기간 및 연말 소멸 예정 포인트 안내',
    date: '2026.11.15',
    bodyParagraphs: [
      ['소멸 기준일: 2026년 12월 31일(목) 23:59'],
      ['소멸 대상: 2024년 1월 1일 ~ 12월 31일 적립된 미사용 리워즈 포인트'],
      [
        '사용처 안내:',
        '- 소멸 예정 포인트는 테메노스 공식 홈페이지 객실 예약, 다이닝, 셀러(Cellar) 와인 구매 및 스파 트리트먼트 결제 시 현금처럼 사용 가능합니다.',
        '- 잔여 포인트는 전화문의 후 확인하실 수 있습니다.',
      ],
    ],
  },
  {
    number: 1,
    category: 'operation',
    title: '[안내] 반려동물 동반 투숙(Pet-Friendly) 객실 이용 수칙 개정 안내',
    date: '2026.11.05',
    bodyParagraphs: [
      ['대상 객실: 포레스트 빌라(Forest Villa)'],
      [
        '개정 수칙:',
        '- 객실당 최대 10kg 미만 반려견 2마리까지 동반 가능합니다. (입실 시 1년 이내 광견병 및 종합백신 접종 증명서 지참 필수)',
        '- 메인 다이닝, 샬라, 인피니티 풀 등 공용 실내 공간은 반려동물 출입이 제한되며, 이동 시 전용 케이지 또는 리드줄(1.5m 이내)을 반드시 착용해 주시기 바랍니다.',
        '- 객실 내 전용 히노끼 욕조 및 유기농 펫 어메니티가 기본 세팅됩니다.',
        '- 반려동물 동반은 사전 문의 후 입실 가능합니다.',
      ],
    ],
  },
  {
    number: 5,
    category: 'maintenance',
    title: '[점검] 동절기 대비 전 객실 난방 및 온수 설비 정기 안전 점검 안내',
    date: '2026.12.01',
    bodyParagraphs: [
      ['점검 일시: 2026년 12월 10일(목) 11:00 ~ 15:00'],
      ['점검 구역: 전 객실 및 중앙 기계실'],
      [
        '안내 사항: 점검 시간 중 일부 객실에서 약 10~15분간 온수 공급이 일시 중단될 수 있습니다. 투숙객의 휴식을 방해하지 않도록 최소 인원으로 신속히 진행하겠습니다.',
      ],
    ],
  },
  {
    number: 4,
    category: 'maintenance',
    title: '[안내] 인피니티 온수풀 수질 정화 및 타일 보수 작업 안내',
    date: '2026.11.28',
    bodyParagraphs: [
      ['작업 일시: 2026년 12월 14일(월) 21:00 ~ 12월 15일(화) 09:00'],
      [
        '내용: 최상의 수질 유지를 위한 야간 전면 배수 및 천연 미네랄 필터 교체 작업이 진행됩니다.',
      ],
      ['이용 제한: 12월 15일(화) 오전 수영장 오픈은 09:00로 2시간 지연 운영됩니다.'],
    ],
  },
  {
    number: 3,
    category: 'maintenance',
    title: '[점검] 소방 설비 종합 정밀 점검 및 비상벨 테스트 안내',
    date: '2026.11.20',
    bodyParagraphs: [
      ['점검 일시: 2026년 12월 17일(목) 13:30 ~ 15:30'],
      ['내용: 관련 법령에 따른 연말 소방 시설 정밀 작동 점검이 실시됩니다.'],
      [
        '안내 사항: 점검 시간 동안 로비 및 복도 구역에서 경보음 및 안내 방송 테스트가 약 3분간 송출될 수 있사오니 양해 부탁드립니다.',
      ],
    ],
  },
  {
    number: 2,
    category: 'maintenance',
    title: '[안내] 전기차 충전소 시스템 업그레이드 및 일시 이용 중단 안내',
    date: '2026.11.15',
    bodyParagraphs: [
      ['중단 일시: 2026년 12월 21일(월) 10:00 ~ 16:00'],
      ['대상 위치: 1층 발렛 파킹 구역 내 급속·완속 충전기 전체(6기)'],
      [
        '대체 안내: 작업 시간 동안 충전이 필요하신 투숙객께서는 컨시어지로 문의하시면 인근 제휴 충전소 안내 및 발렛 이동 서비스를 지원해 드립니다.',
      ],
    ],
  },
  {
    number: 1,
    category: 'maintenance',
    title: '[점검] Wi-Fi 7 네트워크 고도화 작업에 따른 일시 통신 순단 안내',
    date: '2026.11.05',
    bodyParagraphs: [
      ['작업 일시: 2026년 12월 23일(수) 02:00 ~ 04:00 (심야 시간대)'],
      ['내용: 전 구역 초고속 무선 인터넷 환경 개선을 위한 백본 장비 교체 작업'],
      [
        '안내 사항: 작업 시간 중 약 5분 내외의 인터넷 연결 순단이 1~2회 발생할 수 있습니다.',
      ],
    ],
  },
  {
    number: 5,
    category: 'dining',
    title:
      "[신메뉴] 겨울 제철 식재료로 선보이는 '윈터 포레스트 테이스팅 코스' 출시",
    date: '2026.12.01',
    bodyParagraphs: [
      [
        '운영 기간: 2026년 12월 1일(화) ~ 2027년 2월 28일(일)',
        '장소: 메인 셀러',
      ],
      [
        '코스 구성:',
        '- 동해안 대게와 유자 폼을 곁들인 애피타이저, 지리산 흑돼지 숯불 구이, 한우 1++ 안심 스테이크 등 7코스로 구성됩니다.',
        '- 소믈리에가 엄선한 내추럴 & 올드 빈티지 와인 페어링(4잔) 옵션을 추가하실 수 있습니다.',
      ],
      ['예약 안내: 원활한 식재료 준비를 위해 이용 1일 전 사전 예약을 권장합니다.'],
    ],
  },
  {
    number: 4,
    category: 'dining',
    title:
      '[안내] 연말 페스티브 시즌(12/24~12/31) 디너 2부제 운영 및 예약 안내',
    date: '2026.11.28',
    bodyParagraphs: [
      ['적용 기간: 2026년 12월 24일(목) ~ 12월 31일(목)'],
      [
        '디너 운영 시간:',
        '- 1부: 17:30 ~ 19:30 / 2부: 20:00 ~ 22:00',
      ],
      [
        '예약 및 취소 규정: 해당 기간에는 시즌 스페셜 갈라 디너 단일 코스로 운영되며, 노쇼 방지를 위해 예약 시 1인당 5만 원의 예약금이 발생합니다. (이용 3일 전까지 100% 환불 가능)',
      ],
    ],
  },
  {
    number: 3,
    category: 'dining',
    title:
      "[이벤트] 셀러(Cellar) 프라이빗 시음회 'Winter Night & Vintage' 개최",
    date: '2026.11.20',
    bodyParagraphs: [
      [
        '일시: 매주 금·토요일 21:00 ~ 22:30',
        '장소: 셀러(Cellar) · Botanica',
      ],
      [
        '내용: 테메노스 헤드 소믈리에의 해설과 함께 5종의 프리미엄 레드 와인 및 아티잔 치즈 플래터를 테이스팅하는 소규모 프라이빗 세션입니다.',
      ],
      [
        '참가 인원: 회당 선착순 8명 한정 (투숙객 전용 유료 프로그램, 체크인 시 컨시어지 예약)',
      ],
    ],
  },
  {
    number: 2,
    category: 'dining',
    title: '[안내] 인룸 다이닝(In-Room Dining) 심야 운영 메뉴 개편 안내',
    date: '2026.11.15',
    bodyParagraphs: [
      [
        '시행 일자: 2026년 12월 5일(토)부터',
        '운영 시간: 22:00 ~ 익일 06:00 (심야 타임)',
      ],
      [
        '개편 내용:',
        '- 늦은 밤 속을 편안하게 달래주는 전복 내장 리조또, 트러플 버섯 수프, 무알코올 허브 칵테일 3종이 신규 추가되었습니다.',
        '- 객실 내 태블릿 또는 내선 번호(0번)를 통해 간편하게 주문하실 수 있습니다.',
      ],
    ],
  },
  {
    number: 1,
    category: 'dining',
    title: '[공지] 식이 알레르기 및 비건·글루텐프리 맞춤 메뉴 사전 요청 안내',
    date: '2026.11.05',
    bodyParagraphs: [
      ['대상: 메인 셀러 및 조식 뷔페 이용 고객 전체'],
      [
        '안내 사항:',
        '- 견과류, 갑각류, 유제품 등 특정 식재료 알레르기가 있거나 비건·글루텐프리 식단을 원하시는 경우 투숙 2일 전까지 유선 또는 컨시어지로 알려주시기 바랍니다.',
        '- 셰프 팀이 고객님의 컨디션에 맞춘 대체 메뉴를 별도로 준비해 드립니다.',
      ],
    ],
  },
];

export function NoticePage(_props: SubMenuPageProps) {
  const [activeTab, setActiveTab] = useState<NoticeCategoryId>('operation');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPostKey, setSelectedPostKey] = useState<{
    category: NoticeCategoryId;
    number: number;
  } | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const pendingScrollToListRef = useRef(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visiblePosts = NOTICE_POSTS.filter((post) => {
    if (post.category !== activeTab) return false;
    if (!normalizedQuery) return true;
    return post.title.toLowerCase().includes(normalizedQuery);
  });

  const selectedPost = selectedPostKey
    ? (NOTICE_POSTS.find(
        (post) =>
          post.category === selectedPostKey.category &&
          post.number === selectedPostKey.number,
      ) ?? null)
    : null;

  const categoryPosts = selectedPost
    ? NOTICE_POSTS.filter((post) => post.category === selectedPost.category)
    : [];
  const selectedIndex = selectedPost
    ? categoryPosts.findIndex((post) => post.number === selectedPost.number)
    : -1;
  const previousPost =
    selectedIndex > 0 ? categoryPosts[selectedIndex - 1] : null;
  const nextPost =
    selectedIndex >= 0 && selectedIndex < categoryPosts.length - 1
      ? categoryPosts[selectedIndex + 1]
      : null;

  const openPost = (post: NoticePostItem) => {
    setSelectedPostKey({ category: post.category, number: post.number });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closePost = () => {
    pendingScrollToListRef.current = true;
    setSelectedPostKey(null);
  };

  useLayoutEffect(() => {
    if (selectedPostKey || !pendingScrollToListRef.current) return;
    pendingScrollToListRef.current = false;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const headerHeight =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          '--header-height',
        ),
      ) || 80;
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const targetTop = Math.max(0, sectionTop - headerHeight - 40);

    window.scrollTo({ top: targetTop, behavior: 'auto' });
  }, [selectedPostKey]);

  if (selectedPost) {
    return (
      <main className="notice-page">
        <article className="notice-detail" aria-label="공지사항 상세">
          <header className="notice-detail__header">
            <h1 className="notice-detail__title">{selectedPost.title}</h1>
            <p className="notice-detail__date">{selectedPost.date}</p>
          </header>

          <div className="notice-detail__body">
            {selectedPost.bodyParagraphs ? (
              selectedPost.bodyParagraphs.map((lines, pIdx) => (
                <p key={`${selectedPost.category}-${selectedPost.number}-p-${pIdx}`}>
                  {lines.map((line, lIdx) => (
                    <span key={`${line}-${lIdx}`}>
                      {line}
                      {lIdx < lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              ))
            ) : (
              <p className="notice-detail__placeholder">
                상세 공지 내용이 준비 중입니다.
              </p>
            )}
          </div>

          <nav className="notice-detail__nav" aria-label="이전/다음 공지사항">
            {(
              [
                {
                  key: 'previous',
                  label: 'Previous',
                  post: previousPost,
                  emptyText: '이전 글이 없습니다.',
                  up: true,
                },
                {
                  key: 'next',
                  label: 'Next',
                  post: nextPost,
                  emptyText: '다음 글이 없습니다.',
                  up: false,
                },
              ] as const
            ).map(({ key, label, post, emptyText, up }) => {
              const content = (
                <>
                  <span className="notice-detail__nav-left">
                    <span className="notice-detail__nav-label">{label}</span>
                    <span
                      className={`notice-detail__nav-title ${
                        post ? '' : 'notice-detail__nav-title--empty'
                      }`}
                    >
                      {post ? post.title : emptyText}
                    </span>
                  </span>
                  <svg
                    width="12"
                    height="6"
                    viewBox="0 0 11 5"
                    fill="none"
                    aria-hidden="true"
                    className={`notice-detail__nav-icon ${
                      up ? 'notice-detail__nav-icon--up' : ''
                    }`}
                  >
                    <path
                      d="M10.5 0.5L5.5 3.5L0.5 0.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                    />
                  </svg>
                </>
              );

              return (
                <div key={key} className="notice-detail__nav-row">
                  {post ? (
                    <button
                      type="button"
                      className="notice-detail__nav-btn"
                      onClick={() => openPost(post)}
                    >
                      {content}
                    </button>
                  ) : (
                    <div className="notice-detail__nav-btn notice-detail__nav-btn--disabled">
                      {content}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="notice-detail__actions">
            <button
              type="button"
              className="notice-detail__list-btn"
              onClick={closePost}
            >
              목록
            </button>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="notice-page">
      <AboutKvSection
        title="NOTICE"
        imageSrc="/images/info-kv.jpg"
        imageAlt="TEMENOS Notice 키비주얼"
        scrollShrink={false}
      />

      <section
        className="notice-section"
        ref={sectionRef}
        aria-label="공지사항"
      >
        <p className="notice-section__heading">
          테메노스의 새로운 소식 및 공지 사항을 알려드립니다.
        </p>

        <div className="notice-toolbar">
          <div
            className="notice-tabs"
            role="tablist"
            aria-label="공지사항 카테고리"
          >
            {NOTICE_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`notice-tabs__btn ${
                    isSelected ? 'notice-tabs__btn--active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form
            className="notice-search"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="search"
              className="notice-search__input"
              placeholder="검색어를 입력해주세요."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="공지사항 검색"
            />
            <button
              type="submit"
              className="notice-search__submit"
              aria-label="검색"
            >
              <img
                src="/icons/search-icon.svg"
                alt=""
                aria-hidden="true"
                className="notice-search__icon"
              />
            </button>
          </form>
        </div>

        <ul className="notice-list">
          {visiblePosts.length > 0 ? (
            visiblePosts.map((post) => (
              <li
                key={`${post.category}-${post.number}`}
                className="notice-list__item"
              >
                <button
                  type="button"
                  className="notice-list__trigger"
                  onClick={() => openPost(post)}
                >
                  <span className="notice-list__num">{post.number}</span>
                  <span className="notice-list__title">{post.title}</span>
                  <span className="notice-list__date">{post.date}</span>
                </button>
              </li>
            ))
          ) : (
            <li className="notice-list__empty">
              {normalizedQuery
                ? '검색 결과가 없습니다.'
                : '등록된 공지사항이 없습니다.'}
            </li>
          )}
        </ul>
      </section>
    </main>
  );
}
