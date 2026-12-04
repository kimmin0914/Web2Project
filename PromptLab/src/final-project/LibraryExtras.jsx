import React, { useState } from 'react';
import { CopyPromptButton, DisclosureButton } from './shared';
import comparisonModels from './comparisonModels';
import neonCityDusk from './assets/image-prompts/neon-city-dusk.webp';
import aiGenesis from './assets/image-prompts/ai-genesis.webp';
import digitalHorizon from './assets/image-prompts/digital-horizon.webp';
import neuralDreams from './assets/image-prompts/neural-dreams.webp';
import quantumCore from './assets/image-prompts/quantum-core.webp';
import cloudObservatory from './assets/image-prompts/cloud-observatory.webp';

const applications = [
    ['코드 생성', '사용할 언어와 입력·출력 예시를 주고 필요한 함수를 요청합니다.'],
    ['창작 글쓰기', '독자, 분위기, 분량을 정해 글이나 대사의 초안을 요청합니다.'],
    ['데이터 분석', '비교할 변수와 보고 싶은 요약 통계를 지정합니다.'],
    ['번역', '독자와 상황에 맞는 어휘를 고르도록 맥락을 제공합니다.'],
    ['감정 분석', '분류할 범주와 애매한 경우의 기준을 함께 제시합니다.'],
    ['이미지 설명', '사진에서 묘사할 부분과 설명 길이를 정합니다.'],
    ['문서 요약', '중요한 항목과 결과에 남길 근거를 알려 줍니다.'],
    ['SQL 질의', '테이블 구조와 필요한 결과 열을 먼저 알려 줍니다.'],
];

const questions = [
    ['프롬프트 엔지니어링은 개발자만 배울 수 있나요?', '코딩 지식 없이도 요청의 목적, 대상, 형식을 정하는 연습부터 시작할 수 있습니다.'],
    ['모델마다 프롬프트가 달라야 하나요?', '구체적으로 요청하는 원칙은 같습니다. 실제 답변을 확인하며 예시나 형식을 조정할 수 있습니다.'],
    ['Few-Shot은 언제 사용하나요?', '분류 기준, 말투, 출력 구조처럼 텍스트 설명만으로 전달하기 어려운 패턴이 있을 때 예시를 붙입니다.'],
    ['복잡한 작업은 어떻게 나누나요?', '먼저 목차를 요청하고 결과를 확인한 다음, 확정한 목차를 넘겨 본문을 요청해 보세요. 간단한 작업은 한 번의 명확한 지시로 시작할 수 있습니다.'],
    ['프롬프트가 길수록 결과가 좋나요?', '독자와 목표, 결과물에 필요한 조건을 명확하게 적는 것이 중요합니다.'],
    ['시스템 프롬프트와 사용자 프롬프트는 어떻게 다른가요?', '시스템 프롬프트는 전체 역할과 지침을, 사용자 프롬프트는 지금 답할 작업을 담습니다.'],
];

const tips = [
    ['지시가 너무 모호해요', '목표, 대상, 형식을 함께 적어 보세요. 예를 들어 인스타그램용 캡션을 150자 이내로 세 개 요청할 수 있습니다.'],
    ['역할이 빠졌어요', '“당신은 UX 라이터입니다”처럼 답변에 필요한 관점을 지정해 보세요.'],
    ['출력 형식이 빠졌어요', '표, 목록, JSON 중 필요한 형식과 필드를 정하세요.'],
    ['여러 작업을 한꺼번에 요청했어요', '먼저 목차를 만든 뒤 절별로 본문을 요청하는 식으로 작업을 나누어 보세요.'],
];

const imagePrompts = [
    {
        title: 'Neon City Dusk',
        prompt: 'cinematic shot, neon-lit cyberpunk city at dusk, ultra-detailed',
        image: neonCityDusk,
        alt: '황혼 무렵 네온 간판이 켜진 미래 도시',
    },
    {
        title: 'AI Genesis',
        prompt: 'hyper-realistic portrait of an android, glowing circuit patterns',
        image: aiGenesis,
        alt: '얼굴에 빛나는 회로가 보이는 안드로이드',
    },
    {
        title: 'Digital Horizon',
        prompt: 'vast alien landscape, towering crystalline mountains, matte painting',
        image: digitalHorizon,
        alt: '거대한 수정 봉우리가 솟은 외계 풍경',
    },
    {
        title: 'Neural Dreams',
        prompt: 'abstract neural network visualization, flowing data streams',
        image: neuralDreams,
        alt: '빛나는 연결점과 데이터 흐름을 표현한 신경망',
    },
    {
        title: 'Quantum Core',
        prompt: 'quantum computing core, glowing energetic spheres, sci-fi concept art',
        image: quantumCore,
        alt: '빛나는 구체가 모여 있는 양자 컴퓨터 코어',
    },
    {
        title: 'Cloud Observatory',
        prompt: 'mountaintop observatory above a sea of clouds at sunrise, wide-angle composition, soft amber light',
        image: cloudObservatory,
        alt: '일출 무렵 구름 바다 위로 보이는 산 정상의 천문대',
    },
];

