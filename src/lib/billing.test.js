import { describe, it, expect } from 'vitest'
import { inAppBillingFlag, billingActiveFor } from './billing.js'

describe('billing flag', () => {
  it('مطفأ افتراضياً بلا متغيّر', () => {
    expect(inAppBillingFlag({})).toBe(false)
    expect(billingActiveFor({ VITE_PADDLE_CLIENT_TOKEN: 'live_x' })).toBe(false)
  })

  it('مفاتيح Paddle وحدها لا تكفي لتشغيل الدفع', () => {
    expect(billingActiveFor({ VITE_IN_APP_BILLING: 'false', VITE_PADDLE_CLIENT_TOKEN: 'live_x' })).toBe(false)
  })

  it('المفتاح وحده بلا مفاتيح Paddle لا يكفي', () => {
    expect(billingActiveFor({ VITE_IN_APP_BILLING: 'true' })).toBe(false)
  })

  it('المفتاح + مفاتيح Paddle → الدفع فعّال', () => {
    expect(inAppBillingFlag({ VITE_IN_APP_BILLING: ' TRUE ' })).toBe(true)
    expect(billingActiveFor({ VITE_IN_APP_BILLING: 'true', VITE_PADDLE_CLIENT_TOKEN: 'live_x' })).toBe(true)
  })
})
