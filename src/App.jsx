import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import LoadingScreen from "./components/common/LoadingScreen";
import ScrollProgress from "./components/common/ScrollProgress";
import BackToTop from "./components/common/BackToTop";
import Home from "./pages/Home";

// Wrapper that applies dark class to html element
const AppInner = () => {
  const { isDark } = useTheme();
  return (
    <div className={isDark ? "dark" : ""}>
      <div className="bg-white dark:bg-slate-900 min-h-screen transition-colors duration-300">
        <Router>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1e293b",
                color: "#e2e8f0",
                borderRadius: "12px",
                border: "1px solid #334155",
                fontSize: "14px",
              },
              success: { iconTheme: { primary: "#3b82f6", secondary: "#fff" } },
            }}
          />
        </Router>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}

export default App;