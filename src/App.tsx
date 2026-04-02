/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Flavors } from "./pages/Flavors";
import { Story } from "./pages/Story";
import { Locator } from "./pages/Locator";
import { Culture } from "./pages/Culture";
import { ProductDetail } from "./pages/ProductDetail";
import { Contact } from "./pages/Contact";
import { FlavorMatcher } from "./components/FlavorMatcher";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-brand-black text-white">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flavors" element={<Flavors />} />
            <Route path="/flavors/:id" element={<ProductDetail />} />
            <Route path="/story" element={<Story />} />
            <Route path="/locator" element={<Locator />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <FlavorMatcher />
        <Footer />
      </div>
    </Router>
  );
}