function ExplanationList({ entries }) {
    return (
        <div className="pl-explanations">
            {entries.map(([title, explanation]) => (
                <details key={title}>
                    <summary>{title}</summary>
                    <p>{explanation}</p>
                </details>
            ))}
        </div>
    );
}

function ExplanationGrid({ id, title, entries, hidden }) {
    const [expanded, setExpanded] = useState(true);
    const headingId = id + '-heading';
    const listId = id + '-entries';

    return (
        <section className="pl-home-section" id={id} aria-labelledby={headingId} hidden={hidden}>
            <div className="pl-explanation-heading">
                <h2 id={headingId}>{title}</h2>
                <DisclosureButton expanded={expanded} controls={listId} onToggle={() => setExpanded((open) => !open)} />
            </div>
            <div id={listId} className="pl-explanations pl-explanation-grid" hidden={!expanded}>
                {entries.map(([entryTitle, explanation]) => (
                    <article className="pl-explanation-card" key={entryTitle}>
                        <h3>{entryTitle}</h3>
                        <p>{explanation}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

const readingSections = [
    { id: 'applications', title: '활용 사례' },
    { id: 'faq', title: '자주 묻는 질문' },
    { id: 'tips', title: '자주 하는 실수' },
    { id: 'models', title: 'AI 모델 알아보기' },
    { id: 'gallery', title: '이미지 생성 예시' },
];

function LibraryExtras() {
    const [active, setActive] = useState('applications');

    return (
        <section className="pl-library pl-reading" aria-labelledby="reading-title">
            <h2 id="reading-title">더 알아보기</h2>
            <div className="pl-reading-nav" role="group" aria-label="참고 자료">
                {readingSections.map(({ id, title }) => (
                    <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
                        {title}
                    </button>
                ))}
            </div>

            <ExplanationGrid id="applications" title="활용 사례" entries={applications} hidden={active !== 'applications'} />

            <section className="pl-home-section" id="faq" hidden={active !== 'faq'}>
                <h2>자주 묻는 질문</h2>
                <ExplanationList entries={questions} />
            </section>

            <section className="pl-home-section" id="models" hidden={active !== 'models'}>
                <h2>AI 모델과 활용 방법</h2>
                <p className="pl-note"><time dateTime="2026-11-25">2026년 11월 25일</time> 기준 · 모델 이름에서 공식 문서를 열 수 있어요.</p>
                <div className="pl-model-table" tabIndex={0} aria-label="AI 모델 비교 표">
                    <table>
                        <thead>
                            <tr><th scope="col">모델</th><th scope="col">제공사</th><th scope="col">비교해 볼 작업</th></tr>
                        </thead>
                        <tbody>
                            {comparisonModels.map(({ name, provider, task, source }) => (
                                <tr key={name}>
                                    <th scope="row">
                                        <a href={source} target="_blank" rel="noreferrer">{name}</a>
                                    </th>
                                    <td>{provider}</td>
                                    <td>{task}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <ExplanationGrid id="tips" title="자주 하는 실수" entries={tips} hidden={active !== 'tips'} />

            <section className="pl-home-section" id="gallery" hidden={active !== 'gallery'}>
                <h2>이미지 생성 예시</h2>
                <p className="pl-note">카드의 문장을 바탕으로 만든 AI 생성 예시입니다. 같은 문장으로도 결과는 달라질 수 있어요.</p>
                <div className="pl-gallery">
                    {imagePrompts.map(({ title, prompt, image, alt }) => (
                        <article className="pl-gallery-item" key={title}>
                            <img className="pl-gallery-image" src={image} alt={alt} width="960" height="540" loading="lazy" decoding="async" />
                            <div className="pl-gallery-content">
                                <h3 lang="en">{title}</h3>
                                <p lang="en">{prompt}</p>
                                <div className="pl-card-actions"><CopyPromptButton text={prompt} /></div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </section>
    );
}

export default LibraryExtras;
