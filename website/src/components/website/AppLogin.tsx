import { useState, useEffect } from 'react';
import { Home, CreditCard, User, FolderOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { LoginScreen } from '../LoginScreen';
import { ForgotPassword } from '../ForgotPassword';
import { CardTypeSelection, CardType } from '../CardTypeSelection';
import { CardDesignForm, CardDesignData } from '../CardDesignForm';
import { CardPreview } from '../CardPreview';
import { CardHistory } from '../CardHistory';
import { Profile } from '../Profile';
import { SignUp } from '../SignUp';
import { AccountInfo } from '../AccountInfo';
import { Help } from '../Help';
import { Privacy } from '../Privacy';
import { HomeScreen } from '../HomeScreen';
import { Terms } from '../Terms';
import { DeleteAccountModal } from '../DeleteAccountModal';

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultCardsData: CardDesignData[] = [
  {
    id: '1',
    date: '2026-02-11',
    status: 'completed',
    cardType: 'classic',
    designInfo: {
      title: 'STAR SOUF IMPORT',
      subtitle: 'شركة استيراد وتصدير',
      mainText: 'نحن نقدم أفضل الحلول اللوجستية والخدمات التجارية المتكاملة',
      backgroundColor: '#8a850b',
      textColor: '#ffffff',
      fontStyle: 'modern'
    },
    contactInfo: {
      name: 'أحمد محمد',
      phone: '+966 50 123 4567',
      email: 'info@starsoufimport.shop',
      website: 'starsoufimport.shop'
    }
  },
  {
    id: '2',
    date: '2026-02-10',
    status: 'in-progress',
    cardType: 'corporate',
    designInfo: {
      title: 'STAR SOUF IMPORT',
      subtitle: 'قسم المبيعات',
      mainText: 'خدمات لوجستية احترافية ومتكاملة',
      backgroundColor: '#1e40af',
      textColor: '#ffffff',
      fontStyle: 'elegant'
    },
    contactInfo: {
      name: 'محمد أحمد',
      phone: '+966 55 999 8888',
      email: 'sales@starsoufimport.shop'
    }
  },
  {
    id: '3',
    date: '2026-02-09',
    status: 'pending',
    cardType: 'employee-id',
    designInfo: {
      title: 'بطاقة موظف',
      subtitle: 'STAR SOUF IMPORT',
      mainText: 'بطاقة تعريفية رسمية للموظفين',
      backgroundColor: '#059669',
      textColor: '#ffffff',
      fontStyle: 'classic'
    },
    contactInfo: {
      name: 'خالد علي',
      phone: '+966 50 777 6666',
      email: 'khaled@starsoufimport.shop'
    }
  }
];

const DEMO_EMAIL = 'demo@starsoufimport.shop';

export function AppLogin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'card-types' | 'design' | 'preview' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [user, setUser] = useState<User | null>(null);
  const [cardsData, setCardsData] = useState<CardDesignData[]>([]);
  const [currentCard, setCurrentCard] = useState<CardDesignData | null>(null);
  const [selectedCardType, setSelectedCardType] = useState<CardType | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('cardDesignerUser');
    const savedCardsData = localStorage.getItem('cardsData');
    
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (typeof parsedUser === 'string') {
          const newUser: User = {
            name: parsedUser.split('@')[0],
            email: parsedUser,
            photoURL: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
          };
          setUser(newUser);
          localStorage.setItem('cardDesignerUser', JSON.stringify(newUser));
        } else {
          setUser(parsedUser);
        }
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error loading user:', error);
      }
    }

    if (savedCardsData) {
      try {
        setCardsData(JSON.parse(savedCardsData));
      } catch (error) {
        console.error('Error loading cards data:', error);
        setCardsData(defaultCardsData);
      }
    } else {
      setCardsData(defaultCardsData);
    }
  }, []);

  useEffect(() => {
    if (cardsData.length > 0) {
      localStorage.setItem('cardsData', JSON.stringify(cardsData));
    }
  }, [cardsData]);

  const handleLogin = (email: string, password: string) => {
    const newUser: User = {
      name: email === DEMO_EMAIL ? 'مستخدم تجريبي' : email.split('@')[0],
      email: email,
      photoURL: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
    };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('cardDesignerUser', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const handleSignUp = (newUser: User) => {
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('cardDesignerUser', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentScreen('home');
    localStorage.removeItem('cardDesignerUser');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    setIsLoggedIn(false);
    setUser(null);
    setCardsData([]);
    setCurrentScreen('home');
    localStorage.removeItem('cardDesignerUser');
    localStorage.removeItem('cardsData');
  };

  const handleDesignCard = () => {
    setSelectedCardType(null);
    setCurrentCard(null);
    setCurrentScreen('card-types');
  };

  const handleSelectCardType = (cardType: CardType) => {
    setSelectedCardType(cardType);
    setCurrentScreen('design');
  };

  const handleSubmitDesign = (data: CardDesignData) => {
    const newCard: CardDesignData = {
      ...data,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setCardsData([newCard, ...cardsData]);
    setCurrentCard(newCard);
    setCurrentScreen('preview');
  };

  const handleViewCard = (card: CardDesignData) => {
    setCurrentCard(card);
    setCurrentScreen('preview');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('cardDesignerUser', JSON.stringify(updatedUser));
  };

  const navigateToScreen = (screen: typeof currentScreen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    if (currentScreen === 'signup') {
      return (
        <SignUp
          onSignUp={handleSignUp}
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => navigateToScreen('privacy')}
          onTerms={() => navigateToScreen('terms')}
        />
      );
    }
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    return (
      <div className="relative">
        {/* Back to Website Button */}
        <div className="fixed top-4 left-4 z-50">
          <Link
            to="/"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-xl hover:bg-white/20 transition-all group"
          >
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <span className="text-sm font-medium">رجوع للموقع</span>
          </Link>
        </div>

        <LoginScreen
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => navigateToScreen('privacy')}
          onTerms={() => navigateToScreen('terms')}
        />
      </div>
    );
  }

  if (!user) return null;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            userName={user.name}
            onDesignCard={handleDesignCard}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            cardsData={cardsData}
          />
        );
      case 'card-types':
        return (
          <CardTypeSelection
            onBack={() => setCurrentScreen('home')}
            onSelectCardType={handleSelectCardType}
          />
        );
      case 'design':
        return selectedCardType ? (
          <CardDesignForm
            onBack={() => setCurrentScreen('card-types')}
            onSubmit={handleSubmitDesign}
            cardType={selectedCardType}
          />
        ) : null;
      case 'preview':
        return currentCard ? (
          <CardPreview
            onBack={() => setCurrentScreen('history')}
            card={currentCard}
          />
        ) : null;
      case 'history':
        return (
          <CardHistory
            onBack={() => setCurrentScreen('home')}
            cards={cardsData}
            onViewCard={handleViewCard}
          />
        );
      case 'profile':
        return (
          <Profile
            user={user}
            onLogout={handleLogout}
            onDeleteAccount={() => setShowDeleteModal(true)}
            onAccountInfo={() => navigateToScreen('account-info')}
            onHelp={() => navigateToScreen('help')}
            onPrivacy={() => navigateToScreen('privacy')}
            onTerms={() => navigateToScreen('terms')}
          />
        );
      case 'account-info':
        return (
          <AccountInfo
            user={user}
            onBack={() => setCurrentScreen('profile')}
            onUpdateUser={handleUpdateUser}
          />
        );
      case 'help':
        return <Help onBack={() => setCurrentScreen('profile')} />;
      case 'privacy':
        return <Privacy onBack={() => setCurrentScreen('profile')} />;
      case 'terms':
        return <Terms onBack={() => setCurrentScreen('profile')} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {/* Back to Website Button - Logged In */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          to="/"
          className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-xl hover:bg-white/20 transition-all group"
        >
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          <span className="text-sm font-medium">رجوع للموقع</span>
        </Link>
      </div>

      {renderScreen()}
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent pb-safe z-40" dir="rtl">
        <div className="max-w-md mx-auto px-4 pb-4">
          <div className="bg-gradient-to-r from-[#8a850b] via-[#6a650b] to-[#8a850b] rounded-3xl p-2 shadow-2xl border-2 border-[#f0e813]/20">
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => setCurrentScreen('home')}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all ${
                  currentScreen === 'home'
                    ? 'bg-[#f0e813] text-[#0a0a0a]'
                    : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <Home className="w-6 h-6" />
                <span className="text-xs font-medium">الرئيسية</span>
              </button>
              
              <button
                onClick={handleDesignCard}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all ${
                  currentScreen === 'card-types' || currentScreen === 'design'
                    ? 'bg-[#f0e813] text-[#0a0a0a]'
                    : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-xs font-medium">تصميم</span>
              </button>

              <button
                onClick={() => setCurrentScreen('history')}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all ${
                  currentScreen === 'history'
                    ? 'bg-[#f0e813] text-[#0a0a0a]'
                    : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <FolderOpen className="w-6 h-6" />
                <span className="text-xs font-medium">بطاقاتي</span>
              </button>

              <button
                onClick={() => setCurrentScreen('profile')}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all ${
                  currentScreen === 'profile'
                    ? 'bg-[#f0e813] text-[#0a0a0a]'
                    : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <User className="w-6 h-6" />
                <span className="text-xs font-medium">حسابي</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
