
import React, { useState } from 'react';
import { HeaderIcon } from './Icons';
import { User } from '../types';

interface LoginPanelProps {
  onLoginSuccess: (user: User) => void;
}

const LoginPanel: React.FC<LoginPanelProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
        setError('Lütfen tüm alanları doldurun.');
        return;
    }
    setLoading(true);

    // Simulate an API call
    setTimeout(() => {
      setLoading(false);
      if (email === 'kullanici@example.com' && password === 'parola123') {
        const loggedInUser: User = {
          name: 'Ahmet Yılmaz',
          email: 'kullanici@example.com',
          joinDate: '2023-01-15T10:00:00Z'
        };
        onLoginSuccess(loggedInUser);
      } else {
        setError('Geçersiz e-posta veya şifre.');
      }
    }, 1500);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-md mx-auto">
      <div className="flex flex-col items-center mb-6">
        <HeaderIcon />
        <h2 className="text-2xl font-bold mt-4 text-slate-800">Hesabınıza Giriş Yapın</h2>
        <p className="text-slate-500 text-sm mt-1">Hesaplamalarınızı yönetmek için giriş yapın.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            E-posta Adresi
          </label>
          <div className="mt-1">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
              placeholder="kullanici@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password"className="block text-sm font-medium text-slate-700">
            Şifre
          </label>
          <div className="mt-1">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
              placeholder="parola123"
            />
          </div>
        </div>
        
        {error && <p className="text-sm text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}

        <div className="flex items-center justify-between">
            <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                Şifrenizi mi unuttunuz?
                </a>
            </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400"
          >
            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          </button>
        </div>
      </form>
       <div className="text-center mt-6">
            <p className="text-sm text-slate-600">
                Hesabınız yok mu?{' '}
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                Yeni bir hesap oluşturun
                </a>
            </p>
        </div>
    </div>
  );
};

export default LoginPanel;
