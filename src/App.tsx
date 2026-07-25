import { lazy, Suspense, useCallback, useState } from 'react';
import DashboardShell from './components/layout/DashboardShell';
import { SECTION_AVATARS } from './components/avatar/config';

const AvatarFloat = lazy(() => import('./components/avatar/AvatarFloat'));
const RetiradaModal = lazy(() => import('./components/RetiradaModal'));
import TerminalPanel from './components/terminal/TerminalPanel';
import EmpresaSection from './components/sections/EmpresaSection';
import DofaSection from './components/sections/DofaSection';
import CmiSection from './components/sections/CmiSection';
import MapaSection from './components/sections/MapaSection';
import PlanesSection from './components/sections/PlanesSection';
import ParticipaSection, { type PollResult, type RatingResult } from './components/sections/ParticipaSection';
import AuditSection from './components/sections/AuditSection';
import IntegrantesSection from './components/sections/IntegrantesSection';
import { api } from './lib/api/client';
import { unwrap } from './lib/apiClient';

export default function App() {
  const [section, setSection] = useState('integrantes');
  const [avatarOpen, setAvatarOpen] = useState(() => window.innerWidth >= 760);
  const [termOpen, setTermOpen] = useState(false);
  const [planId, setPlanId] = useState('1');
  const [qr, setQr] = useState(false);
  const [results, setResults] = useState<Record<string, PollResult | null>>({ 1: null, 2: null });
  const [pollBusy, setPollBusy] = useState(false);
  const [ratings, setRatings] = useState<RatingResult | null>(null);
  const [ratingBusy, setRatingBusy] = useState(false);
  const [retirada, setRetirada] = useState(false);

  const goSection = useCallback((id: string) => setSection(id), []);
  const selectPlan = useCallback((id: string) => {
    setPlanId(id);
    setSection('planes');
  }, []);
  const showQr = useCallback(() => {
    setQr(true);
    setSection('participa');
  }, []);
  const loadResults = useCallback(async (id: string) => {
    setPollBusy(true);
    try {
      const data = await unwrap(api.GET('/api/results', { params: { query: { poll: id } } }));
      setResults((r) => ({ ...r, [id]: data }));
      setSection('participa');
    } finally {
      setPollBusy(false);
    }
  }, []);
  const loadRatings = useCallback(async () => {
    setRatingBusy(true);
    try {
      const data = await unwrap(api.GET('/api/ratings'));
      setRatings(data);
      setSection('participa');
    } finally {
      setRatingBusy(false);
    }
  }, []);

  const SECTION_MAP: Record<string, React.ReactNode> = {
    integrantes: <IntegrantesSection />,
    empresa: <EmpresaSection />,
    dofa: <DofaSection />,
    cmi: <CmiSection />,
    mapa: <MapaSection />,
    planes: <PlanesSection planId={planId} onSelectPlan={setPlanId} />,
    participa: (
      <ParticipaSection
        qr={qr}
        results={results}
        ratings={ratings}
        busy={pollBusy}
        ratingBusy={ratingBusy}
        onShowQr={showQr}
        onLoadResults={loadResults}
        onLoadRatings={loadRatings}
      />
    ),
    auditoria: <AuditSection />,
  };

  return (
    <>
      <DashboardShell
        section={section}
        onNavigate={goSection}
        termOpen={termOpen}
        onToggleTerm={() => setTermOpen((o) => !o)}
      >
        {SECTION_MAP[section]}
      </DashboardShell>
      {(() => {
        const avatar = SECTION_AVATARS[section];
        if (!avatar) return null;
        return (
          <Suspense fallback={null}>
            <AvatarFloat
              name={avatar.name}
              model={avatar.model}
              theme={avatar.theme}
              open={avatarOpen}
              onOpen={() => setAvatarOpen(true)}
              onClose={() => setAvatarOpen(false)}
            />
          </Suspense>
        );
      })()}
      <TerminalPanel
        open={termOpen}
        onClose={() => setTermOpen(false)}
        onGoSection={goSection}
        onSelectPlan={selectPlan}
        onRetirada={() => setRetirada(true)}
      />
      {retirada && (
        <Suspense fallback={null}>
          <RetiradaModal onClose={() => setRetirada(false)} />
        </Suspense>
      )}
    </>
  );
}
