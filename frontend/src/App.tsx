import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LoginPage } from './pages/LoginPage';
import { CatalogosPage } from './pages/CatalogosPage';
import { AuditoriaPage } from './pages/AuditoriaPage';
import { TurnosPage } from './pages/TurnosPage';
import { SapPage } from './pages/SapPage';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [usuario, setUsuario] = useState('Administrador RECOPE');
  const [currentTab, setCurrentTab] = useState('catalogos');

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLoginSuccess={(usr) => {
          setUsuario(usr);
          setIsAuthenticated(true);
        }}
      />
    );
  }

  const getTitle = () => {
    switch (currentTab) {
      case 'catalogos':
        return 'Mantenimiento de Catálogos Operativos';
      case 'auditoria':
        return 'Centro de Auditoría del Sistema';
      case 'turnos':
        return 'Gestión de Turnos y Equipos';
      case 'sap':
        return 'Integración SAP - Panel de APIs';
      default:
        return 'Despacho RECOPE';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onLogout={() => setIsAuthenticated(false)}
      />

      <div className="flex-1">
        <Header title={getTitle()} usuario={usuario} />

        <main className="ml-64 p-6 max-w-7xl">
          {currentTab === 'catalogos' && <CatalogosPage />}
          {currentTab === 'auditoria' && <AuditoriaPage />}
          {currentTab === 'turnos' && <TurnosPage />}
          {currentTab === 'sap' && <SapPage />}
        </main>
      </div>
    </div>
  );
}

export default App;
