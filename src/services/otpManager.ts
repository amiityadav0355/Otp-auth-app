type OTPRecord = {
  otp: string;
  expiresAt: number;
  attemptsLeft: number;
};

const STORAGE_KEY = "otp_store";

/* ---------- Helpers ---------- */

const getStore = (): Record<string, OTPRecord> => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
};

const saveStore = (store: Record<string, OTPRecord>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
};

/* ---------- Generate OTP ---------- */

export const generateOtp = (email: string) => {
  const store = getStore();

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  store[email] = {
    otp,
    expiresAt: Date.now() + 60_000,
    attemptsLeft: 3,
  };

  saveStore(store);

  return otp;
};

/* ---------- Validate OTP ---------- */

export const validateOtp = (email: string, input: string) => {
  const store = getStore();
  const record = store[email];

  if (!record)
    return { success: false, reason: "NO_OTP", attemptsLeft: 0 };

  if (Date.now() > record.expiresAt)
    return { success: false, reason: "EXPIRED", attemptsLeft: 0 };

  if (record.attemptsLeft <= 0)
    return { success: false, reason: "ATTEMPTS_EXCEEDED", attemptsLeft: 0 };

  if (record.otp !== input) {
    record.attemptsLeft -= 1;
    saveStore(store);

    return {
      success: false,
      reason: "INVALID",
      attemptsLeft: record.attemptsLeft,
    };
  }

  return { success: true, attemptsLeft: record.attemptsLeft };
};

/* ---------- Get Expiry ---------- */

export const getOtpExpiry = (email: string) => {
  const store = getStore();
  return store[email]?.expiresAt ?? null;
};
