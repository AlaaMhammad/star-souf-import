import { RouterProvider } from 'react-router';
import { router } from './routes';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  document.title = 'STAR SOUF IMPORT - مصمم البطاقات الفوري 🪪';
  
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🪪</text></svg>";
  document.head.appendChild(link);
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

export default function App() {
  return <RouterProvider router={router} />;
}
