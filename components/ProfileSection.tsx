
import React from 'react';
import { User } from '../types';

interface ProfileSectionProps {
  user: User;
  onLogout: () => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ user, onLogout }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
      <div className="flex items-center space-x-6 mb-8">
        <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-800">{user.name}</h2>
          <p className="text-slate-500">{user.email}</p>
          <p className="text-sm text-slate-400 mt-1">Üyelik Tarihi: {new Date(user.joinDate).toLocaleDateString('tr-TR')}</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-700 mb-4 border-b pb-2">Panelim</h3>
          <div className="p-6 bg-slate-50 rounded-lg text-center">
            <p className="text-slate-600">Kaydedilmiş hesaplamalarınız burada görünecektir.</p>
            <button className="mt-4 bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors">
              Hesaplamalarıma Göz At
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-700 mb-4 border-b pb-2">Hesap Ayarları</h3>
          <div className="flex justify-end">
            <button
              onClick={onLogout}
              className="bg-red-600 text-white font-bold py-2 px-6 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
