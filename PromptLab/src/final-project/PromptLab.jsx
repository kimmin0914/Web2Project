import React, { useEffect, useRef, useState } from 'react';
import TechniquesPage from './TechniquesPage';
import BuilderPage from './BuilderPage';
import { useGeminiSuggestion } from './GeminiComposer';
import VaultPage from './VaultPage';
import TokenCalculatorPage from './TokenCalculatorPage';
import { DuelPage, TerminalPage } from './SimulationPages';
import { AccountDemo, ThemeSettings } from './LabControls';
import './promptLab.css';

const menu = [
    { id: 'techniques', label: '기법 소개' },
    { id: 'builder', label: '프롬프트 빌더' },
    { id: 'terminal', label: '가상 터미널' },
    { id: 'vault', label: '보관함' },
    { id: 'tokens', label: '토큰 계산기' },
    { id: 'duel', label: '모델 듀얼' },
];

const emptyDraft = { role: '', task: '', format: '' };
const retainedTools = ['terminal', 'tokens', 'duel'];

function PromptLab() {
    const [page, setPage] = useState('techniques');
    const [draft, setDraft] = useState(emptyDraft);
    const [savedPrompts, setSavedPrompts] = useState([]);
    const [tokenText, setTokenText] = useState('');
    const [openedTools, setOpenedTools] = useState({});
    const [theme, setTheme] = useState('light');
    const [accent, setAccent] = useState('indigo');
    const nextPromptId = useRef(0);
    const settingsMenu = useRef(null);
    const mainContent = useRef(null);
    const focusAfterNavigation = useRef(false);
    const builderSuggestion = useGeminiSuggestion();
    const pageLabel = menu.find(({ id }) => id === page).label;

    useEffect(() => {
        if (!focusAfterNavigation.current) return;
        focusAfterNavigation.current = false;
        mainContent.current?.focus({ preventScroll: true });
    }, [page]);

    useEffect(() => {
        function closeSettingsOutside(event) {
            const settings = settingsMenu.current;
            if (settings?.open && !settings.contains(event.target)) settings.open = false;
        }

        document.addEventListener('pointerdown', closeSettingsOutside);
        return () => document.removeEventListener('pointerdown', closeSettingsOutside);
    }, []);

    function closeSettingsOnEscape(event) {
        if (event.key !== 'Escape' || !event.currentTarget.open || event.target.closest('dialog[open]')) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector('summary').focus();
    }

    function navigateTo(nextPage) {
        if (settingsMenu.current) settingsMenu.current.open = false;
        if (nextPage !== page) focusAfterNavigation.current = true;
        if (retainedTools.includes(nextPage) && !openedTools[nextPage]) {
            setOpenedTools((previous) => ({ ...previous, [nextPage]: true }));
        }
        setPage(nextPage);
        window.scrollTo(0, 0);
    }

    function openBuilder() {
        navigateTo('builder');
    }

    function changeDraft(field, value) {
        setDraft((previous) => ({ ...previous, [field]: value }));
    }

    function openBuilderWithDraft(nextDraft, confirmation) {
        const replacesDraft = Object.entries(draft).some(([field, value]) =>
            value.trim() && value !== nextDraft[field]
        );

        if (replacesDraft && !window.confirm(confirmation)) return;

        builderSuggestion.reset();
        setDraft(nextDraft);
        openBuilder();
    }

    function openTokenCalculator(text) {
        if (tokenText.trim() && tokenText !== text && !window.confirm('토큰 계산기에 적어 둔 내용을 이 프롬프트로 바꿀까요?')) {
            return;
        }

        setTokenText(text);
        navigateTo('tokens');
    }

    function savePrompt(nextDraft) {
        const savedPrompt = { id: ++nextPromptId.current, draft: nextDraft };
        setSavedPrompts((previous) => [savedPrompt, ...previous]);
        builderSuggestion.reset();
        setDraft(emptyDraft);
        navigateTo('vault');
    }

    function deletePrompt(id) {
        setSavedPrompts((previous) => previous.filter((prompt) => prompt.id !== id));
    }

    function clearPrompts() {
        if (window.confirm('보관함의 모든 프롬프트를 삭제할까요?')) {
            setSavedPrompts([]);
        }
    }

    return (
        <div className="prompt-lab" data-page={page} data-theme={theme} data-accent={accent}>
            <header className="pl-header">
                <div className="pl-container pl-header-inner">
                    <button type="button" className="pl-brand" onClick={() => navigateTo('techniques')}>
                        <span aria-hidden="true">[</span> Prompt Lab <span aria-hidden="true">]</span>
                    </button>
                    <nav className="pl-nav" aria-label="주 메뉴">
                        {menu.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                aria-current={page === id ? 'page' : undefined}
                                onClick={() => navigateTo(id)}
                            >
                                {label}
                            </button>
                        ))}
                    </nav>
                    <details className="pl-header-settings" ref={settingsMenu} onKeyDown={closeSettingsOnEscape}>
                        <summary>설정</summary>
                        <div className="pl-settings-content">
                            <ThemeSettings theme={theme} accent={accent} onThemeChange={setTheme} onAccentChange={setAccent} />
                            <AccountDemo />
                        </div>
                    </details>
                </div>
            </header>

            <main className="pl-container pl-main" ref={mainContent} tabIndex={-1} aria-label={pageLabel}>
                <div hidden={page !== 'techniques'}>
                    <TechniquesPage
                        onOpenExample={(example) => openBuilderWithDraft(example, '작성 중인 내용을 이 예시로 바꿀까요?')}
                        onOpenTerminal={() => navigateTo('terminal')}
                    />
                </div>
                {page === 'builder' && (
                    <BuilderPage
                        draft={draft}
                        gemini={builderSuggestion}
                        onDraftChange={changeDraft}
                        onApplyDraft={setDraft}
                        onSave={savePrompt}
                        onOpenTokens={openTokenCalculator}
                    />
                )}
                {page === 'vault' && (
                    <VaultPage
                        prompts={savedPrompts}
                        onDelete={deletePrompt}
                        onClear={clearPrompts}
                        onOpenBuilder={openBuilder}
                        onEditCopy={(savedDraft) => openBuilderWithDraft(savedDraft, '작성 중인 내용을 보관함의 프롬프트로 바꿀까요?')}
                        onOpenTokens={openTokenCalculator}
                    />
                )}
                {openedTools.tokens && (
                    <div hidden={page !== 'tokens'}>
                        <TokenCalculatorPage text={tokenText} onTextChange={setTokenText} />
                    </div>
                )}
                {openedTools.terminal && (
                    <div hidden={page !== 'terminal'}>
                        <TerminalPage
                            onUseDraft={(suggestion) => openBuilderWithDraft(suggestion, '작성 중인 내용을 이 개선안으로 바꿀까요?')}
                        />
                    </div>
                )}
                {openedTools.duel && (
                    <div hidden={page !== 'duel'}><DuelPage /></div>
                )}
            </main>
        </div>
    );
}

export default PromptLab;
