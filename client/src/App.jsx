import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Payments from './pages/Payments'
import History from './pages/History'
import Advisor from './pages/Advisor'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Onboarding from './pages/Onboarding'
import Profile from './pages/Profile'
import QRScanner from './components/QRScanner'
import { authService, transactionService } from './api'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'signup'
  const [activePage, setActivePage] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [showScanner, setShowScanner] = useState(false);
  
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [scannedData, setScannedData] = useState(null);

  // Check for existing session
  React.useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await authService.getProfile();
          setUser(response.data);
          setIsAuthenticated(true);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  // Fetch transactions when authenticated
  React.useEffect(() => {
    if (isAuthenticated && user?.hasCompletedOnboarding) {
      const fetchTransactions = async () => {
        try {
          const response = await transactionService.getAll();
          setTransactions(response.data);
        } catch (err) {
          console.error("Failed to fetch transactions:", err.message);
        }
      };
      fetchTransactions();
    }
  }, [isAuthenticated, user?.hasCompletedOnboarding]);
  
  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
    setTransactions([]);
    setAuthView('login');
  };

  const handleOnboardingComplete = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleQRScan = (data) => {
    // Navigate to payments and pre-fill if data is valid
    console.log("Scanned data:", data);
    setScannedData(data);
    setActivePage('payments');
    setShowScanner(false);
  };

  const handlePageChange = (pageId) => {
    if (pageId !== 'payments') {
      setScannedData(null); // Clear scanned data when moving away from payments
    }
    setActivePage(pageId);
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (authView === 'login') {
      return <Login onLogin={handleLogin} navigateToSignup={() => setAuthView('signup')} />;
    } else {
      return <Signup onSignup={handleSignup} navigateToLogin={() => setAuthView('login')} />;
    }
  }

  // Show onboarding if not completed
  if (user && !user.hasCompletedOnboarding) {
    return <Onboarding user={user} onComplete={handleOnboardingComplete} />;
  }

  const renderPage = () => {
    switch(activePage) {
      case 'dashboard': return <Dashboard user={user} transactions={transactions} />;
      case 'payments': return <Payments setTransactions={setTransactions} user={user} setUser={setUser} scannedData={scannedData} />;
      case 'history': return <History transactions={transactions} user={user} />;
      case 'advisor': return <Advisor user={user} transactions={transactions} />;
      case 'profile': return <Profile user={user} setUser={setUser} />;
      case 'scan': 
        if (!showScanner) setShowScanner(true);
        return <Dashboard user={user} transactions={transactions} />;
      default: return <Dashboard user={user} transactions={transactions} />;
    }
  };

  return (
    <div className="layout">
      {showScanner && <QRScanner onScan={handleQRScan} onClose={() => setShowScanner(false)} />}
      <Sidebar activePage={activePage} setActivePage={handlePageChange} user={user} onLogout={handleLogout} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
