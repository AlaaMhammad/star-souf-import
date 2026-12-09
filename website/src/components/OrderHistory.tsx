import { Calendar, Clock, MapPin, ChevronLeft, Camera, Zap, Droplet, Wind, Construction, PaintBucket, CheckCircle, XCircle, AlertCircle, RotateCcw, Sparkles, Filter } from 'lucide-react';
import { Order } from '../App';
import { useState } from 'react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in-progress' | 'completed' | 'cancelled'>('all');

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'electrical': return Zap;
      case 'plumbing': return Droplet;
      case 'ac-issues': return Wind;
      case 'construction': return Construction;
      case 'paint-carpentry': return PaintBucket;
      default: return Camera;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'electrical': return 'أعطال الكهرباء';
      case 'plumbing': return 'أعطال السباكة';
      case 'ac-issues': return 'أعطال التكييف';
      case 'construction': return 'أعطال البناء والتشققات';
      case 'paint-carpentry': return 'الدهان والنجارة';
      default: return 'خدمة عامة';
    }
  };

  const getServiceGradient = (serviceType: string) => {
    switch (serviceType) {
      case 'electrical': return 'from-yellow-400 to-orange-500';
      case 'plumbing': return 'from-blue-400 to-cyan-500';
      case 'ac-issues': return 'from-sky-400 to-blue-600';
      case 'construction': return 'from-gray-400 to-slate-600';
      case 'paint-carpentry': return 'from-purple-400 to-pink-500';
      default: return 'from-[#EA580C] to-[#C2410C]';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          icon: Clock, 
          text: 'قيد الانتظار', 
          color: 'from-yellow-400 to-orange-500',
          bgColor: 'bg-yellow-500/20',
          textColor: 'text-yellow-400',
          borderColor: 'border-yellow-500/30'
        };
      case 'in-progress':
        return { 
          icon: AlertCircle, 
          text: 'جاري التنفيذ', 
          color: 'from-blue-400 to-purple-500',
          bgColor: 'bg-blue-500/20',
          textColor: 'text-blue-400',
          borderColor: 'border-blue-500/30'
        };
      case 'completed':
        return { 
          icon: CheckCircle, 
          text: 'مكتمل', 
          color: 'from-green-400 to-emerald-500',
          bgColor: 'bg-green-500/20',
          textColor: 'text-green-400',
          borderColor: 'border-green-500/30'
        };
      case 'cancelled':
        return { 
          icon: XCircle, 
          text: 'ملغي', 
          color: 'from-red-400 to-rose-500',
          bgColor: 'bg-red-500/20',
          textColor: 'text-red-400',
          borderColor: 'border-red-500/30'
        };
      default:
        return { 
          icon: Clock, 
          text: 'غير محدد', 
          color: 'from-gray-400 to-gray-500',
          bgColor: 'bg-gray-500/20',
          textColor: 'text-gray-400',
          borderColor: 'border-gray-500/30'
        };
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    'in-progress': orders.filter(o => o.status === 'in-progress').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div className="min-h-screen bg-[#111827] pb-24" dir="rtl">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-16 -left-32"></div>
        </div>

        <div className="relative z-10 px-6 pt-8 pb-8">
          {/* Title */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-2xl flex items-center justify-center shadow-2xl">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-white font-bold">حجوزاتي</h1>
              <p className="text-[#FACC15] text-sm">سجل البلاغات والطلبات</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FACC15] to-[#EA580C] rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-3xl text-white font-bold">{orders.length}</p>
                  <p className="text-xs text-white/60">إجمالي البلاغات</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-3xl text-white font-bold">{statusCounts.pending + statusCounts['in-progress']}</p>
                  <p className="text-xs text-white/60">قيد المعالجة</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-2 border border-white/10">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setFilterStatus('all')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  filterStatus === 'all'
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white shadow-lg'
                    : 'text-white/60 hover:text-white/90'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">الكل ({statusCounts.all})</span>
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  filterStatus === 'pending'
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'text-white/60 hover:text-white/90'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">انتظار ({statusCounts.pending})</span>
              </button>
              <button
                onClick={() => setFilterStatus('in-progress')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  filterStatus === 'in-progress'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-white/60 hover:text-white/90'
                }`}
              >
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">تنفيذ ({statusCounts['in-progress']})</span>
              </button>
              <button
                onClick={() => setFilterStatus('completed')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  filterStatus === 'completed'
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'text-white/60 hover:text-white/90'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">مكتمل ({statusCounts.completed})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6">
        {filteredOrders.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <Calendar className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl text-white font-bold mb-2">لا توجد حجوزات</h3>
            <p className="text-white/60 mb-6">لم تقم بحجز أي خدمة بعد</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const ServiceIcon = getServiceIcon(order.serviceType);
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <div
                  key={order.id}
                  className="bg-white/5 backdrop-blur-xl rounded-3xl p-5 border border-white/10 hover:border-white/20 transition-all group hover:scale-[1.01]"
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getServiceGradient(order.serviceType)} rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <ServiceIcon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg text-white font-bold mb-1">
                        {getServiceName(order.serviceType)}
                      </h3>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${statusInfo.bgColor} border ${statusInfo.borderColor}`}>
                        <StatusIcon className={`w-4 h-4 ${statusInfo.textColor}`} />
                        <span className={`text-sm font-medium ${statusInfo.textColor}`}>
                          {statusInfo.text}
                        </span>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-xl text-[#FACC15] font-bold">{order.price} ر.س</p>
                    </div>
                  </div>

                  {/* Details */}
                  {order.issueDescription && (
                    <div className="bg-white/5 rounded-2xl p-3 mb-3 border border-white/10">
                      <p className="text-sm text-white/80 leading-relaxed">
                        {order.issueDescription}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-4 h-4 text-[#FACC15]" />
                      <span className="text-white/70">{order.date}</span>
                      <Clock className="w-4 h-4 text-[#FACC15] mr-2" />
                      <span className="text-white/70">{order.time}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-[#FACC15] mt-0.5 flex-shrink-0" />
                      <span className="text-white/70">{order.address}</span>
                    </div>
                    {order.specialRequests && (
                      <div className="flex items-start gap-3 text-sm">
                        <Camera className="w-4 h-4 text-[#FACC15] mt-0.5 flex-shrink-0" />
                        <span className="text-white/70">{order.specialRequests}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  {order.status === 'completed' && (
                    <button
                      onClick={() => onReorder(order)}
                      className="w-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-3 rounded-2xl font-medium hover:shadow-xl hover:shadow-[#EA580C]/50 transition-all flex items-center justify-center gap-2 group"
                    >
                      <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
                      <span>إعادة الطلب</span>
                    </button>
                  )}
                  
                  {order.status === 'pending' && (
                    <div className="flex gap-2">
                      <button className="flex-1 bg-white/5 text-white py-3 rounded-2xl font-medium hover:bg-white/10 transition-all border border-white/10">
                        تعديل الموعد
                      </button>
                      <button className="flex-1 bg-red-500/20 text-red-400 py-3 rounded-2xl font-medium hover:bg-red-500/30 transition-all border border-red-500/30">
                        إلغاء
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
