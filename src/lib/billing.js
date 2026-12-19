// ─── مفتاح واحد للترقية والدفع داخل التطبيق ──────────────────────────────────
// مطفأ حالياً عن قصد:
//   • لا يوجد مستخدمون يدفعون بعد، فكل الميزات مفتوحة للجميع بلا حدود.
//   • سياسة Google Play تمنع فتح دفع خارجي (Paddle) من داخل تطبيق الأندرويد.
// كود Paddle كلّه باقٍ كما هو (lib/paddle.js، صفحة الأسعار، الـwebhook) — لا شيء محذوف.
//
// لإرجاع الدفع لاحقاً: اضبط في بيئة البناء (Vercel) VITE_IN_APP_BILLING=true
// مع مفاتيح Paddle (VITE_PADDLE_CLIENT_TOKEN وأسعار الخطط)، ثم أعد النشر.

/** هل الترقية/الدفع داخل التطبيق مسموحة بقرار صريح؟ */
export function inAppBillingFlag(env = import.meta.env) {
  return String(env?.VITE_IN_APP_BILLING ?? '').trim().toLowerCase() === 'true'
}

/** الدفع فعّال فقط لو المفتاح مُشغّل ومفاتيح Paddle مضبوطة معاً */
export function billingActiveFor(env = import.meta.env) {
  return inAppBillingFlag(env) && !!env?.VITE_PADDLE_CLIENT_TOKEN
}

export const BILLING_ACTIVE = billingActiveFor()
