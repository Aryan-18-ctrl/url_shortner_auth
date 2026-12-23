import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoute from './Routes/AppRoute.jsx';
import { Toaster } from 'react-hot-toast';
import { AuthContextProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

createRoot(document.getElementById('root')).render(
<ThemeProvider>
  <AuthContextProvider>
      <AppRoute />
  <Toaster position='top-right'/>
  </AuthContextProvider>
</ThemeProvider>
);


  
 
