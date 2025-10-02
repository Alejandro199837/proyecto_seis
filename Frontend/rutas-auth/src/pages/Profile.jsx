// src/pages/Profile.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserStats();
    }
  }, [user]);

  const fetchUserStats = () => {
    try {
      // Simular datos de estadísticas desde localStorage (como en el Dashboard)
      const stats = JSON.parse(localStorage.getItem(`userStats_${user?.id}`)) || {
        loginCount: 1,
        lastLogin: new Date().toISOString(),
        accountAge: Math.floor((new Date() - new Date(user?.createdAt)) / (1000 * 60 * 60 * 24)),
        booksManaged: 0,
        loansProcessed: 0,
        authorsRegistered: 0,
        reportsGenerated: 0
      };
      
      setUserStats(stats);
    } catch (error) {
      console.error('Error fetching user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calcular días desde el registro
  const getAccountAge = () => {
    if (!user?.createdAt) return 0;
    const created = new Date(user.createdAt);
    const today = new Date();
    return Math.floor((today - created) / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="loading-spinner">Cargando perfil...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>Mi Perfil</h1>
          <p>Información de tu cuenta y actividad</p>
        </div>
        
        <div className="profile-content">
          {/* Información Básica */}
          <div className="profile-section">
            <h2>Información Básica</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="username">Nombre de usuario</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={user?.username || ''}
                  className="form-input"
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={user?.email || ''}
                  className="form-input"
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="memberSince">Miembro desde</label>
                <input
                  type="text"
                  id="memberSince"
                  name="memberSince"
                  value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString('es-ES') : ''}
                  className="form-input"
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="accountAge">Tiempo como usuario</label>
                <input
                  type="text"
                  id="accountAge"
                  name="accountAge"
                  value={`${getAccountAge()} días`}
                  className="form-input"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Estadísticas de Actividad */}
          <div className="profile-section">
            <h2>Estadísticas de Actividad</h2>
            <div className="stats-grid">
              <div className="personal-stat">
                <span className="stat-value">{userStats?.loginCount || 1}</span>
                <span className="stat-label">Accesos al sistema</span>
              </div>
              <div className="personal-stat">
                <span className="stat-value">{userStats?.booksManaged || 0}</span>
                <span className="stat-label">Libros Gestionados</span>
              </div>
              <div className="personal-stat">
                <span className="stat-value">{userStats?.loansProcessed || 0}</span>
                <span className="stat-label">Préstamos Procesados</span>
              </div>
              <div className="personal-stat">
                <span className="stat-value">{userStats?.authorsRegistered || 0}</span>
                <span className="stat-label">Autores Registrados</span>
              </div>
              <div className="personal-stat">
                <span className="stat-value">{userStats?.reportsGenerated || 0}</span>
                <span className="stat-label">Reportes Generados</span>
              </div>
            </div>
          </div>

          {/* Información de Sesión */}
          <div className="profile-section">
            <h2>Información de Sesión</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="lastLogin">Último acceso</label>
                <input
                  type="text"
                  id="lastLogin"
                  name="lastLogin"
                  value={userStats?.lastLogin ? new Date(userStats.lastLogin).toLocaleString('es-ES') : 'Primer acceso'}
                  className="form-input"
                  readOnly
                />
              </div>

              <div className="form-group">
                <label htmlFor="userId">ID de Usuario</label>
                <input
                  type="text"
                  id="userId"
                  name="userId"
                  value={user?.id || 'No disponible'}
                  className="form-input"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Estado de la Cuenta */}
          <div className="profile-section">
            <h2>Estado de la Cuenta</h2>
            <div className="account-status">
              <div className="status-item">
                <span className="status-label">Estado:</span>
                <span className="status-value active">Activa</span>
              </div>
              <div className="status-item">
                <span className="status-label">Verificación de email:</span>
                <span className="status-value verified">Verificado</span>
              </div>
              <div className="status-item">
                <span className="status-label">Nivel de usuario:</span>
                <span className="status-value">Estándar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}