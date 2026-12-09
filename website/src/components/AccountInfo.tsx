import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#8a850b] via-[#6a650b] to-[#8a850b] text-white p-6 rounded-b-3xl shadow-2xl">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#f0e813] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-md mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-[#f0e813] hover:text-white flex items-center gap-2 transition-colors font-medium group"
          >
            <ChevronRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#f0e813] to-[#d0c813] rounded-xl flex items-center justify-center shadow-lg">
              <UserIcon className="w-6 h-6 text-[#0a0a0a]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">معلومات الحساب</h1>
              <p className="text-[#f0e813] text-sm font-medium">تعديل بياناتك الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md mx-auto px-4 -mt-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-3">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#8a850b] to-[#f0e813] rounded-full blur-2xl opacity-50"></div>
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="relative w-24 h-24 rounded-full border-4 border-[#f0e813] shadow-2xl object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iNjQiIGZpbGw9InVybCgjZ3JhZGllbnQpIi8+CjxjaXJjbGUgY3g9IjY0IiBjeT0iNDgiIHI9IjI0IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ii8+CjxwYXRoIGQ9Ik0yNCA5NkMyNCA3OS40MzE1IDM3LjQzMTUgNjYgNTQgNjZINzRDOTAuNTY4NSA2NiAxMDQgNzkuNDMxNSAxMDQgOTZWMTI4SDI0Vjk2WiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOCIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMTI4IiB5Mj0iMTI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM4YTg1MGIiLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjBlODEzIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+';
                }}
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-[#8a850b] to-[#f0e813] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform border-2 border-[#0a0a0a]"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <p className="text-sm text-white/60">انقر لتغيير الصورة</p>
          </div>

          {/* Image Picker */}
          {showImagePicker && (
            <div className="mb-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-[#8a850b]/30">
              <h3 className="text-sm text-white mb-3 font-medium">اختر صورة:</h3>
              <div className="grid grid-cols-4 gap-3">
                {avatarOptions.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(url)}
                    className={`relative rounded-full overflow-hidden hover:ring-4 hover:ring-[#f0e813] transition-all ${
                      formData.photoURL === url ? 'ring-4 ring-[#8a850b]' : ''
                    }`}
                  >
                    <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Name Input */}
          <div className="mb-5">
            <label className="block text-sm text-white/80 mb-2 font-medium">الاسم الكامل</label>
            <div className="relative">
              <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] focus:bg-white/10 transition-all text-white placeholder-white/40"
                placeholder="الاسم الكامل"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-5">
            <label className="block text-sm text-white/80 mb-2 font-medium">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] focus:bg-white/10 transition-all text-white placeholder-white/40"
                placeholder="example@starsoufimport.shop"
              />
            </div>
          </div>

          {/* Phone Input (Optional) */}
          <div className="mb-5">
            <label className="block text-sm text-white/80 mb-2 font-medium">رقم الجوال (اختياري)</label>
            <div className="relative">
              <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pr-11 pl-4 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:border-[#8a850b] focus:bg-white/10 transition-all text-white placeholder-white/40"
                placeholder="+966 5X XXX XXXX"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-[#8a850b] to-[#6a650b] text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-[#8a850b]/50 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            <span>حفظ التغييرات</span>
          </button>
        </div>

        {/* Security Info */}
        <div className="mt-6 bg-gradient-to-br from-[#8a850b]/20 to-[#f0e813]/20 backdrop-blur-md rounded-3xl p-5 border border-[#8a850b]/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#f0e813] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Shield className="w-5 h-5 text-[#0a0a0a]" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-1">أمان البيانات</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                جميع بياناتك محفوظة بكل أمان ومشفرة. نحن نحترم خصوصيتك ولا نشارك معلوماتك مع أي طرف ثالث.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}