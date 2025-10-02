// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userStats, setUserStats] = useState({
    loginCount: 0,
    lastLogin: null,
    accountAge: 0
  });

  useEffect(() => {
    // Actualizar la hora cada segundo
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simular carga de estadísticas del usuario
    const loadUserStats = () => {
      const stats = JSON.parse(localStorage.getItem(`userStats_${user?.id}`)) || {
        loginCount: 1,
        lastLogin: new Date().toISOString(),
        accountAge: Math.floor((new Date() - new Date(user?.createdAt)) / (1000 * 60 * 60 * 24))
      };
      
      // Incrementar contador de logins
      stats.loginCount += 1;
      stats.lastLogin = new Date().toISOString();
      
      localStorage.setItem(`userStats_${user?.id}`, JSON.stringify(stats));
      setUserStats(stats);
    };

    if (user?.id) {
      loadUserStats();
    }

    return () => clearInterval(timer);
  }, [user?.id, user?.createdAt]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleSettings = () => {
    navigate("/configuracion");
  };

  // Calcular días desde el registro
  const getAccountAge = () => {
    if (!user?.createdAt) return 0;
    const created = new Date(user.createdAt);
    const today = new Date();
    return Math.floor((today - created) / (1000 * 60 * 60 * 24));
  };

  // Obtener saludo según la hora del día
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "¡Buenos días!";
    if (hour < 18) return "¡Buenas tardes!";
    return "¡Buenas noches!";
  };

  // Verificar si es un usuario nuevo (menos de 7 días)
  const isNewUser = getAccountAge() < 7;

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="auth-title">Dashboard</h1>
        <p className="auth-subtitle">{getGreeting()} Panel principal de la aplicación</p>
        <div className="current-time">
          {currentTime.toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })} - {currentTime.toLocaleTimeString()}
        </div>
      </div>
      
      <div className="dashboard-card">
        <h2>Información del usuario</h2>
        <div className="user-info-grid">
          <div className="info-item">
            <span className="info-label">Usuario:</span>
            <span className="info-value">{user?.username}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Miembro desde:</span>
            <span className="info-value">{new Date(user?.createdAt).toLocaleDateString('es-ES')}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Tiempo como usuario:</span>
            <span className="info-value">{getAccountAge()} días</span>
          </div>
          <div className="info-item">
            <span className="info-label">Número de accesos:</span>
            <span className="info-value">{userStats.loginCount}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Último acceso:</span>
            <span className="info-value">
              {userStats.lastLogin ? new Date(userStats.lastLogin).toLocaleString('es-ES') : 'Primer acceso'}
            </span>
          </div>
        </div>

        {isNewUser && (
          <div className="welcome-banner">
            <h3>🎉 ¡Bienvenido nuevo usuario!</h3>
            <p>Tu cuenta fue creada hace {getAccountAge()} días. Explora todas las funciones disponibles.</p>
          </div>
        )}
      </div>

      <div className="dashboard-card">
        <h2>Actividad reciente</h2>
        <div className="recent-activity">
          {userStats.loginCount > 1 ? (
            <div className="activity-item">
              <span className="activity-icon">📊</span>
              <span>Has accedido {userStats.loginCount} veces a la plataforma</span>
            </div>
          ) : (
            <div className="activity-item">
              <span className="activity-icon">👋</span>
              <span>Esta es tu primera vez en la plataforma</span>
            </div>
          )}
          
          <div className="activity-item">
            <span className="activity-icon">⏰</span>
            <span>Sesión iniciada hoy a las {currentTime.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Acciones rápidas</h2>
        <div className="dashboard-buttons">
          <button onClick={handleProfile} className="btn btn-primary">
            👤 Mi perfil
          </button>
          <button onClick={handleLogout} className="btn btn-secondary">
            🚪 Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;