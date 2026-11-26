import { useContext } from "react";
import ThemeContext from "./ThemeContext";
import undertakerImg from "./img.png";

function MainContent(props) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isLight = theme === "light";


    const colors = {
        bg: isLight ? "#F3F4F6" : "#0B0F19",
        surface: isLight ? "#FFFFFF" : "#131926",
        cardBg: isLight ? "#F9FAFB" : "#1F2937",
        text: isLight ? "#111827" : "#F9FAFB",
        subText: isLight ? "#4B5563" : "#9CA3AF",
        border: isLight ? "#E5E7EB" : "#374151",
        accent: isLight ? "#2563EB" : "#8B5CF6", // 티켓 예매 버튼 포인트
        accentHover: isLight ? "#1D4ED8" : "#7C3AED",
        navBg: isLight ? "#FFFFFF" : "#0D111C",
    };

    // 더미 상품/일정 데이터
    const schedule = [
        { id: 1, title: "자율 및 장정 어정", date: "2월 17일 18:00" },
        { id: 2, title: "자율 및 장정 어정", date: "2월 20일 18:00" },
        { id: 3, title: "자율 및 장정 어정", date: "2월 19일 18:00" },
    ];

    const goods = [
        { id: 1, name: "애룸 티셔츠" },
        { id: 2, name: "굿즈 티셔츠" },
    ];

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: colors.bg,
                color: colors.text,
                fontFamily: "'Pretendard', -apple-system, sans-serif",
                transition: "background-color 0.3s, color 0.3s",
                paddingBottom: "80px",
            }}
        >
            {/* 상단 GNB */}
            <header
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    backgroundColor: colors.navBg,
                    borderBottom: `1px solid ${colors.border}`,
                    padding: "0 24px",
                    height: "70px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "background-color 0.3s, border-color 0.3s",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                    <h1 style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "1px", margin: 0 }}>
                        DARK <span style={{ color: colors.accent }}>OR</span> LIGHT
                    </h1>
                    <nav style={{ display: "flex", gap: "20px", fontSize: "14px", fontWeight: 600 }}>
                        <span>챔피언 일정</span>
                        <span style={{ color: colors.subText }}>경기</span>
                        <span style={{ color: colors.subText }}>라이브</span>
                        <span style={{ color: colors.subText }}>굿즈</span>
                    </nav>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    {/* 토글 스위치 */}
                    <div
                        onClick={toggleTheme}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            backgroundColor: isLight ? "#E5E7EB" : "#1F2937",
                            cursor: "pointer",
                            fontSize: "12px",
                            fontWeight: 700,
                        }}
                    >
                        <span>{isLight ? "☀️ 라이트" : "🌙 다크"}</span>
                    </div>

                    <div style={{ display: "flex", gap: "8px", fontSize: "13px" }}>
                        <button
                            onClick={toggleTheme}
                            style={{
                                padding: "8px 16px",
                                border: `1px solid ${colors.border}`,
                                borderRadius: "8px",
                                backgroundColor: "transparent",
                                color: colors.text,
                                cursor: "pointer",
                                fontWeight: 600,
                            }}
                        >
                            {isLight ? "다크 모드 변환" : "라이트 모드 변환"}
                        </button>
                        <button
                            style={{
                                padding: "8px 16px",
                                border: "none",
                                borderRadius: "8px",
                                backgroundColor: colors.accent,
                                color: "#FFFFFF",
                                cursor: "pointer",
                                fontWeight: 600,
                            }}
                        >
                            티켓 예매
                        </button>
                    </div>
                </div>
            </header>

            {/* 메인 히어로 섹션 */}
            <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "40px",
                        alignItems: "center",
                        marginBottom: "60px",
                    }}
                >
                    {/* 왼쪽: 설명 텍스트 */}
                    <div>
                        <span
                            style={{
                                display: "inline-block",
                                padding: "4px 12px",
                                borderRadius: "4px",
                                backgroundColor: isLight ? "#DBEAFE" : "#312E81",
                                color: isLight ? "#1E40AF" : "#818CF8",
                                fontSize: "12px",
                                fontWeight: 700,
                                marginBottom: "16px",
                            }}
                        >
                            {isLight ? "LIGHT MODE ☀️" : "DARK MODE 🌙"}
                        </span>
                        <h2
                            style={{
                                fontSize: "38px",
                                fontWeight: 800,
                                margin: "0 0 16px 0",
                                lineHeight: "1.2",
                            }}
                        >
                            {isLight ? "언더테이커 스타일의 전설적인 복귀" : "THE DEADMAN RETURNS"}
                        </h2>
                        <p style={{ fontSize: "16px", color: colors.subText, margin: "0 0 32px 0", lineHeight: "1.6" }}>
                            {isLight
                                ? "안녕하세요, 테마 변경이 가능한 웹사이트 입니다. 강렬함 링 위의 전설을 라이트 모드로 만나보세요."
                                : "안녕하세요, 테마 변경이 가능한 웹사이트 입니다. 어둠 속에서 펼쳐지는 전설의 경기를 다크 모드로 즐겨보세요."}
                        </p>

                        <div style={{ display: "flex", gap: "12px" }}>
                            <button
                                style={{
                                    padding: "14px 28px",
                                    borderRadius: "8px",
                                    border: `1px solid ${colors.border}`,
                                    backgroundColor: colors.surface,
                                    color: colors.text,
                                    fontSize: "14px",
                                    fontWeight: 700,
                                    cursor: "pointer",
                                }}
                            >
                                자세히 보기
                            </button>
                            <button
                                onClick={toggleTheme}
                                style={{
                                    padding: "14px 28px",
                                    borderRadius: "8px",
                                    border: "none",
                                    backgroundColor: colors.accent,
                                    color: "#FFFFFF",
                                    fontSize: "14px",
                                    fontWeight: 700,
                                    cursor: "pointer",
                                }}
                            >
                                테마 변경 (티켓 예매)
                            </button>
                        </div>
                    </div>

                    {/* 오른쪽: 프로레슬러 이미지 */}
                    <div style={{ position: "relative" }}>
                        <div
                            style={{
                                borderRadius: "16px",
                                overflow: "hidden",
                                border: `1px solid ${colors.border}`,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                                filter: isLight ? "brightness(1.1) contrast(0.95)" : "none", // 라이트모드에 맞춘 보정
                                transition: "filter 0.3s",
                            }}
                        >
                            <img
                                src={undertakerImg}
                                alt="언더테이커 전설의 복귀"
                                style={{ width: "100%", display: "block", objectFit: "cover" }}
                            />
                        </div>
                    </div>
                </div>

                {/* 하단 그리드: 경기 일정 / 예매 / 굿즈 */}
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "24px" }}>
                    {/* 1. 경기 일정 */}
                    <div
                        style={{
                            backgroundColor: colors.surface,
                            border: `1px solid ${colors.border}`,
                            borderRadius: "12px",
                            padding: "24px",
                        }}
                    >
                        <h3 style={{ margin: "0 0 20px 0", fontSize: "18px", fontWeight: 700 }}>경기 일정</h3>
                        {schedule.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    padding: "14px 0",
                                    borderBottom: `1px solid ${colors.border}`,
                                }}
                            >
                                <span style={{ fontWeight: 600 }}>{item.title}</span>
                                <span style={{ color: colors.subText, fontSize: "14px" }}>{item.date}</span>
                            </div>
                        ))}
                    </div>

                    {/* 2. 티켓 예매 */}
                    <div
                        style={{
                            backgroundColor: colors.surface,
                            border: `1px solid ${colors.border}`,
                            borderRadius: "12px",
                            padding: "24px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        }}
                    >
                        <div>
                            <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: 700 }}>티켓 예매</h3>
                            <p style={{ margin: 0, fontSize: "14px", color: colors.subText, lineHeight: "1.6" }}>
                                안녕하세요, 테마 변경이 가능한 웹사이트 입니다. 어둠 속에서 펼쳐지는 전설의 장기들을 즐겨보세요.
                            </p>
                        </div>
                        <button
                            style={{
                                width: "100%",
                                padding: "12px",
                                border: `1px solid ${colors.border}`,
                                borderRadius: "8px",
                                backgroundColor: isLight ? "#E5E7EB" : "#1F2937",
                                color: colors.text,
                                fontWeight: 700,
                                cursor: "pointer",
                                marginTop: "20px",
                            }}
                        >
                            티켓 예매하러 가기
                        </button>
                    </div>

                    {/* 3. 관련 굿즈 */}
                    <div
                        style={{
                            backgroundColor: colors.surface,
                            border: `1px solid ${colors.border}`,
                            borderRadius: "12px",
                            padding: "24px",
                        }}
                    >
                        <h3 style={{ margin: "0 0 16px 0", fontSize: "18px", fontWeight: 700 }}>관련 굿즈</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                            {goods.map((good) => (
                                <div
                                    key={good.id}
                                    style={{
                                        backgroundColor: colors.cardBg,
                                        border: `1px solid ${colors.border}`,
                                        borderRadius: "8px",
                                        padding: "16px",
                                        textAlign: "center",
                                    }}
                                >
                                    {/* 더미 티셔츠 이미지 박스 */}
                                    <div
                                        style={{
                                            height: "80px",
                                            backgroundColor: isLight ? "#E5E7EB" : "#374151",
                                            borderRadius: "4px",
                                            marginBottom: "12px",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            fontSize: "24px",
                                        }}
                                    >
                                        👕
                                    </div>
                                    <span style={{ fontSize: "13px", fontWeight: 600 }}>{good.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default MainContent;