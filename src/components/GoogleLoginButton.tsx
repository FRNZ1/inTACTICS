import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '../lib/i18n.tsx';

export function GoogleLoginButton({ onClick }: { onClick: () => Promise<void> }) {
  const { t } = useLanguage();
  const [isBusy, setIsBusy] = useState(false);
  return (
    <div className="mt-4 space-y-2 text-center">
      <button
        type="button"
        disabled={isBusy}
        onClick={async () => {
          setIsBusy(true);
          await onClick();
          setIsBusy(false);
        }}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white hover:bg-white/90 disabled:opacity-50 text-black text-xs font-bold cursor-pointer"
      >
        {isBusy && <Loader2 size={14} className="animate-spin" />}
        {t('auth_google', 'Sign in with Google')}
      </button>
      <p className="text-[10px] text-white/40">{t('auth_google_hint', 'Needed for squads with other players.')} <a href="#datenschutz" className="underline underline-offset-2 hover:text-white">{t('auth_privacy', 'Privacy')}</a></p>
    </div>
  );
}
