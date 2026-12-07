export function isInsideExamApp(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  const win = window as unknown as {
    AndroidKiosk?: { setExamActive?: (active: boolean) => void };
  };
  if (typeof win.AndroidKiosk !== 'undefined') return true;

  const ua = navigator.userAgent || '';
  if (/ExambroKiosk|Exambro|Exam[\s_-]?Browser|CBT[\s_-]?Browser|CBT[\s_-]?Client/i.test(ua)) {
    return true;
  }

  // Only block social-media / messaging in-app browsers (WhatsApp, IG, FB, Telegram, TikTok)
  // because they frequently break exam timers and focus state.
  // Play Store Exambro apps (even those spoofing Chrome/Mobile UA without "; wv)") and fallback
  // browsers/PWAs are allowed cleanly with CBTExamRoom's built-in anti-cheat sensors active.
  const isSocialInAppBrowser =
    /WhatsApp|Instagram|FBAV|FBAN|FBIOS|Telegram|TikTok|BytedanceWebview|Line\/|MicroMessenger/i.test(
      ua
    );
  if (isSocialInAppBrowser) {
    return false;
  }

  return true;
}

export function notifyKioskExamActive(active: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const win = window as unknown as {
      AndroidKiosk?: { setExamActive?: (active: boolean) => void };
    };
    win.AndroidKiosk?.setExamActive?.(active);
  } catch {
    // ignore outside native Android WebView
  }
}
