import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Zap, Droplet, Wind, Construction, PaintBucket, Camera, Calendar, Clock, Check, ChevronRight, MapPin } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    issueDescription: '',
    urgency: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'electrical' ? 'أعطال الكهرباء' : 
    serviceType === 'plumbing' ? 'أعطال السباكة' : 
    serviceType === 'ac-issues' ? 'أعطال التكييف' :
    serviceType === 'construction' ? 'أعطال البناء والتشققات' :
    'الدهان والنجارة';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'electrical':
        return <Zap className="w-8 h-8 text-white" />;
      case 'plumbing':
        return <Droplet className="w-8 h-8 text-white" />;
      case 'ac-issues':
        return <Wind className="w-8 h-8 text-white" />;
      case 'construction':
        return <Construction className="w-8 h-8 text-white" />;
      case 'paint-carpentry':
        return <PaintBucket className="w-8 h-8 text-white" />;
    }
  };

  const urgencyLevels = ['عادي', 'متوسط', 'عاجل'];

  const basePrice = 
    serviceType === 'electrical' ? 200 :
    serviceType === 'plumbing' ? 150 :
    serviceType === 'ac-issues' ? 250 :
    serviceType === 'construction' ? 300 :
    200;

  useEffect(() => {
    let price = basePrice;
    
    const urgencyMultiplier = 
      formData.urgency === 'متوسط' ? 1.3 : 
      formData.urgency === 'عاجل' ? 1.6 : 
      1;
    
    price = price * urgencyMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.urgency, basePrice]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.urgency !== '' && formData.issueDescription !== '';
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `بلاغ ${serviceName}`,
        issueDescription: formData.issueDescription,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] pb-24" dir="rtl">
      {/* Header */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-[#EA580C] rounded-full blur-3xl opacity-20 -top-32 -right-32 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#FACC15] rounded-full blur-3xl opacity-20 top-16 -left-32"></div>
        </div>
        
        <div className="relative z-10 px-6 pt-8 pb-12">
          <button
            onClick={onCancel}
            className="mb-6 text-[#FACC15] hover:text-white flex items-center gap-2 transition-colors font-medium"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#EA580C] to-[#FACC15] rounded-3xl flex items-center justify-center shadow-2xl">
              {getServiceIcon()}
            </div>
            <div>
              <h1 className="text-3xl text-white font-bold mb-1">{serviceName}</h1>
              <p className="text-[#FACC15] text-sm font-medium flex items-center gap-2">
                <Camera className="w-4 h-4" />
                <span>توثيق العطل بالصور</span>
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex-1">
                  <div className={`h-2 rounded-full transition-all duration-300 ${
                    step <= currentStep 
                      ? 'bg-gradient-to-r from-[#FACC15] to-[#EA580C]' 
                      : 'bg-white/10'
                  }`}></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-white/60">
              <span className={currentStep === 1 ? 'text-[#FACC15] font-bold' : ''}>وصف العطل</span>
              <span className={currentStep === 2 ? 'text-[#FACC15] font-bold' : ''}>الموعد</span>
              <span className={currentStep === 3 ? 'text-[#FACC15] font-bold' : ''}>الموقع</span>
              <span className={currentStep === 4 ? 'text-[#FACC15] font-bold' : ''}>تأكيد</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl">
          {/* Step 1: Issue Description */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Camera className="w-6 h-6 text-[#FACC15]" />
                  وصف العطل
                </h2>

                {/* Urgency Level */}
                <div className="mb-5">
                  <label className="block text-sm text-white/80 mb-3">درجة الأولوية</label>
                  <div className="grid grid-cols-3 gap-3">
                    {urgencyLevels.map((urgency) => (
                      <button
                        key={urgency}
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency })}
                        className={`p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                          formData.urgency === urgency
                            ? 'border-[#FACC15] bg-[#FACC15] text-[#111827]'
                            : 'border-white/20 text-white/70 hover:border-[#FACC15]'
                        }`}
                      >
                        {urgency}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Issue Description */}
                <div className="mb-5">
                  <label className="block text-sm text-white/80 mb-2">وصف تفصيلي للعطل</label>
                  <textarea
                    value={formData.issueDescription}
                    onChange={(e) => setFormData({ ...formData, issueDescription: e.target.value })}
                    className="w-full p-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors resize-none text-white placeholder-white/40"
                    rows={4}
                    placeholder="مثال: انقطاع متكرر في الكهرباء - الدور الثاني - غرفة المعيشة"
                  />
                </div>

                {/* Additional Details */}
                <div>
                  <label className="block text-sm text-white/80 mb-2">معلومات إضافية (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors resize-none text-white placeholder-white/40"
                    rows={3}
                    placeholder="مثال: العطل بدأ منذ يومين، يحدث بشكل متكرر"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#FACC15]" />
                موعد التوثيق
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm text-white/80 mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors text-white"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm text-white/80 mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors text-white"
                  />
                </div>
              </div>

              <div className="bg-[#FACC15]/20 backdrop-blur-sm rounded-xl p-4 border border-[#FACC15]/30">
                <p className="text-sm text-white text-center">
                  📸 خدمة التوثيق متاحة 24/7
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-[#FACC15]" />
                معلومات الموقع
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm text-white/80 mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-white/40 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors resize-none text-white placeholder-white/40"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-sm text-white/80 mb-2">اسم الموقع/المعلم</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors text-white placeholder-white/40"
                  placeholder="مثال: برج الفيصلية، حي الملقا..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm text-white/80 mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-white/20 bg-white/5 rounded-xl focus:outline-none focus:border-[#FACC15] transition-colors resize-none text-white placeholder-white/40"
                  rows={3}
                  placeholder="أي معلومات إضافية..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#FACC15] to-[#EA580C] rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl text-white mb-2 font-bold">تأكيد البلاغ</h2>
                <p className="text-white/60 text-sm">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-3 bg-white/5 rounded-2xl p-4 border border-white/10">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">نوع العطل:</span>
                  <span className="text-white font-medium">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">التاريخ:</span>
                  <span className="text-white">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الوقت:</span>
                  <span className="text-white">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الأولوية:</span>
                  <span className="text-white">{formData.urgency}</span>
                </div>
                <div className="flex items-start justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الوصف:</span>
                  <span className="text-white text-sm text-left max-w-[200px]">{formData.issueDescription}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الموقع:</span>
                  <span className="text-white text-sm text-left">{formData.pickupLocation}</span>
                </div>
                <div className="flex items-center justify-between py-3 bg-gradient-to-r from-[#FACC15] to-[#EA580C] -mx-4 px-4 rounded-b-2xl">
                  <span className="text-white font-medium">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-sm text-yellow-200 text-center">
                  💰 الدفع نقداً بعد الانتهاء من التوثيق
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors font-medium"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-xl transition-all font-medium ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white hover:shadow-2xl hover:shadow-[#EA580C]/50'
                    : 'bg-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white py-3 rounded-xl hover:shadow-2xl hover:shadow-[#EA580C]/50 transition-all font-medium"
              >
                تأكيد البلاغ
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#FACC15] to-[#EA580C] rounded-2xl p-4 flex items-center justify-between shadow-xl">
            <span className="text-white font-medium">التكلفة المتوقعة:</span>
            <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}
