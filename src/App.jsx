import { lazy, Suspense, useContext } from 'react';
import { ThemeContext } from "./context/ThemeContext";
import { UserContext } from "./context/userContext";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Chatbot from './chatbot.jsx'; // ✅ Floating chatbot
import QuizBot  from './quizbot.jsx';
import { sampleArticles } from './data/sampleData'; // Import your articles

const Auth = lazy(() => import('./components/Auth.jsx'));
const Hooks = lazy(() => import('./pages/Hooks.jsx'));
const Home = lazy(() => import('./pages/Home.jsx'));
const ArticlePage = lazy(() => import('./pages/ArticlePage.jsx'));
const EditPage = lazy(() => import('./pages/EditPage.jsx'));
const CategoryPage = lazy(() => import('./pages/CategoryPage.jsx'));
const Tutorial = lazy(() => import('./pages/Tutorial.jsx'));
const About = lazy(() => import('./pages/About.jsx'));

// Wrapper for Theme + User Context
// PrivateRoute (protects routes if no user logged in)
function PrivateRoute({ children }) {
  const { user, loading } = useContext(UserContext);
  if (loading) return <div role="status" style={{ padding: "2rem", textAlign: "center" }}>Checking your session...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "dark bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      <Router>
        <Navbar />

        <Suspense fallback={<div role="status" style={{ padding: "2rem", textAlign: "center" }}>Loading page...</div>}>
          <Routes>
            <Route path="/login" element={<Auth />} />

            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />

            <Route
              path="/article/:slug"
              element={
                <PrivateRoute>
                  <ArticlePage articles={sampleArticles} />
                </PrivateRoute>
              }
            />

            <Route
              path="/articles/:id"
              element={
                <PrivateRoute>
                  <ArticlePage articles={sampleArticles} />
                </PrivateRoute>
              }
            />

            <Route
              path="/articles/:id/edit"
              element={
                <PrivateRoute>
                  <EditPage />
                </PrivateRoute>
              }
            />

            <Route
              path="/category/hooks"
              element={
                <PrivateRoute>
                  <Hooks />
                </PrivateRoute>
              }
            />

            <Route
              path="/category/:category"
              element={
                <PrivateRoute>
                  <CategoryPage />
                </PrivateRoute>
              }
            />

            <Route
              path="/tutorials"
              element={
                <PrivateRoute>
                  <Tutorial />
                </PrivateRoute>
              }
            />

            <Route
              path="/about"
              element={
                <PrivateRoute>
                  <About />
                </PrivateRoute>
              }
            />
          </Routes>
        </Suspense>

        {/* ✅ Floating Chatbot Button (visible on all pages) */}
        <Chatbot />

        <QuizBot />


        <Footer />
      </Router>
    </div>
  );
}

export default App;
