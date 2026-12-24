import type { OrderDetails } from '../types';

export const ORDER_ID_START_NUMBER = 11;

const ORDER_COUNTER_STORAGE_KEY = 'buypvagmail_last_order_number';
const ORDER_HISTORY_STORAGE_KEY = 'buypvagmail_orders_history';
const LAST_ORDER_STORAGE_KEY = 'buypvagmail_last_order';
const MAX_STORED_ORDERS = 50;

function getLocalLastOrderNumber(): number {
  const baseline = ORDER_ID_START_NUMBER - 1; // 10, so first order is 11
  try {
    const raw = window.localStorage.getItem(ORDER_COUNTER_STORAGE_KEY);
    if (!raw) return baseline;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed) || parsed < baseline) return baseline;
    return parsed;
  } catch {
    return baseline;
  }
}

function syncLocalLastOrderNumber(num: number): void {
  if (!Number.isFinite(num)) return;
  try {
    const safeNum = Math.max(ORDER_ID_START_NUMBER - 1, Math.floor(num));
    const current = getLocalLastOrderNumber();
    window.localStorage.setItem(ORDER_COUNTER_STORAGE_KEY, String(Math.max(current, safeNum)));
  } catch {
    // ignore storage quota or privacy mode errors
  }
}

function allocateLocalNextOrderId(): string {
  const nextNumber = getLocalLastOrderNumber() + 1;
  syncLocalLastOrderNumber(nextNumber);
  return `BPG-${nextNumber}`;
}

/**
 * Allocates the next sequential completed Order ID starting strictly at BPG-11
 * (BPG-11, BPG-12, BPG-13, ...).
 * Uses the persistent server counter when available, and falls back seamlessly
 * to localStorage on static hosting (e.g., GitHub Pages).
 *
 * IMPORTANT: Call this ONLY when a customer actually submits/completes an order.
 * Cancelled or abandoned checkouts must never call this function.
 */
export async function allocateNextOrderId(): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 1500);

  try {
    const response = await fetch('/api/orders/next-id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    if (response.ok) {
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        orderId?: string;
        number?: number;
      } | null;

      if (
        data?.ok &&
        typeof data.orderId === 'string' &&
        /^BPG-\d+$/.test(data.orderId) &&
        typeof data.number === 'number' &&
        data.number >= ORDER_ID_START_NUMBER
      ) {
        syncLocalLastOrderNumber(data.number);
        return data.orderId;
      }
    }
  } catch {
    // Static host or transient network error — fall back to local sequential counter
  } finally {
    window.clearTimeout(timer);
  }

  return allocateLocalNextOrderId();
}

export function normalizeOrderIdQuery(raw: string): string {
  const cleaned = raw.trim().replace(/^#+/, '').toUpperCase();
  if (!cleaned) return '';
  if (/^BPG-\d+$/.test(cleaned)) return cleaned;
  if (/^\d+$/.test(cleaned)) return `BPG-${cleaned}`;
  const digits = cleaned.replace(/\D/g, '');
  return digits ? `BPG-${digits}` : cleaned;
}

export function saveOrderToLocalHistory(order: OrderDetails): void {
  try {
    window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));

    const match = order.orderId.match(/^BPG-(\d+)$/i);
    if (match) {
      syncLocalLastOrderNumber(Number.parseInt(match[1], 10));
    }

    const existingRaw = window.localStorage.getItem(ORDER_HISTORY_STORAGE_KEY);
    const existing: OrderDetails[] = existingRaw ? JSON.parse(existingRaw) : [];
    const filtered = Array.isArray(existing)
      ? existing.filter(
          (item) => item && item.orderId?.toUpperCase() !== order.orderId.toUpperCase()
        )
      : [];
    const updated = [order, ...filtered].slice(0, MAX_STORED_ORDERS);
    window.localStorage.setItem(ORDER_HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}

export function findOrderInLocalHistory(rawQuery: string): OrderDetails | null {
  const normalized = normalizeOrderIdQuery(rawQuery);
  if (!normalized) return null;

  try {
    const historyRaw = window.localStorage.getItem(ORDER_HISTORY_STORAGE_KEY);
    if (historyRaw) {
      const history: OrderDetails[] = JSON.parse(historyRaw);
      if (Array.isArray(history)) {
        const match = history.find(
          (item) => item?.orderId && normalizeOrderIdQuery(item.orderId) === normalized
        );
        if (match) return match;
      }
    }

    const lastRaw = window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (lastRaw) {
      const parsed: OrderDetails = JSON.parse(lastRaw);
      if (parsed?.orderId && normalizeOrderIdQuery(parsed.orderId) === normalized) {
        return parsed;
      }
    }
  } catch {
    // ignore storage parse errors
  }

  return null;
}
