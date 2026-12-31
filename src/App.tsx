import { useState } from 'react';
import { BlindCollection } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { CraftAndProofSection } from './components/CraftAndProofSection';
import { NewsSection } from './components/NewsSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<BlindCollection | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1E2430] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CollectionsSection onSelectProduct={setSelectedProduct} />
        <CraftAndProofSection />
        <NewsSection />
        <FaqAndContactSection />
      </main>
      <Footer onSelectProduct={setSelectedProduct} />
      <FloatingWhatsApp />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
