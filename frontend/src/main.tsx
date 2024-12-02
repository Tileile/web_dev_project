import { createRoot } from 'react-dom/client'
import App from './app/App.tsx'
import './index.css'
import { AuthContextProvider } from './context/AuthContext';
import { NotificationProvider } from './context/MessageNotificationProvider.tsx';


createRoot(document.getElementById('root')!).render(
  //<StrictMode>
    <AuthContextProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </AuthContextProvider>
  //</StrictMode>,
)
