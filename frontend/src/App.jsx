import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import AppRouter from './router';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRouter />
        <Toaster
          position="top-right"
          toastOptions={{
            className: '!bg-slate-800 !text-slate-200 !border !border-slate-700',
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
