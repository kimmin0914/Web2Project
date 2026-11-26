import { useContext, useState } from "react";
import ThemeContext from "./ThemeContext";

const BRANCHES = [
    "강남점",
    "본점",
    "센텀시티",
    "대구신세계",
    "대전신세계 Art & Science",
    "신세계 사우스시티",
    "광주신세계",
    "타임스퀘어점",
    "스타필드 하남점",
    "의정부점",
    "천안아산점",
    "김해점",
    "마산점",
];

const THEMES = ["전체", "쇼핑뉴스", "이벤트/사은행사"];

const SPACES = [
    "전체",
    "백화점",
    "스위트 파크",
    "하우스오브신세계",
    "팩토리스토어",
    "파미에스테이션",
];

const SHOPPING_ITEMS = [
    {
        id: 1,
        category: "SEASON OFF",
        themeType: "쇼핑뉴스",
        space: "백화점",
        branch: "강남점",
        title: "SEASON OFF",
        period: "26.11.12(목) - 26.11.29(일)",
        location: "각 층 본매장",
        accent: "#8C1D40",
        tagText: "SEASON OFF",
    },
    {
        id: 2,
        category: "SALE",
        themeType: "쇼핑뉴스",
        space: "백화점",
        branch: "강남점",
        title: "SALE",
        period: "26.11.12(목) - 26.11.29(일)",
        location: "각 층 본매장",
        accent: "#A62639",
        tagText: "REGULAR SALE",
    },
    {
        id: 3,
        category: "OPEN STAGE",
        themeType: "이벤트/사은행사",
        space: "백화점",
        branch: "강남점",
        title: "디올 진저브레드 하우스",
        period: "26.11.20(금) - 26.12.01(화)",
        location: "센트럴 1층 오픈 스테이지&스토어",
        accent: "#6B5344",
        tagText: "DIOR HOLIDAY",
    },
    {
        id: 4,
        category: "팝업 스토어",
        themeType: "이벤트/사은행사",
        space: "백화점",
        branch: "강남점",
        title: "달바 시그니처 팝업 스토어",
        period: "26.11.20(금) - 26.12.03(목)",
        location: "지하1층 팝업 스토어(시코르 매장 옆)",
        accent: "#9E7B4F",
        tagText: "d'Alba POP-UP",
    },
    {
        id: 5,
        category: "신규 오픈",
        themeType: "쇼핑뉴스",
        space: "백화점",
        branch: "강남점",
        title: "새로움으로 스타일 업그레이드 신규 오픈",
        period: "26.11.24(화)",
        location: "4층 본매장",
        accent: "#2F3E46",
        tagText: "NEW OPEN",
    },
    {
        id: 6,
        category: "팝업 스토어",
        themeType: "이벤트/사은행사",
        space: "하우스오브신세계",
        branch: "강남점",
        title: "트렌디한 브랜드 소식 팝업 스토어",
        period: "브랜드별 행사기간 상이",
        location: "각 층 행사장",
        accent: "#3D405B",
        tagText: "TRENDY POP-UP",
    },
    {
        id: 7,
        category: "신세계 마켓",
        themeType: "이벤트/사은행사",
        space: "스위트 파크",
        branch: "강남점",
        title: "신세계 마켓 스페셜 위크",
        period: "26.11.20(금) - 26.11.26(목)",
        location: "지하1층 신세계 마켓",
        accent: "#3A5A40",
        tagText: "SHINSEGAE MARKET",
    },
    {
        id: 8,
        category: "팝업 스토어",
        themeType: "쇼핑뉴스",
        space: "백화점",
        branch: "강남점",
        title: "프리미엄 패딩&모피 시즌 매장 오픈",
        period: "브랜드별 행사기간 상이",
        location: "각 층 행사장",
        accent: "#4A4E69",
        tagText: "WINTER OUTER",
    },
    {
        id: 9,
        category: "반려동물 출입 기준",
        themeType: "쇼핑뉴스",
        space: "백화점",
        branch: "강남점",
        title: "반려동물 출입 기준 안내",
        period: "상시",
        location: "신세계백화점 강남점",
        accent: "#5C677D",
        tagText: "PET GUIDE",
    },
];

