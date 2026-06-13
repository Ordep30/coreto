import React, { useEffect } from 'react';
import { initDB } from './src/database/db';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  // Inicializa o banco de dados quando o app abre
  useEffect(() => {
    initDB();
  }, []);

  return <AppNavigator />;
}
