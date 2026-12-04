import React, { useRef, useState } from 'react';

const accents = [
    { id: 'indigo', label: '남색' },
    { id: 'cyan', label: '시안' },
    { id: 'green', label: '에메랄드' },
    { id: 'magenta', label: '마젠타' },
];

export function ThemeAccentLabel({ accent }) {
    const current = accents.find(({ id }) => id === accent);
    return <span className="pl-accent-label">{current?.label}</span>;
}

export function ThemeSettings({ theme, accent, onThemeChange, onAccentChange }) {
    return (
        <div className="pl-theme-options">
            <div className="pl-field">
                <label htmlFor="lab-theme">화면 밝기</label>
                <select id="lab-theme" value={theme} onChange={(event) => onThemeChange(event.target.value)}>
                    <option value="light">밝게</option>
                    <option value="dark">어둡게</option>
                </select>
            </div>
            <div className="pl-field">
                <label htmlFor="lab-accent">포인트 색상</label>
                <select id="lab-accent" value={accent} onChange={(event) => onAccentChange(event.target.value)}>
                    {accents.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </select>
            </div>
        </div>
    );
}

export function AccountDemo() {
    const dialog = useRef(null);
    const [mode, setMode] = useState('login');
    const [researcher, setResearcher] = useState('');
    const registering = mode === 'signup';

    function openAccount(nextMode) {
        setMode(nextMode);
        dialog.current.showModal();
    }

    function submitAccount(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const nickname = registering ? form.get('nickname').trim() : '';
        setResearcher(nickname || '수석연구원');
        dialog.current.close();
    }

    function resetForm(event) {
        event.currentTarget.querySelector('form').reset();
    }

    return (
        <>
            <div className="pl-account-actions">
                {researcher ? (
                    <>
                        <span>{researcher}님</span>
                        <button type="button" className="pl-header-button" onClick={() => setResearcher('')}>
                            로그아웃
                        </button>
                    </>
                ) : (
                    <>
                        <button type="button" className="pl-header-button" onClick={() => openAccount('login')}>로그인 체험</button>
                        <button type="button" className="pl-header-button" onClick={() => openAccount('signup')}>회원가입 체험</button>
                    </>
                )}
            </div>

            <dialog className="pl-account-dialog" ref={dialog} onClose={resetForm} aria-labelledby="demo-account-title">
                <h2 id="demo-account-title">로그인과 회원가입 체험</h2>
                <p className="pl-note">계정 입력 화면을 체험할 수 있어요. 예시 이메일과 임의의 비밀번호를 사용해 주세요.</p>
                <div className="pl-account-tabs">
                    <button
                        type="button"
                        className="pl-button pl-secondary"
                        aria-pressed={!registering}
                        onClick={() => setMode('login')}
                    >
                        로그인
                    </button>
                    <button
                        type="button"
                        className="pl-button pl-secondary"
                        aria-pressed={registering}
                        onClick={() => setMode('signup')}
                    >
                        회원가입
                    </button>
                </div>
                <form key={mode} className="pl-form" onSubmit={submitAccount}>
                    {registering && (
                        <div className="pl-field">
                            <label htmlFor="demo-name">닉네임</label>
                            <input id="demo-name" name="nickname" required maxLength={40} />
                        </div>
                    )}
                    <div className="pl-field">
                        <label htmlFor="demo-email">이메일</label>
                        <input id="demo-email" type="email" placeholder="demo@example.com" required autoComplete="off" />
                    </div>
                    <div className="pl-field">
                        <label htmlFor="demo-password">비밀번호</label>
                        <input
                            id="demo-password"
                            type="password"
                            required
                            autoComplete={registering ? 'new-password' : 'off'}
                        />
                    </div>
                    <div className="pl-form-actions">
                        <button type="button" className="pl-button pl-secondary" onClick={() => dialog.current.close()}>닫기</button>
                        <button type="submit" className="pl-button pl-primary">{registering ? '데모 가입' : '데모 접속'}</button>
                    </div>
                </form>
            </dialog>
        </>
    );
}
