import { Link, Route, Routes } from "react-router-dom";
import { ConfigProvider, Layout, theme } from "antd";
import MainPage from "./pages/MainPage";
import StoryPage from "./pages/StoryPage";
import { usePrefersDark } from "./hooks/usePrefersDark";

const ACCENT = "#ff6600";

function App() {
  const isDark = usePrefersDark();

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: ACCENT,
          colorLink: ACCENT,
          borderRadius: 10,
          fontFamily:
            "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        },
        components: {
          Layout: {
            headerBg: ACCENT,
            headerHeight: 52,
            headerPadding: "0 20px",
            bodyBg: isDark ? "#141414" : "#f6f6ef",
          },
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        <Layout.Header style={{ position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                color: "#fff",
                fontWeight: 700,
                fontSize: 17,
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 26,
                  height: 26,
                  border: "2px solid #fff",
                  borderRadius: 6,
                  lineHeight: 1,
                }}
              >
                Y
              </span>
              Hacker News
            </Link>
          </div>
        </Layout.Header>
        <Layout.Content
          style={{
            width: "100%",
            maxWidth: 860,
            margin: "0 auto",
            padding: "24px 16px 64px",
          }}
        >
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/item/:id" element={<StoryPage />} />
          </Routes>
        </Layout.Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
