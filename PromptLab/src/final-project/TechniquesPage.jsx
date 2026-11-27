import React, { useEffect, useState } from 'react';
import techniques from './techniques';
import { CopyPromptButton, DisclosureButton } from './shared';
import formatPrompt from './formatPrompt';
import LibraryExtras from './LibraryExtras';

function moveHeroLight(event) {
    const motionAllowed = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
    if (event.pointerType !== 'mouse' || !window.matchMedia(motionAllowed).matches) return;

    const hero = event.currentTarget;
    const { left, top, width, height } = hero.getBoundingClientRect();
    hero.style.setProperty('--pl-hero-x', ((event.clientX - left) / width) * 100 + '%');
    hero.style.setProperty('--pl-hero-y', ((event.clientY - top) / height) * 100 + '%');
}

function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        function updateProgress() {
            const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
            const fraction = scrollRange > 0 ? window.scrollY / scrollRange : 0;
            setProgress(Math.max(0, Math.min(fraction, 1)));
        }

        const observer = new ResizeObserver(updateProgress);
        observer.observe(document.body);
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        updateProgress();

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };
    }, []);

    return (
        <div className="pl-scroll-progress" aria-hidden="true">
            <span style={{ transform: 'scaleX(' + progress + ')' }} />
        </div>
    );
}

function techniqueExampleId(techniqueId) {
    return 'technique-example-' + techniqueId;
}

function TechniqueCard({ technique, examplesOpen, onOpenExample }) {
    const { role, task, format } = technique.example;

    return (
        <article className="pl-technique-card">
            <h3 lang="en">{technique.title}</h3>
            <p>{technique.description}</p>
            <div className="pl-technique-example" id={techniqueExampleId(technique.id)} hidden={!examplesOpen}>
                <h4>사용 예시</h4>
                <div className="pl-example">
                    <p>역할 · {role}</p>
                    <p>{task}</p>
                    <p>형식 · {format}</p>
                </div>
            </div>
            <div className="pl-card-actions">
                <button
                    type="button"
                    className="pl-button pl-secondary"
                    aria-label={`이 예시로 시작 · ${technique.title}`}
                    onClick={() => onOpenExample(technique.example)}
                >
                    이 예시로 시작 <span aria-hidden="true">→</span>
                </button>
                <CopyPromptButton text={formatPrompt(technique.example)} />
            </div>
        </article>
    );
}

function TechniquesPage({ onOpenExample, onOpenTerminal }) {
    const [search, setSearch] = useState('');
    const [examplesOpen, setExamplesOpen] = useState(true);
    const query = search.trim().toLowerCase();
    const matches = techniques.filter(({ title, description }) =>
        title.toLowerCase().includes(query) || description.toLowerCase().includes(query)
    );

    return (
        <>
            <ScrollProgress />
            <section className="pl-hero" onPointerMove={moveHeroLight}>
                <div className="pl-hero-content">
                    <h1>AI와 대화하는 과학적 기법들</h1>
                    <p>예시로 기법을 익히고, 원하는 답을 얻는 프롬프트를 직접 써보세요.</p>
                    <div className="pl-hero-actions">
                        <button type="button" className="pl-button pl-primary" onClick={onOpenTerminal}>
                            프롬프트 검토하기
                        </button>
                        <a className="pl-button pl-secondary" href="https://www.promptingguide.ai/kr" target="_blank" rel="noreferrer">
                            공식 문서 보기 <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>
            </section>

            <section className="pl-library" id="technique-library">
                <div className="pl-library-header">
                    <div>
                        <h2>기법 모아보기</h2>
                        <p className="pl-count" role="status">기법 {matches.length}개</p>
                    </div>
                    <div className="pl-library-controls">
                        <div className="pl-search">
                            <label htmlFor="technique-search">기법 검색</label>
                            <input
                                id="technique-search"
                                type="search"
                                placeholder="예시 · Few-Shot, 역할, JSON"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />
                        </div>
                        <DisclosureButton
                            expanded={examplesOpen}
                            controls={matches.length ? matches.map(({ id }) => techniqueExampleId(id)).join(' ') : undefined}
                            onToggle={() => setExamplesOpen((open) => !open)}
                            disabled={!matches.length}
                        >
                            {examplesOpen ? '예시 전체 접기' : '예시 전체 펼치기'}
                        </DisclosureButton>
                    </div>
                </div>
                {matches.length > 0 ? (
                    <div className="pl-technique-grid">
                        {matches.map((technique) => (
                            <TechniqueCard
                                key={technique.id}
                                technique={technique}
                                examplesOpen={examplesOpen}
                                onOpenExample={onOpenExample}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="pl-empty">
                        <h3>일치하는 기법이 없어요</h3>
                        <p>제목이나 설명에 들어가는 다른 단어로 검색해 보세요.</p>
                        <button type="button" className="pl-button pl-secondary" onClick={() => setSearch('')}>
                            검색 지우기
                        </button>
                    </div>
                )}
            </section>
            <LibraryExtras />
        </>
    );
}

export default TechniquesPage;
