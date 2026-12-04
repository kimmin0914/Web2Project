import React, { useEffect, useRef, useState } from 'react';
import TechniquesPage from './TechniquesPage';
import BuilderPage from './BuilderPage';
import { useGeminiSuggestion } from './GeminiComposer';
import VaultPage from './VaultPage';
import TokenCalculatorPage from './TokenCalculatorPage';
import { DuelPage, TerminalPage } from './SimulationPages';
import { AccountDemo, ThemeAccentLabel, ThemeSettings } from './LabControls';
import { requestPromptCategory } from './geminiClient';
import { readSavedPrompts, writeSavedPrompts } from './vaultStorage';
import './promptLab.css';

const menu = [
    { id: 'techniques', label: '기법과 예시' },
    { id: 'builder', label: '프롬프트 만들기' },
    { id: 'terminal', label: '프롬프트 검토' },
    { id: 'vault', label: '보관함' },
    { id: 'tokens', label: '토큰 계산기' },
    { id: 'duel', label: 'AI 답변 비교' },
];

const emptyDraft = { role: '', task: '', format: '' };
const retainedTools = ['terminal', 'tokens', 'duel'];

function PromptLab() {
    const [page, setPage] = useState('techniques');
    const [draft, setDraft] = useState(emptyDraft);
    const [savedPrompts, setSavedPrompts] = useState(readSavedPrompts);
    const [classifications, setClassifications] = useState({});
    const [vaultStorageError, setVaultStorageError] = useState(false);
    const [tokenText, setTokenText] = useState('');
    const [openedTools, setOpenedTools] = useState({});
    const [theme, setTheme] = useState('light');
    const [accent, setAccent] = useState('indigo');
    const nextPromptId = useRef(null);
    const pendingClassifications = useRef(new Map());
    const settingsMenu = useRef(null);
    const mainContent = useRef(null);
    const focusAfterNavigation = useRef(false);
    const builderSuggestion = useGeminiSuggestion();
    const pageLabel = menu.find(({ id }) => id === page).label;

    if (nextPromptId.current === null) {
        nextPromptId.current = savedPrompts.reduce((highest, prompt) => Math.max(highest, prompt.id), 0);
    }

    useEffect(() => {
        try {
            writeSavedPrompts(savedPrompts);
            setVaultStorageError(false);
        } catch {
            setVaultStorageError(true);
        }
    }, [savedPrompts]);

    useEffect(() => {
        const requests = pendingClassifications.current;
        return () => {
            requests.forEach((controller) => controller.abort());
            requests.clear();
        };
    }, []);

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
        const savedPrompt = { id: ++nextPromptId.current, draft: nextDraft, category: '' };
        setSavedPrompts((previous) => [savedPrompt, ...previous]);
        builderSuggestion.reset();
        setDraft(emptyDraft);
        navigateTo('vault');
        classifyPrompt(savedPrompt);
    }

    function deletePrompt(id) {
        cancelClassification(id);
        setSavedPrompts((previous) => previous.filter((prompt) => prompt.id !== id));
    }

    function setPromptCategory(id, category) {
        setSavedPrompts((previous) => previous.map((prompt) =>
            prompt.id === id ? { ...prompt, category } : prompt
        ));
    }

    function clearClassification(id) {
        setClassifications((previous) => {
            if (!previous[id]) return previous;
            const next = { ...previous };
            delete next[id];
            return next;
        });
    }

    function cancelClassification(id) {
        const requests = pendingClassifications.current;
        requests.get(id)?.abort();
        requests.delete(id);
        clearClassification(id);
    }

    function changePromptCategory(id, category) {
        cancelClassification(id);
        setPromptCategory(id, category);
    }

    async function classifyPrompt({ id, draft: savedDraft }) {
        const requests = pendingClassifications.current;
        if (requests.has(id)) return;

        const controller = new AbortController();
        requests.set(id, controller);
        setClassifications((previous) => ({ ...previous, [id]: { status: 'loading' } }));
        try {
            const category = await requestPromptCategory(savedDraft.task, controller.signal);
            if (controller.signal.aborted) return;
            setPromptCategory(id, category);
            clearClassification(id);
        } catch (error) {
            if (controller.signal.aborted) return;
            setClassifications((previous) => ({
                ...previous,
                [id]: { status: 'error', message: error.message, retryable: error.retryable },
            }));
        } finally {
            if (requests.get(id) === controller) requests.delete(id);
        }
    }

    function clearPrompts() {
        if (window.confirm('보관함의 모든 프롬프트를 삭제할까요?')) {
            const requests = pendingClassifications.current;
            requests.forEach((controller) => controller.abort());
            requests.clear();
            setClassifications({});
            setSavedPrompts([]);
        }
    }

    return (
        <div className="prompt-lab" data-page={page} data-theme={theme} data-accent={accent}>
            <header className="pl-header">
                <div className="pl-container pl-header-inner">
                    <button type="button" className="pl-brand" aria-label="Prompt Lab 홈" onClick={() => navigateTo('techniques')}>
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
                        <summary>설정 <ThemeAccentLabel accent={accent} /></summary>
                        <div className="pl-settings-content">
                            <ThemeSettings theme={theme} accent={accent} onThemeChange={setTheme} onAccentChange={setAccent} />
                            <AccountDemo />
                        </div>
                    </details>
                </div>
            </header>

            <main className="pl-container pl-main" ref={mainContent} tabIndex={-1} aria-label={pageLabel}>
                <div className="pl-page" hidden={page !== 'techniques'}>
                    <TechniquesPage
                        onOpenBuilder={openBuilder}
                        onOpenExample={(example) => openBuilderWithDraft(example, '작성 중인 내용을 이 예시로 바꿀까요?')}
                        onOpenTerminal={() => navigateTo('terminal')}
                    />
                </div>
                {page === 'builder' && (
                    <div className="pl-page">
                        <BuilderPage
                            draft={draft}
                            gemini={builderSuggestion}
                            onDraftChange={changeDraft}
                            onApplyDraft={setDraft}
                            onSave={savePrompt}
                            onOpenTokens={openTokenCalculator}
                        />
                    </div>
                )}
                {page === 'vault' && (
                    <div className="pl-page">
                        <VaultPage
                            prompts={savedPrompts}
                            classifications={classifications}
                            storageError={vaultStorageError}
                            onClassify={classifyPrompt}
                            onCategoryChange={changePromptCategory}
                            onDelete={deletePrompt}
                            onClear={clearPrompts}
                            onOpenBuilder={openBuilder}
                            onEditCopy={(savedDraft) => openBuilderWithDraft(savedDraft, '작성 중인 내용을 보관함의 프롬프트로 바꿀까요?')}
                            onOpenTokens={openTokenCalculator}
                        />
                    </div>
                )}
                {openedTools.tokens && (
                    <div className="pl-page" hidden={page !== 'tokens'}>
                        <TokenCalculatorPage text={tokenText} onTextChange={setTokenText} />
                    </div>
                )}
                {openedTools.terminal && (
                    <div className="pl-page" hidden={page !== 'terminal'}>
                        <TerminalPage
                            onUseDraft={(suggestion) => openBuilderWithDraft(suggestion, '작성 중인 내용을 이 개선안으로 바꿀까요?')}
                        />
                    </div>
                )}
                {openedTools.duel && (
                    <div className="pl-page" hidden={page !== 'duel'}><DuelPage /></div>
                )}
            </main>
        </div>
    );
}

export default PromptLab;
