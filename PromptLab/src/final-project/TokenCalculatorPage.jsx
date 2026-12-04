import React, { useState } from 'react';
import { Panel } from './shared';
import comparisonModels from './comparisonModels';

const dollars = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 8,
});

function displayCost(cost) {
    if (!Number.isFinite(cost)) {
        return '입력 범위를 확인해 주세요';
    }

    return cost > 0 && cost < 0.00000001 ? '$0.00000001 미만' : dollars.format(cost);
}

function TokenCalculatorPage({ text, onTextChange }) {
    const [rateText, setRateText] = useState('');

    const characters = Array.from(text).length;
    const trimmedText = text.trim();
    const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
    const tokens = Math.ceil((characters * 7 + words * 3) / 10);
    const millionTokens = tokens / 1_000_000;
    const rate = Number(rateText);
    const validRate = Number.isFinite(rate) && rate >= 0;
    const now = Date.now();

    return (
        <>
            <div className="pl-page-heading">
                <h1>토큰 계산기</h1>
                <p>토큰은 AI가 글을 나누어 읽는 단위예요. 문장을 넣어 예상 토큰 수와 입력 비용을 살펴보세요.</p>
            </div>

            <div className="pl-workspace-grid">
                <Panel title="텍스트 입력">
                    <div className="pl-form">
                        <div className="pl-field">
                            <label htmlFor="token-text">프롬프트 또는 문장</label>
                            <textarea
                                id="token-text"
                                rows={8}
                                placeholder="사용할 문장을 입력하거나 붙여넣으세요."
                                value={text}
                                onChange={(event) => onTextChange(event.target.value)}
                            />
                        </div>
                        <div className="pl-field">
                            <label htmlFor="token-rate">입력 토큰 100만 개당 요금 (달러, 선택)</label>
                            <input
                                id="token-rate"
                                type="number"
                                min="0"
                                step="any"
                                placeholder="예: 3.00"
                                value={rateText}
                                onChange={(event) => setRateText(event.target.value)}
                            />
                            {!validRate && <p className="pl-note">0 이상의 단가를 입력해 주세요.</p>}
                        </div>
                    </div>
                </Panel>
                <Panel title="토큰 수와 예상 비용">
                    <dl className="pl-token-stats">
                        <div><dt>공백 포함 글자</dt><dd>{characters.toLocaleString('ko-KR')}자</dd></div>
                        <div><dt>단어</dt><dd>{words.toLocaleString('ko-KR')}개</dd></div>
                        <div><dt>예상 입력 토큰</dt><dd>{tokens.toLocaleString('ko-KR')}개</dd></div>
                        <div>
                            <dt>예상 입력 비용</dt>
                            <dd>
                                {rateText !== '' && validRate
                                    ? displayCost(millionTokens * rate)
                                    : '요금을 입력하면 표시돼요'}
                            </dd>
                        </div>
                    </dl>
                    <details className="pl-rate-details">
                        <summary>모델별 예상 비용과 계산 방법 보기</summary>
                        <p className="pl-note">
                            글자 수 × 0.7과 단어 수 × 0.3을 더해 올림합니다. 실제 토큰 수는 모델에 따라 달라져요.
                        </p>
                        <p className="pl-note">
                            단가 확인일 <time dateTime="2026-11-27">2026년 11월 27일</time> · 입력 토큰 100만 개당 기본 요금
                        </p>
                        <dl className="pl-reference-rates">
                            {comparisonModels.map(({ name, provider, pricing }) => {
                                const { change } = pricing;
                                const rateChanged = change && now >= new Date(`${change.date}T00:00:00`).getTime();
                                const modelRate = rateChanged ? change.rate : pricing.rate;

                                return (
                                    <div key={name}>
                                        <dt>
                                            <a href={pricing.source} target="_blank" rel="noreferrer">{provider} {name}</a>
                                            <small>
                                                {displayCost(modelRate)} / 100만 토큰
                                                {pricing.provider && ` · ${pricing.provider} 기준`}
                                            </small>
                                            {change && !rateChanged && (
                                                <small><time dateTime={change.date}>{change.date}</time>부터 {displayCost(change.rate)}</small>
                                            )}
                                        </dt>
                                        <dd>{displayCost(millionTokens * modelRate)}</dd>
                                    </div>
                                );
                            })}
                        </dl>
                        <p className="pl-note">AI에 문장을 보내는 비용만 계산해요. AI가 답변을 만드는 비용은 별도예요.</p>
                    </details>
                </Panel>
            </div>
        </>
    );
}

export default TokenCalculatorPage;
