export function isInsideExamApp(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const win = window as unknown as {
    AndroidKiosk?: { setExamActive?: (active: boolean) => void };
  };
  if (typeof win.AndroidKiosk !== 'undefined') return true;

  const ua = navigator.userAgent || '';
  if (/ExambroKiosk|Exambro|Exam[\s_-]?Browser|CBT[\s_-]?Browser|CBT[\s_-]?Client/i.test(ua)) {
    return true;
  }

  // Exambro - Exam Browser (Google Play Store) & similar Android CBT WebView wrappers
  // commonly use Android System WebView (; wv) without injecting "Exambro" into User-Agent.
  // Regular mobile browsers (Chrome, Safari, Samsung Internet, Mi Browser, Firefox) never carry "; wv".
  const isAndroidWebView = /Android/i.test(ua) && /;\s*wv\b/i.test(ua);
  const isSocialInAppBrowser =
    /WhatsApp|Instagram|FBAV|FBAN|FBIOS|Telegram|TikTok|BytedanceWebview|Line\/|MicroMessenger/i.test(
      ua
    );
  if (isAndroidWebView && !isSocialInAppBrowser) {
    return true;
  }

  // Some Exambro launchers pass an Android app referrer (excluding social/messaging apps)
  const referrer = typeof document !== 'undefined' ? document.referrer || '' : '';
  if (
    /^android-app:\/\//i.test(referrer) &&
    !/whatsapp|instagram|facebook|telegram|tiktok|line|chrome|googlequicksearchbox/i.test(referrer)
  ) {
    return true;
  }

  return false;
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
