import { create } from 'zustand'

// ترتيب الخطط للمقارنة الهرمية — المصدر الوحيد لهرمية الخطط في التطبيق
// (maalem = باقة «معلّم» الفردية: فوق free وتحت starter، بلا ميزات عمال)
export const PLAN_ORDER = { free: 0, maalem: 1, starter: 2, pro: 3, business: 4 }
const ORDER = PLAN_ORDER

/**
 * مخزن خفيف لمعلومات خطة المالك — يكتبه App.jsx ويقرأه أي شاشة تحتاج
 * تقييد ميزة حسب الخطة، بدون prop-drilling.
 *
 * - paddleEnabled=false → الدفع غير مُفعّل بعد، فكل الميزات مفتوحة.
 * - trialActive=true    → خلال التجربة المجانية يحصل المستخدم على وصول كامل (أعلى خطة).
 */
export const usePlanStore = create((set) => ({
  plan:          'free',
  trialActive:   false,
  paddleEnabled: false,
  setPlanInfo:   (info) => set(info),
}))

/** تحديث معلومات الخطة من خارج المكوّنات (يستدعيها App.jsx) */
export function setPlanInfo(info) {
  usePlanStore.getState().setPlanInfo(info)
}

/** هل الخطة الحالية تفتح ميزة تتطلّب خطة معيّنة؟ (نسخة غير تفاعلية للاستدعاء داخل دوال) */
export function planHasFeature(requiredPlan) {
  const { plan, trialActive, paddleEnabled } = usePlanStore.getState()
  if (!paddleEnabled) return true
  if (trialActive) return true
  return (ORDER[plan] ?? 0) >= (ORDER[requiredPlan] ?? 0)
}

/** نسخة تفاعلية (hook) — يعيد الرسم عند تغيّر الخطة */
export function useHasFeature(requiredPlan) {
  return usePlanStore((s) => {
    if (!s.paddleEnabled) return true
    if (s.trialActive) return true
    return (ORDER[s.plan] ?? 0) >= (ORDER[requiredPlan] ?? 0)
  })
}

// ─── حدّ عدد العمّال حسب الخطة ────────────────────────────────────────────────
// تجربة مجانية → عامل واحد · معلّم → صفر (باقة فردية بلا ميزات عمال) ·
// Starter → 10 · Pro/Business → غير محدود. دالة نقيّة قابلة للاختبار.
export function workerLimitFor({ plan, trialActive, paddleEnabled }) {
  // الدفع غير مُفعّل → لا حدّ للعمّال (ما في زر ترقية يفكّ الحد)
  if (paddleEnabled === false) return Infinity
  if (plan === 'pro' || plan === 'business') return Infinity
  if (plan === 'starter') return 10
  if (plan === 'maalem') return 0 // باقة المعلّم الفردي: العمال خارج الباقة بالتعريف
  if (trialActive) return 1     // خلال التجربة المجانية: عامل واحد فقط
  return 1                       // free منتهية التجربة (التطبيق يحجبها أصلاً)
}

/** hook تفاعلي لحدّ العمّال */
export function useWorkerLimit() {
  return usePlanStore((s) => workerLimitFor(s))
}
