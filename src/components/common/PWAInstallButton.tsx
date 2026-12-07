import React, { useEffect, useState } from 'react';
import {
  Smartphone,
  Download,
  X,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
} from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isAndroid,
    isExambroOrWebView,
    browserHint,
    installStatus,
    installFeedback,
    install,
    dismissFeedback,
  } = usePWAInstall();

  const [showGuideModal, setShowGuideModal] = useState(false);

  // Automatically surface the troubleshooting guide when install stalls/fails
  useEffect(() => {
    if (installStatus === 'failed') {
      setShowGuideModal(true);
    }
  }, [installStatus]);

  if (isExambroOrWebView) {
    return null;
  }

  // If already running inside standalone installed mode and no active confirmation banner is showing, hide button
  if (isInstalled && installStatus !== 'installed') {
    return null;
  }

  const renderBrowserSpecificNotice = () => {
    if (isIOS) {
      return (
        <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 space-y-1.5">
          <p className="font-bold">Langkah untuk iPhone / iPad (Safari):</p>
          <ol className="list-decimal pl-4 space-y-1 text-indigo-800">
            <li>Pastikan halaman dibuka lewat browser <strong>Safari</strong> (bukan WhatsApp/Chrome).</li>
            <li>Ketuk tombol <strong>Bagikan (Share)</strong> di bilah Safari.</li>
            <li>Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong> → <strong>Tambah</strong>.</li>
          </ol>
        </div>
      );
    }

    if (browserHint === 'inapp') {
      return (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
          <p className="font-bold">Anda membuka link di dalam aplikasi (WhatsApp / Medsos):</p>
          <p className="text-amber-800 leading-relaxed">
            Browser di dalam WhatsApp tidak bisa memasang aplikasi. Ketuk ikon <strong>titik tiga (⋮)</strong> di pojok kanan atas lalu pilih <strong>Buka di Chrome / Browser</strong> terlebih dahulu.
          </p>
        </div>
      );
    }

    if (browserHint === 'mi' || browserHint === 'oppo_vivo') {
      return (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
          <p className="font-bold">Terdeteksi Browser Bawaan HP (Xiaomi / Oppo / Vivo):</p>
          <p className="text-amber-800 leading-relaxed">
            Browser bawaan pabrik sering menahan proses pemasangan otomatis tanpa pesan jelas. Silakan salin alamat website ini lalu buka melalui aplikasi <strong>Google Chrome</strong>, kemudian ketuk <strong>⋮ → Tambahkan ke Layar Utama / Instal Aplikasi</strong>.
          </p>
        </div>
      );
    }

    return (
      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
        <p className="font-bold text-slate-900">Cara Pasang Manual di Google Chrome (Android):</p>
        <ol className="list-decimal pl-4 space-y-1">
          <li>Pastikan link dibuka menggunakan <strong>Google Chrome</strong> versi terbaru.</li>
          <li>Ketuk menu <strong>titik tiga (⋮)</strong> di pojok kanan atas browser Chrome.</li>
          <li>Pilih <strong>Tambahkan ke Layar Utama</strong> atau <strong>Instal Aplikasi</strong>, lalu ketuk <strong>Instal</strong>.</li>
          <li>Tunggu 5–15 detik hingga ikon <strong>CBT SMPN 1</strong> muncul di layar utama HP.</li>
        </ol>
      </div>
    );
  };

  const renderStatusToast = () => {
    if (!installFeedback && installStatus === 'idle') return null;

    if (installStatus === 'installing') {
      return (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-indigo-950 text-white border border-indigo-700 rounded-xl p-3.5 shadow-xl flex items-start gap-2.5 text-xs">
          <Loader2 className="w-4 h-4 text-indigo-300 animate-spin shrink-0 mt-0.5" />
          <div className="flex-1 space-y-0.5">
            <div className="font-bold">Sedang Memasang Aplikasi...</div>
            <p className="text-indigo-200 leading-relaxed">{installFeedback}</p>
          </div>
        </div>
      );
    }

    if (installStatus === 'installed') {
      return (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-emerald-700 text-white border border-emerald-500 rounded-xl p-3.5 shadow-xl flex items-start gap-2.5 text-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-0.5">
            <div className="font-bold">Pemasangan Berhasil!</div>
            <p className="text-emerald-100 leading-relaxed">{installFeedback}</p>
          </div>
          <button
            type="button"
            onClick={dismissFeedback}
            className="p-1 rounded-lg hover:bg-emerald-600 text-emerald-100 cursor-pointer"
            aria-label="Tutup notifikasi"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }

    if (installStatus === 'dismissed' || installStatus === 'failed') {
      return (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-amber-950 text-white border border-amber-700 rounded-xl p-3.5 shadow-xl flex items-start gap-2.5 text-xs">
          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1.5">
            <div className="font-bold">
              {installStatus === 'failed'
                ? 'Pemasangan Belum Berhasil / Tertahan'
                : 'Pemasangan Dibatalkan'}
            </div>
            <p className="text-amber-100 leading-relaxed">{installFeedback}</p>
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition-colors cursor-pointer"
            >
              Lihat Solusi Pemasangan
            </button>
          </div>
          <button
            type="button"
            onClick={dismissFeedback}
            className="p-1 rounded-lg hover:bg-amber-900 text-amber-200 cursor-pointer"
            aria-label="Tutup notifikasi"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      {isInstallable ? (
        <button
          type="button"
          onClick={() => void install()}
          disabled={installStatus === 'installing'}
          className={`flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-[11px] sm:text-xs' : 'px-3.5 py-2 text-xs'
          }`}
          title="Pasang Aplikasi CBT di HP atau Komputer"
        >
          {installStatus === 'installing' ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Memasang...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>{compact ? 'Install App' : 'Pasang Aplikasi CBT'}</span>
            </>
          )}
        </button>
      ) : isIOS ? (
        <button
          type="button"
          onClick={() => setShowGuideModal(true)}
          className={`flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-[11px] sm:text-xs' : 'px-3.5 py-2 text-xs'
          }`}
          title="Panduan pasang aplikasi di iPhone / iPad"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Install di iOS</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setShowGuideModal(true)}
          className={`flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-[11px] sm:text-xs' : 'px-3.5 py-2 text-xs'
          }`}
          title="Panduan pasang aplikasi & solusi jika gagal instal di HP"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Cara Pasang</span>
        </button>
      )}

      {renderStatusToast()}

      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl border border-slate-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {installStatus === 'failed' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                ) : (
                  <Smartphone className="w-5 h-5 text-indigo-600 shrink-0" />
                )}
                <h3 className="text-sm font-bold text-slate-900">
                  {installStatus === 'failed'
                    ? 'Pemasangan Aplikasi Belum Berhasil'
                    : 'Panduan Pemasangan Aplikasi di HP Siswa'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowGuideModal(false);
                  if (installStatus === 'failed') dismissFeedback();
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {installStatus === 'failed' && installFeedback && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed">
                <strong>Status:</strong> {installFeedback}
              </div>
            )}

            {renderBrowserSpecificNotice()}

            {(isAndroid || !isIOS) && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1.5">
                <p className="font-bold">Jika Memasang File APK Exambro Sekolah (.apk) dan Gagal / Loading Terus:</p>
                <ol className="list-decimal pl-4 space-y-1 text-emerald-800 leading-relaxed">
                  <li>
                    <strong>Jangan instal langsung dari dalam WhatsApp:</strong> Simpan file <code>.apk</code> terlebih dahulu, lalu buka lewat aplikasi <strong>File Manager / Pengelola File → Unduhan</strong>.
                  </li>
                  <li>
                    <strong>Izinkan Sumber Tidak Dikenal:</strong> Masuk ke <em>Setelan → Keamanan/Privasi → Instal aplikasi tidak dikenal</em>, lalu aktifkan untuk <strong>File Manager / Chrome</strong>.
                  </li>
                  <li>
                    <strong>Lewati Pemblokiran Play Protect:</strong> Jika muncul peringatan Play Protect saat proses instal berjalan, ketuk <strong>Detail selengkapnya → Tetap instal</strong> (jangan tekan OK).
                  </li>
                  <li>
                    <strong>Khusus HP Xiaomi / Oppo / Vivo:</strong> Pastikan memori kosong minimal 150 MB, hapus versi aplikasi ujian lama jika pernah terpasang, lalu ulangi instalasi.
                  </li>
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setShowGuideModal(false);
                if (installStatus === 'failed') dismissFeedback();
              }}
              className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
};
