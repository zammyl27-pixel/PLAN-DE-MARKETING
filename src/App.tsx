/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
}
