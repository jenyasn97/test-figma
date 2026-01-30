import { Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { AnimatedLayout } from "./components/layout/AnimatedLayout";
import { HomePage } from "./pages/HomePage";
import { ContactsPage } from "./pages/ContactsPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/contacts" element={<ContactsPage />} />
        </Route>
      </Routes>
    </>
  );
}