function MainContent(props) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [selectedBranch, setSelectedBranch] = useState("강남점");
    const [selectedTheme, setSelectedTheme] = useState("전체");
    const [selectedSpace, setSelectedSpace] = useState("전체");
    const [visibleCount, setVisibleCount] = useState(6);

    const isLight = theme === "light";

    // 신세계 미니멀 럭셔리 톤 기반 라이트/다크 팔레트
    const colors = {
        bg: isLight ? "#FFFFFF" : "#0E0E10",
        surface: isLight ? "#F8F7F5" : "#18181B",
        cardBg: isLight ? "#FFFFFF" : "#161619",
        text: isLight ? "#111111" : "#F4F4F5",
        subText: isLight ? "#666666" : "#A1A1AA",
        mutedText: isLight ? "#888888" : "#71717A",
        border: isLight ? "#E5E5E5" : "#27272A",
        accent: isLight ? "#8C1D40" : "#D4AF37", // 라이트: 버건디 / 다크: 샴페인 골드
        btnBg: isLight ? "#111111" : "#F4F4F5",
        btnText: isLight ? "#FFFFFF" : "#111111",
    };

    const filteredItems = SHOPPING_ITEMS.filter((item) => {
        const matchTheme =
            selectedTheme === "전체" || item.themeType === selectedTheme;
        const matchSpace =
            selectedSpace === "전체" || item.space === selectedSpace;
        return matchTheme && matchSpace;
    });

    const visibleItems = filteredItems.slice(0, visibleCount);

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: colors.bg,
                color: colors.text,
                fontFamily: "'Pretendard', 'Noto Sans KR', -apple-system, sans-serif",
                transition: "background-color 0.3s ease, color 0.3s ease",
            }}
        >
            {/* 상단 헤더 */}
            <header
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 100,
                    backgroundColor: colors.bg,
                    borderBottom: `1px solid ${colors.border}`,
                    transition: "background-color 0.3s ease, border-color 0.3s ease",
                }}
            >
                <div
                    style={{
                        maxWidth: "1280px",
                        margin: "0 auto",
                        padding: "0 24px",
                        height: "72px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
                        <h1
                            style={{
                                margin: 0,
                                fontSize: "20px",
                                fontWeight: 800,
                                letterSpacing: "4px",
                                cursor: "pointer",
                            }}
                        >
                            SHINSEGAE
                        </h1>
                        <nav
                            style={{
                                display: "flex",
                                gap: "24px",
                                fontSize: "14px",
                                fontWeight: 500,
                            }}
                        >
                            <span style={{ color: colors.subText, cursor: "pointer" }}>점포 안내</span>
                            <span
                                style={{
                                    color: colors.text,
                                    fontWeight: 700,
                                    borderBottom: `2px solid ${colors.accent}`,
                                    paddingBottom: "4px",
                                    cursor: "pointer",
                                }}
                            >
                                쇼핑 정보
                            </span>
                            <span style={{ color: colors.subText, cursor: "pointer" }}>신세계 브랜드</span>
                            <span style={{ color: colors.subText, cursor: "pointer" }}>아트&컬처</span>
                            <span style={{ color: colors.subText, cursor: "pointer" }}>고객 서비스</span>
                        </nav>
                    </div>

                    {/* 우측: 지점 선택 + 라이트/다크 토글 */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <select
                            value={selectedBranch}
                            onChange={(e) => setSelectedBranch(e.target.value)}
                            style={{
                                padding: "8px 12px",
                                borderRadius: "4px",
                                border: `1px solid ${colors.border}`,
                                backgroundColor: colors.surface,
                                color: colors.text,
                                fontSize: "13px",
                                fontWeight: 600,
                                cursor: "pointer",
                                outline: "none",
                            }}
                        >
                            {BRANCHES.map((branch) => (
                                <option key={branch} value={branch}>
                                    {branch}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={toggleTheme}
                            style={{
                                padding: "8px 16px",
                                borderRadius: "4px",
                                border: `1px solid ${colors.border}`,
                                backgroundColor: colors.btnBg,
                                color: colors.btnText,
                                fontSize: "13px",
                                fontWeight: 600,
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                            }}
                        >
                            {isLight ? "🌙 다크 모드" : "☀️ 라이트 모드"}
                        </button>
                    </div>
                </div>
            </header>

            {/* 페이지 타이틀 & 필터 영역 */}
            <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "56px 24px 80px" }}>
                <div style={{ marginBottom: "40px" }}>
                    <div
                        style={{
                            fontSize: "12px",
                            letterSpacing: "2px",
                            color: colors.accent,
                            fontWeight: 700,
                            marginBottom: "10px",
                        }}
                    >
                        SHOPPING NEWS & EVENTS · {selectedBranch}
                    </div>
                    <h2 style={{ margin: "0 0 12px 0", fontSize: "36px", fontWeight: 700 }}>
                        쇼핑 정보
                    </h2>
                    <p style={{ margin: 0, fontSize: "15px", color: colors.subText }}>
                        {selectedBranch}에서 진행 중인 시즌 오프, 팝업 스토어 및 스페셜 혜택을 확인해 보세요.
                    </p>
                </div>

                {/* 필터 바 */}
                <section
                    style={{
                        backgroundColor: colors.surface,
                        border: `1px solid ${colors.border}`,
                        padding: "20px 24px",
                        marginBottom: "40px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                    }}
                >
                    {/* 테마 선택 */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                        <span
                            style={{
                                fontSize: "13px",
                                fontWeight: 700,
                                width: "70px",
                                color: colors.subText,
                            }}
                        >
                            테마
                        </span>
                        {THEMES.map((item) => {
                            const active = selectedTheme === item;
                            return (
                                <button
                                    key={item}
                                    onClick={() => {
                                        setSelectedTheme(item);
                                        setVisibleCount(6);
                                    }}
                                    style={{
                                        padding: "7px 16px",
                                        border: `1px solid ${active ? colors.btnBg : colors.border}`,
                                        backgroundColor: active ? colors.btnBg : "transparent",
                                        color: active ? colors.btnText : colors.text,
                                        fontSize: "13px",
                                        fontWeight: active ? 700 : 500,
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                    }}
                                >
                                    {item}
                                </button>
                            );
                        })}
                    </div>

                    {/* 층/공간 선택 */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                        <span
                            style={{
                                fontSize: "13px",
                                fontWeight: 700,
                                width: "70px",
                                color: colors.subText,
                            }}
                        >
                            층/공간
                        </span>
                        {SPACES.map((space) => {
                            const active = selectedSpace === space;
                            return (
                                <button
                                    key={space}
                                    onClick={() => {
                                        setSelectedSpace(space);
                                        setVisibleCount(6);
                                    }}
                                    style={{
                                        padding: "7px 14px",
                                        border: `1px solid ${active ? colors.accent : colors.border}`,
                                        backgroundColor: active ? colors.accent : "transparent",
                                        color: active ? "#FFFFFF" : colors.subText,
                                        fontSize: "13px",
                                        fontWeight: active ? 700 : 500,
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                    }}
                                >
                                    {space}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* 쇼핑 정보 카드 그리드 */}
                {visibleItems.length > 0 ? (
                    <section
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                            gap: "32px 24px",
                        }}
                    >
                        {visibleItems.map((item) => (
                            <article
                                key={item.id}
                                style={{
                                    backgroundColor: colors.cardBg,
                                    border: `1px solid ${colors.border}`,
                                    display: "flex",
                                    flexDirection: "column",
                                    cursor: "pointer",
                                    transition: "border-color 0.25s ease, background-color 0.25s ease",
                                }}
                            >
                                {/* 배너 비주얼 영역 */}
                                <div
                                    style={{
                                        height: "210px",
                                        background: isLight
                                            ? `linear-gradient(135deg, ${item.accent} 0%, #1f1f23 100%)`
                                            : `linear-gradient(135deg, ${item.accent}CC 0%, #09090B 100%)`,
                                        padding: "24px",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        color: "#FFFFFF",
                                    }}
                                >
                                    <span
                                        style={{
                                            alignSelf: "flex-start",
                                            padding: "4px 10px",
                                            backgroundColor: "rgba(0,0,0,0.45)",
                                            fontSize: "11px",
                                            fontWeight: 700,
                                            letterSpacing: "1px",
                                        }}
                                    >
                                        {item.space}
                                    </span>
                                    <div
                                        style={{
                                            fontSize: "22px",
                                            fontWeight: 800,
                                            letterSpacing: "1.5px",
                                        }}
                                    >
                                        {item.tagText}
                                    </div>
                                </div>

                                {/* 텍스트 영역 */}
                                <div style={{ padding: "24px" }}>
                                    <div
                                        style={{
                                            fontSize: "12px",
                                            fontWeight: 700,
                                            color: colors.accent,
                                            marginBottom: "8px",
                                        }}
                                    >
                                        {item.category} | {selectedBranch}
                                    </div>
                                    <h3
                                        style={{
                                            margin: "0 0 16px 0",
                                            fontSize: "19px",
                                            fontWeight: 700,
                                            lineHeight: 1.4,
                                        }}
                                    >
                                        {item.title}
                                    </h3>
                                    <div
                                        style={{
                                            fontSize: "13px",
                                            color: colors.subText,
                                            marginBottom: "6px",
                                        }}
                                    >
                                        {item.period}
                                    </div>
                                    <div style={{ fontSize: "13px", color: colors.mutedText }}>
                                        {item.location}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </section>
                ) : (
                    <div
                        style={{
                            padding: "80px 20px",
                            textAlign: "center",
                            border: `1px solid ${colors.border}`,
                            backgroundColor: colors.surface,
                            color: colors.subText,
                        }}
                    >
                        <p style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: 600 }}>
                            선택한 조건에 적합한 쇼핑 정보가 없습니다.
                        </p>
                        <p style={{ margin: 0, fontSize: "14px" }}>
                            빠른 시일 내에 풍성한 정보로 찾아뵙겠습니다.
                        </p>
                    </div>
                )}

                {/* LOAD MORE 버튼 */}
                {visibleCount < filteredItems.length && (
                    <div style={{ textAlign: "center", marginTop: "48px" }}>
                        <button
                            onClick={() => setVisibleCount((prev) => prev + 6)}
                            style={{
                                padding: "14px 48px",
                                border: `1px solid ${colors.text}`,
                                backgroundColor: "transparent",
                                color: colors.text,
                                fontSize: "13px",
                                fontWeight: 700,
                                letterSpacing: "2px",
                                cursor: "pointer",
                            }}
                        >
                            LOAD MORE
                        </button>
                    </div>
                )}
            </main>

            {/* 푸터 */}
            <footer
                style={{
                    borderTop: `1px solid ${colors.border}`,
                    backgroundColor: colors.surface,
                    padding: "40px 24px",
                    fontSize: "12px",
                    color: colors.mutedText,
                    lineHeight: 1.8,
                }}
            >
                <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
                    <div
                        style={{
                            fontSize: "16px",
                            fontWeight: 800,
                            letterSpacing: "3px",
                            color: colors.text,
                            marginBottom: "16px",
                        }}
                    >
                        SHINSEGAE
                    </div>
                    <div>
                        (주)신세계 대표이사 : 박주형 | 주소 : 서울특별시 중구 소공로 63(충무로 1가) | 대표전화 : 1588-1234 (유료)
                    </div>
                    <div>
                        사업자등록번호 : 201-81-32195 | 통신판매업신고번호 : 1996-서울중구-0291
                    </div>
                    <div style={{ marginTop: "12px" }}>
                        COPYRIGHT © 2019 SHINSEGAE. ALL RIGHTS RESERVED.
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default MainContent;