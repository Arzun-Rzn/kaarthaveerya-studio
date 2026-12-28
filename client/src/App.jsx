import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { useSavedFolio } from "./hooks/useSavedFolio";
import { Artworks } from "./pages/Artworks";
import { Comics } from "./pages/Comics";
import { Commissions } from "./pages/Commissions";
import { Home } from "./pages/Home";
import { ReleaseDetail } from "./pages/ReleaseDetail";
import { SavedFolio } from "./pages/SavedFolio";
import { Storybooks } from "./pages/Storybooks";

export default function App() {
  const { savedSlugs, toggleSaved, isSaved } = useSavedFolio();

  return (
    <BrowserRouter>
      <Navbar savedCount={savedSlugs.length} />

      <Routes>
        <Route
          path="/"
          element={<Home isSaved={isSaved} onToggleSave={toggleSaved} />}
        />
        <Route
          path="/comics"
          element={<Comics isSaved={isSaved} onToggleSave={toggleSaved} />}
        />
        <Route
          path="/storybooks"
          element={<Storybooks isSaved={isSaved} onToggleSave={toggleSaved} />}
        />
        <Route
          path="/artworks"
          element={<Artworks isSaved={isSaved} onToggleSave={toggleSaved} />}
        />
        <Route
          path="/releases/:slug"
          element={
            <ReleaseDetail isSaved={isSaved} onToggleSave={toggleSaved} />
          }
        />
        <Route path="/commissions" element={<Commissions />} />
        <Route
          path="/saved"
          element={
            <SavedFolio
              savedSlugs={savedSlugs}
              isSaved={isSaved}
              onToggleSave={toggleSaved}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}