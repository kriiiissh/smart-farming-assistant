import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Chat from './components/Chat';
import Weather from './components/Weather';
import Market from './components/Market';
import Records from './components/Records';
import Settings from './components/Settings';
import LoadingOverlay from './components/LoadingOverlay';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  // Authentication state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // API Configuration
  const [config, setConfig] = useState({
    geminiApiKey: '',
    weatherApiKey: '',
    location: { lat: null, lon: null, city: '' }
  });

  // Selected location for chatbot (can be different from GPS location)
  const [selectedLocation, setSelectedLocation] = useState(null);

  const loadApiKeys = useCallback(() => {
    const storedKeys = localStorage.getItem('apiKeys');
    if (storedKeys) {
      const keys = JSON.parse(storedKeys);
      setConfig(prev => ({
        ...prev,
        geminiApiKey: keys.gemini || '',
        weatherApiKey: keys.weather || ''
      }));
    }
  }, []);

  // Check authentication status on app load
  const checkAuthStatus = useCallback(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        // Clear invalid data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
      }
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    loadApiKeys();
    getUserLocation();
    checkAuthStatus();
  }, [loadApiKeys, checkAuthStatus]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setConfig(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lon: position.coords.longitude,
              city: 'Current Location'
            }
          }));
        },
        () => {
          setConfig(prev => ({
            ...prev,
            location: {
              lat: 28.6139,
              lon: 77.2090,
              city: 'New Delhi'
            }
          }));
        }
      );
    }
  };

  const updateApiKeys = (keys) => {
    setConfig(prev => ({ ...prev, ...keys }));
    const currentKeys = JSON.parse(localStorage.getItem('apiKeys') || '{}');
    const updatedKeys = { ...currentKeys, ...keys };
    localStorage.setItem('apiKeys', JSON.stringify(updatedKeys));
  };

  const handleLocationChange = (newLocation) => {
    setSelectedLocation(newLocation);
  };

  // Authentication handlers
  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setActiveTab('records');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setActiveTab('home');
  };

  const handleRegisterSuccess = () => {
    setActiveTab('login');
  };

  // Expose global functions for API keys
  useEffect(() => {
    window.setGeminiKey = (key) => {
      updateApiKeys({ geminiApiKey: key });
    };

    window.setWeatherKey = (key) => {
      updateApiKeys({ weatherApiKey: key });
    };

    return () => {
      delete window.setGeminiKey;
      delete window.setWeatherKey;
    };
  }, []);

  // 🔹 Unified tab renderer (with auth pages)
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <Home onTabChange={setActiveTab} />;
      case 'chat':
        return <Chat config={config} selectedLocation={selectedLocation} setIsLoading={setIsLoading} />;
      case 'weather':
        return <Weather config={config} onLocationChange={handleLocationChange} />;
      case 'market':
        return <Market />;
      case 'records':
        return <Records />;
      case 'settings':
        return <Settings config={config} />;
      case 'register':
        return <RegisterForm onRegister={handleRegisterSuccess} />;
      case 'login':
        return <LoginForm onLogin={handleLogin} />;
      default:
        return <Home onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="app">
      <Navbar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {renderActiveTab()}
      </main>
      {isLoading && <LoadingOverlay />}
    </div>
  );
}

export default App;
