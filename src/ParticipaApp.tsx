import { POLLS } from './lib/plan';
import Poll from './components/participa/Poll';
import RatingForm from './components/participa/RatingForm';

export default function ParticipaApp() {
  return (
    <div className="mobile-shell min-h-screen text-[#eafff2] font-sans px-4 pt-5 pb-10 max-w-[520px] mx-auto">
      <header className="text-center mb-[22px]">
        <img className="h-10 w-auto mb-1.5 mx-auto" src="/andescode-isotipo.png" alt="" />
        <div className="font-display font-bold tracking-[4px] text-green text-[22px] [text-shadow:0_0_18px_rgba(57,255,126,0.35)]">
          ANDESCODE
        </div>
        <div className="text-[#8fd7ae] text-[13px] mt-1">Plan Estratégico 2026–2027 · Tu voto cuenta</div>
      </header>
      <Poll poll={POLLS['1']} />
      <Poll poll={POLLS['2']} />
      <RatingForm />
      <footer className="text-center text-[#5f8f74] text-xs mt-[26px]">
        UNET · Maestría en Informática — la IA asiste, las personas deciden.
      </footer>
    </div>
  );
}
