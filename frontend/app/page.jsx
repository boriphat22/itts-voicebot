'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import '../styles/marketing.css';
import '../styles/marketing-home-extracted.css';
import { useAuth } from '@/lib/auth.jsx';

import SiteNav from '@/components/marketing/SiteNav.jsx';
import HeroSection from '@/components/marketing/HeroSection.jsx';
import LiveDemoSection from '@/components/marketing/LiveDemoSection.jsx';
import FeatureSection from '@/components/marketing/FeatureSection.jsx';
import IttsOverviewSection from '@/components/marketing/IttsOverviewSection.jsx';
import ProductPage from '@/components/marketing/ProductPage.jsx';
import ClosingFooter from '@/components/marketing/ClosingFooter.jsx';

import {
  FEATURES,
  ITTS_FACTS,
  ITTS_SERVICES,
  ITTS_CLIENTS,
} from '@/components/marketing/data.js';

export default function Landing() {
  const pathname = usePathname();
  const pageKey = pathname === '/features'
    ? 'page-features'
    : pathname === '/integration'
      ? 'page-integration'
      : pathname === '/about'
        ? 'page-about'
        : pathname === '/package'
          ? 'page-package'
          : 'page-home';

  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  const ctaHref = user ? '/dashboard' : '/register';
  const ctaLabel = user ? 'ไปที่ Dashboard' : 'สมัครสมาชิก';

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(false);
    try {
      const result = await signOut();
      if (result?.error) setSignOutError(true);
    } catch {
      setSignOutError(true);
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className={'landing ' + pageKey}>
      <SiteNav
        ctaHref={ctaHref}
        ctaLabel={ctaLabel}
        user={user}
        handleSignOut={handleSignOut}
        signingOut={signingOut}
      />

      {signOutError && (
        <p className="lp-auth-error" role="alert">
          ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง
        </p>
      )}

      <main>
        {pageKey === 'page-package' && <ProductPage />}

        {pageKey === 'page-home' && (
          <>
            <HeroSection />
            <LiveDemoSection />
          </>
        )}

        {pageKey === 'page-features' && (
          <FeatureSection features={FEATURES} />
        )}

        {pageKey === 'page-about' && (
          <IttsOverviewSection
            facts={ITTS_FACTS}
            services={ITTS_SERVICES}
            clients={ITTS_CLIENTS}
          />
        )}
      </main>

      {(pageKey === 'page-home' || pageKey === 'page-about' || pageKey === 'page-package') && <ClosingFooter />}
    </div>
  );
}
