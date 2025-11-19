import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import LessonView from './pages/LessonView';
import BudgetTools from './pages/BudgetTools';
import Experts from './pages/Experts';
import Workshops from './pages/Workshops';
import Premium from './pages/Premium';
import Profile from './pages/Profile';

function AppRoutes() {
  const { isAuthenticated } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route
          path="dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="learn"
          element={isAuthenticated ? <Learn /> : <Navigate to="/login" />}
        />
        <Route
          path="learn/:pathId/:moduleId/:lessonId"
          element={isAuthenticated ? <LessonView /> : <Navigate to="/login" />}
        />
        <Route
          path="budget"
          element={isAuthenticated ? <BudgetTools /> : <Navigate to="/login" />}
        />
        <Route
          path="experts"
          element={isAuthenticated ? <Experts /> : <Navigate to="/login" />}
        />
        <Route
          path="workshops"
          element={isAuthenticated ? <Workshops /> : <Navigate to="/login" />}
        />
        <Route path="premium" element={<Premium />} />
        <Route
          path="profile"
          element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
        />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

export default App;
