import { useEffect, useRef, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type PWAInstallStatus =
  | 'idle'
  | 'installing'
  | 'installed'
  | 'dismissed'
  | 'failed';

export type MobileBrowserHint =
  | 'inapp'
  | 'mi'
  | 'oppo_vivo'
  | 'samsung'
  | 'safari'
  | 'chrome'
  | 'other';

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isExambroOrWebView, setIsExambroOrWebView] = useState(false);
  const [browserHint, setBrowserHint] = useState<MobileBrowserHint>('other');
  const [installStatus, setInstallStatus] = useState<PWAInstallStatus>('idle');
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);
  const installTimeoutRef = useRef<number | null>(null);

  const clearPendingInstallTimer = () => {
    if (installTimeoutRef.current !== null) {
      window.clearTimeout(installTimeoutRef.current);
      installTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    const checkStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    setIsInstalled(checkStandalone());

    const rawUa = window.navigator.userAgent || '';
    const ua = rawUa.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    const androidDevice = /android/.test(ua);
    setIsIOS(iosDevice);
    setIsAndroid(androidDevice);
    setIsExambroOrWebView(/exambro|exambrokiosk|exambrowser|cbtbrowser/.test(ua));

    if (/whatsapp|fban|fbav|instagram|line\/|telegram|tiktok|micromessenger|; wv\)/.test(ua)) {
      setBrowserHint('inapp');
    } else if (/miuibrowser|xiaomi|mint\//.test(ua)) {
      setBrowserHint('mi');
    } else if (/vivobrowser|heytapbrowser|oppobrowser|realmebrowser/.test(ua)) {
      setBrowserHint('oppo_vivo');
    } else if (/samsungbrowser/.test(ua)) {
      setBrowserHint('samsung');
    } else if (iosDevice && /safari/.test(ua) && !/crios|fxios|edgios/.test(ua)) {
      setBrowserHint('safari');
    } else if (/chrome|crios|edg/.test(ua)) {
      setBrowserHint('chrome');
    } else {
      setBrowserHint('other');
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      clearPendingInstallTimer();
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallStatus('installed');
      setInstallFeedback(
        'Aplikasi berhasil terpasang! Ikon CBT SMPN 1 kini tersedia di layar utama perangkat Anda.'
      );
    };

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (evt: MediaQueryListEvent) => {
      if (evt.matches) {
        handleAppInstalled();
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    mediaQuery.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      clearPendingInstallTimer();
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, []);

  const install = async (): Promise<'installed' | 'installing' | 'dismissed' | 'failed'> => {
    if (!deferredPrompt) {
      setInstallStatus('failed');
      setInstallFeedback(
        'Browser ini belum mendukung pemasangan otomatis. Ikuti panduan pemasangan manual.'
      );
      return 'failed';
    }

    try {
      setInstallStatus('installing');
      setInstallFeedback('Memulai proses pemasangan di perangkat...');
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === 'dismissed') {
        clearPendingInstallTimer();
        setInstallStatus('dismissed');
        setInstallFeedback(
          'Pemasangan dibatalkan. Anda dapat menekan tombol Install lagi kapan saja.'
        );
        return 'dismissed';
      }

      // Browser accepted prompt: wait for actual OS 'appinstalled' event instead of hiding UI prematurely.
      setDeferredPrompt(null);
      setInstallFeedback(
        'Sedang memasang aplikasi di HP Anda... Mohon tunggu beberapa detik hingga muncul konfirmasi berhasil.'
      );

      clearPendingInstallTimer();
      installTimeoutRef.current = window.setTimeout(() => {
        const nowStandalone =
          window.matchMedia('(display-mode: standalone)').matches ||
          (window.navigator as unknown as { standalone?: boolean }).standalone === true;
        if (nowStandalone) {
          setIsInstalled(true);
          setInstallStatus('installed');
          setInstallFeedback('Aplikasi berhasil terpasang di perangkat Anda.');
        } else {
          setInstallStatus(prev => (prev === 'installed' ? 'installed' : 'failed'));
          setInstallFeedback(
            'Proses pemasangan tidak kunjung selesai atau ditahan oleh sistem HP/browser. Silakan pasang manual lewat menu browser Google Chrome.'
          );
        }
      }, 12000);

      return 'installing';
    } catch {
      clearPendingInstallTimer();
      setInstallStatus('failed');
      setInstallFeedback(
        'Browser gagal menjalankan pemasang otomatis. Gunakan panduan pemasangan manual di Google Chrome.'
      );
      return 'failed';
    }
  };

  const dismissFeedback = () => {
    setInstallFeedback(null);
    if (installStatus === 'dismissed' || installStatus === 'failed') {
      setInstallStatus('idle');
    }
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    isAndroid,
    isExambroOrWebView,
    browserHint,
    installStatus,
    installFeedback,
    install,
    dismissFeedback,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
