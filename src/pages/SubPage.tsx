import './SubPage.css';

export type SubPageKey = 'lodge' | 'shala' | 'cellar';

interface SubPageConfig {
  eyebrow: string;
  title: string;
  description: string;
}

export interface SubPageShellProps extends SubPageConfig {
  onBackHome: () => void;
}

export function SubPageShell({
  eyebrow,
  title,
  description,
  onBackHome,
}: SubPageShellProps) {
  return (
    <main>
      <section className="sub-page" aria-label={title}>
        <span className="sub-page__eyebrow">{eyebrow}</span>
        <h1 className="sub-page__title">{title}</h1>
        <p className="sub-page__desc">{description}</p>
        <button
          type="button"
          className="sub-page__back-btn"
          onClick={onBackHome}
        >
          메인으로 돌아가기
        </button>
      </section>
    </main>
  );
}

const SUB_PAGE_CONTENT: Record<SubPageKey, SubPageConfig> = {
  lodge: {
    eyebrow: 'TEMENOS · PRIVATE RESIDENCE',
    title: 'LODGE',
    description:
      '자연의 결을 따라 자리한 세 가지 프라이빗 독채 공간을 만나보세요. 상세 페이지 구성이 곧 이어집니다.',
  },
  shala: {
    eyebrow: 'TEMENOS · SENSORY WELLNESS',
    title: 'SHALA',
    description:
      '숲의 숨결과 고요한 정적이 깃든 요가와 명상의 공간입니다. 상세 페이지 구성이 곧 이어집니다.',
  },
  cellar: {
    eyebrow: 'TEMENOS · PRIVATE LOUNGE',
    title: 'CELLAR',
    description:
      '세월의 결이 깃든 아늑하고 프라이빗한 테이스팅 라운지입니다. 상세 페이지 구성이 곧 이어집니다.',
  },
};

interface SubPageProps {
  page: SubPageKey;
  onBackHome: () => void;
}

export function SubPage({ page, onBackHome }: SubPageProps) {
  const content = SUB_PAGE_CONTENT[page];

  return (
    <SubPageShell
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      onBackHome={onBackHome}
    />
  );
}
