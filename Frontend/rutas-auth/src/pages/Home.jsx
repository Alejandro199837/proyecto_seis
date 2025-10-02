// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const [libraryStats, setLibraryStats] = useState({
    totalBooks: 0,
    totalAuthors: 0,
    activeLoans: 0,
    totalUsers: 0,
    pendingReturns: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aquí se conectaría con la API para obtener los datos reales
    fetchLibraryStats();
    fetchRecentActivity();
  }, []);

  const fetchLibraryStats = async () => {
    try {
      // Ejemplo de llamada a la API - reemplazar con tu endpoint real
      const response = await fetch('http://localhost:5000/api/dashboard/stats');
      const data = await response.json();
      setLibraryStats(data);
    } catch (error) {
      console.error('Error fetching library stats:', error);
    }
  };

  const fetchRecentActivity = async () => {
    try {
      // Ejemplo de llamada a la API - reemplazar con tu endpoint real
      const response = await fetch('http://localhost:5000/api/dashboard/activity');
      const data = await response.json();
      setRecentActivity(data);
    } catch (error) {
      console.error('Error fetching recent activity:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading-spinner">Cargando información del sistema...</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>El Rincón de la Literatura</h1>
            <p className="hero-subtitle">
             Te invitamos a explorar todos los recursos que ofrecemos y a aprovechar al máximo tu experiencia en nuestra biblioteca. 
             ¡Estamos aquí para ayudarte a alcanzar tus metas académicas!
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">{libraryStats.totalBooks}</span>
                <span className="stat-label">Libros Registrados</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{libraryStats.totalAuthors}</span>
                <span className="stat-label">Autores Activos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{libraryStats.activeLoans}</span>
                <span className="stat-label">Préstamos Activos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions-section">
        <div className="container">
          <h2>Acciones Rápidas</h2>
          <div className="actions-grid">
            <div className="action-card">
              <div className="action-icon">📚</div>
              <h3>Gestionar Libros</h3>
              <p>Agregar, editar y organizar el catálogo bibliográfico</p>
              <button className="btn btn-primary">Acceder</button>
            </div>
            <div className="action-card">
              <div className="action-icon">✍️</div>
              <h3>Administrar Autores</h3>
              <p>Gestionar información de autores y sus obras</p>
              <button className="btn btn-primary">Gestionar</button>
            </div>
            <div className="action-card">
              <div className="action-icon">📋</div>
              <h3>Control de Préstamos</h3>
              <p>Seguimiento de préstamos y devoluciones</p>
              <button className="btn btn-primary">Ver Préstamos</button>
            </div>
            <div className="action-card">
              <div className="action-icon">📊</div>
              <h3>Reportes</h3>
              <p>Generar reportes estadísticos y métricas</p>
              <button className="btn btn-primary">Generar</button>
            </div>
          </div>
        </div>
      </section>

      {/* Library Stats */}
      <section className="stats-section">
        <div className="container">
          <h2>Estado de la Biblioteca</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <h3>Inventario</h3>
                <span className="stat-trend positive">+12%</span>
              </div>
              <div className="stat-content">
                <span className="stat-main">{libraryStats.totalBooks}</span>
                <span className="stat-desc">Libros en catálogo</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <h3>Préstamos</h3>
                <span className="stat-trend positive">+5%</span>
              </div>
              <div className="stat-content">
                <span className="stat-main">{libraryStats.activeLoans}</span>
                <span className="stat-desc">Préstamos activos</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <h3>Devoluciones</h3>
                <span className="stat-trend negative">-2%</span>
              </div>
              <div className="stat-content">
                <span className="stat-main">{libraryStats.pendingReturns}</span>
                <span className="stat-desc">Pendientes esta semana</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <h3>Usuarios</h3>
                <span className="stat-trend positive">+8%</span>
              </div>
              <div className="stat-content">
                <span className="stat-main">{libraryStats.totalUsers}</span>
                <span className="stat-desc">Usuarios registrados</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="activity-section">
        <div className="container">
          <h2>Actividad Reciente</h2>
          <div className="activity-list">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <p>{activity.description}</p>
                    <span className="activity-time">{activity.timestamp}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                No hay actividad reciente para mostrar
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}