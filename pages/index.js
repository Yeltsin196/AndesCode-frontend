import { useCallback, useState } from 'react';
import Head from 'next/head';
import DashboardShell from '../components/layout/DashboardShell';
import TerminalPanel from '../components/terminal/TerminalPanel';
import EmpresaSection from '../components/sections/EmpresaSection';
import DofaSection from '../components/sections/DofaSection';
import CmiSection from '../components/sections/CmiSection';
import MapaSection from '../components/sections/MapaSection';
import PlanesSection from '../components/sections/PlanesSection';
import ParticipaSection from '../components/sections/ParticipaSection';
import { POLLS } from '../lib/plan';
import { callApi } from '../lib/apiClient';

export default function Home() {
  const [section, setSection] = useState('empresa');
  const [termOpen, setTermOpen] = useState(false);
  const [planId, setPlanId] = useState('1');
  const [qr, setQr] = useState(false);
  const [results, setResults] = useState({ 1: null, 2: null });
  const [pollBusy, setPollBusy] = useState(false);

  const goSection = useCallback((id) => setSection(id), []);
  const selectPlan = useCallback((id) => {
    setPlanId(id);
    setSection('planes');
  }, []);
  const showQr = useCallback(() => {
    setQr(true);
    setSection('participa');
  }, []);
  const loadResults = useCallback(async (id) => {
    setPollBusy(true);
    try {
      const data = await callApi(`/api/results?poll=${id}`);
      setResults((r) => ({ ...r, [id]: data }));
      setSection('participa');
    } finally {
      setPollBusy(false);
    }
  }, []);
  const resetPollAction = useCallback(async (id) => {
    setPollBusy(true);
    try {
      await callApi(`/api/results?poll=${id}&reset=1`);
      setResults((r) => ({ ...r, [id]: null }));
    } finally {
      setPollBusy(false);
    }
  }, []);
  const manualResults = useCallback((id, countsStr) => {
    const p = POLLS[id];
    const counts = countsStr.split(',').map((n) => parseInt(n.trim(), 10) || 0);
    setResults((r) => ({ ...r, [id]: { pregunta: p.pregunta, opciones: p.opciones, counts, manual: true } }));
    setSection('participa');
  }, []);

  const SECTION_MAP = {
    empresa: <EmpresaSection />,
    dofa: <DofaSection />,
    cmi: <CmiSection />,
    mapa: <MapaSection />,
    planes: <PlanesSection planId={planId} onSelectPlan={setPlanId} />,
    participa: (
      <ParticipaSection
        qr={qr}
        results={results}
        busy={pollBusy}
        onShowQr={showQr}
        onLoadResults={loadResults}
        onReset={resetPollAction}
      />
    ),
  };

  return (
    <>
      <Head>
        <title>NexaWorks · Plan Estratégico 2026–2027</title>
      </Head>
      <DashboardShell
        section={section}
        onNavigate={goSection}
        termOpen={termOpen}
        onToggleTerm={() => setTermOpen((o) => !o)}
      >
        {SECTION_MAP[section]}
      </DashboardShell>
      <TerminalPanel
        open={termOpen}
        onGoSection={goSection}
        onSelectPlan={selectPlan}
        onShowQr={showQr}
        onLoadResults={loadResults}
        onResetPoll={resetPollAction}
        onManualResults={manualResults}
      />
    </>
  );
}
