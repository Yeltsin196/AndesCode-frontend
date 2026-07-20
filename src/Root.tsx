import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import ParticipaApp from './ParticipaApp';

export default function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/participa/*" element={<ParticipaApp />} />
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  );
}
