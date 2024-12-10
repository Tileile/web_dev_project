import { createRoot } from 'react-dom/client'
import App from './app/App.tsx'
import './index.css'
import { AuthContextProvider } from './context/AuthContext';
import { NotificationProvider } from './context/MessageNotificationProvider.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';


createRoot(document.getElementById('root')!).render(
  //<StrictMode>
  <ThemeProvider>
    <AuthContextProvider>
      <NotificationProvider>
          <App />
      </NotificationProvider>
    </AuthContextProvider>
  </ThemeProvider>
  //</StrictMode>,
)
