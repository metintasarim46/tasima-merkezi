import React, { useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

export default function App() {
  const phone = "0543 210 70 58";
  const whatsappLink = `https://wa.me/905432107058?text=Merhaba, fiyat teklifi almak istiyorum.`;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const populerSehirler = [
    { isim: "İstanbul", ilceler: "Kadıköy, Beşiktaş, Ümraniye, Esenyurt" },
    { isim: "Ankara", ilceler: "Çankaya, Keçiören, Yenimahalle, Mamak" },
    { isim: "İzmir", ilceler: "Konak, Karşıyaka, Bornova, Buca" },
    { isim: "Bursa", ilceler: "Nilüfer, Osmangazi, Yıldırım" },
    { isim: "Antalya", ilceler: "Muratpaşa, Konyaaltı, Kepez" }
  ];

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
        <Helmet>
          <title>Metin Nakliyat | 81 İl Evden Eve & Asansörlü Taşıma</title>
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
          <meta name="description" content="Türkiye geneli profesyonel evden eve nakliyat. 81 ilde asansörlü, sigortalı ve güvenli taşımacılık hizmeti." />
        </Helmet>

        {/* --- MOBİL UYUMLU NAVBAR --- */}
        <nav className="bg-white border-b border-slate-100 sticky top-0 z-[100] h-16 flex items-center shadow-sm">
          <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚚</span>
              <span className="text-xl font-black tracking-tighter text-blue-900 uppercase leading-none">
                TAŞIMA <span className="text-blue-600">MERKEZİ</span>
              </span>
            </div>
            
            {/* Desktop Menü */}
            <div className="hidden md:flex gap-8 font-bold text-slate-600 text-sm">
              <a href="#hizmetler" className="hover:text-blue-600 transition-colors">Hizmetler</a>
              <a href="#seo-bolgesi" className="hover:text-blue-600 transition-colors">Bölgeler</a>
              <a href="#iletisim" className="hover:text-blue-600 transition-colors">İletişim</a>
            </div>

            <div className="flex items-center gap-3">
              <a href={`tel:${phone}`} className="hidden sm:flex bg-blue-600 text-white px-5 py-2 rounded-full font-bold text-sm">Hemen Ara</a>
              {/* Mobil Menü Butonu */}
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-2xl p-1">
                {isMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>

          {/* Mobil Menü Paneli */}
          {isMenuOpen && (
            <div className="absolute top-16 left-0 w-full bg-white border-b shadow-xl p-6 flex flex-col gap-4 font-bold md:hidden">
              <a href="#hizmetler" onClick={() => setIsMenuOpen(false)}>Hizmetlerimiz</a>
              <a href="#seo-bolgesi" onClick={() => setIsMenuOpen(false)}>Hizmet Bölgeleri</a>
              <a href={whatsappLink} className="text-green-600">Fiyat Teklifi Al</a>
              <a href={`tel:${phone}`} className="text-blue-600">Telefonla Ara</a>
            </div>
          )}
        </nav>

        {/* --- HERO (MOBİL ODAKLI) --- */}
        <header className="relative py-12 md:py-24 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block bg-blue-600 text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
              ✅ 20 Yıllık Sektör Tecrübesi
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 leading-[1.1]">
              Sorunsuz <span className="text-blue-600 italic">Taşınmanın</span> En Kolay Yolu
            </h1>
            <p className="text-base md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto font-medium">
              Sigortalı, asansörlü ve marangozlu evden eve nakliyat. Eşyalarınızı değerinde koruyup güvenle taşıyoruz.
            </p>

            {/* Butonlar: Mobilde alt alta, PC'de yan yana */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href={whatsappLink} className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-green-200 transition-all active:scale-95">
                <span className="text-2xl">💬</span> WhatsApp Teklif Al
              </a>
              <a href={`tel:${phone}`} className="w-full sm:w-auto bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-slate-200 transition-all active:scale-95">
                📞 {phone}
              </a>
            </div>
          </div>
        </header>

        {/* --- HİZMETLERİMİZ --- */}
        <section id="hizmetler" className="py-16 px-4 max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12 uppercase italic tracking-tighter">Profesyonel Hizmetlerimiz</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: 'Evden Eve Nakliyat', i: '🏠', d: 'Özel ambalajlama ve sigortalı taşıma ile anahtar teslim çözüm.' },
              { t: 'Asansörlü Taşıma', i: '🏗️', d: 'Yüksek katlara modüler asansör sistemlerimizle hızlı ulaşım.' },
              { t: 'Şehirler Arası', i: '🗺️', d: '81 ile her hafta düzenli seferler ve parça eşya taşıma.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-5xl mb-4">{item.i}</div>
                <h3 className="text-xl font-bold mb-3">{item.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO SİLO BÖLGESİ (İl ve İlçeler) --- */}
        <section id="seo-bolgesi" className="py-16 bg-slate-900 text-white rounded-[2rem] md:rounded-[4rem] mx-2 md:mx-6 my-10 px-4 md:px-12 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase italic">Tüm Türkiye'deyiz</h2>
              <p className="text-slate-400 font-medium">81 il ve 922 ilçede aktif nakliye hizmeti vermekteyiz.</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {populerSehirler.map((sehir) => (
                <div key={sehir.isim} className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all">
                  <h3 className="text-xl font-bold text-blue-400 mb-2 flex items-center gap-2">
                    📍 {sehir.isim} Evden Eve Nakliyat
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    <strong>Hizmet Verdiğimiz İlçeler:</strong> {sehir.ilceler} ve tüm çevre ilçeler.
                  </p>
                  <a href={whatsappLink} className="text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white underline">
                    Bölge İçin Fiyat Al
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-blue-600 rounded-3xl text-center shadow-2xl">
              <h4 className="text-xl font-bold mb-2">Eşyanız mı taşınacak?</h4>
              <p className="text-blue-100 mb-6 font-medium">Hemen arayın, size en yakın boş aracımızı yönlendirelim.</p>
              <a href={`tel:${phone}`} className="inline-block bg-white text-blue-600 px-10 py-4 rounded-2xl font-black text-xl active:scale-95 transition-transform">
                ŞİMDİ ARA
              </a>
            </div>
          </div>
        </section>

        {/* --- NEDEN BİZ? --- */}
        <section className="py-16 px-4 max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-12">Neden Metin Nakliyat?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-blue-600">20+</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Yıllık Tecrübe</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">81</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">İlde Hizmet</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">%100</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Müşteri Memnuniyeti</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">Tam</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Kasko Güvencesi</div>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer id="iletisim" className="bg-slate-50 py-12 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-2xl">🚚</span>
              <span className="text-xl font-black text-slate-900">TAŞIMA MERKEZİ</span>
            </div>
            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto font-medium leading-relaxed">
              Türkiye'nin her yerine şehir içi ve şehirler arası sigortalı nakliyat hizmeti. Profesyonel kadro, uygun fiyat.
            </p>
            <div className="flex justify-center gap-6 mb-8 font-bold text-sm text-slate-700">
              <a href={`tel:${phone}`} className="hover:text-blue-600 underline">Arayın</a>
              <a href={whatsappLink} className="hover:text-green-600 underline">WhatsApp</a>
            </div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              © 2026 TasimaMerkezi.com | Metin Nakliyat Güvencesiyle
            </div>
          </div>
        </footer>

        {/* MOBİL ALT SABİT BUTON (Süper Dönüşüm Aracı) */}
        <div className="md:hidden fixed bottom-4 left-4 right-4 z-[999] flex gap-2">
          <a href={`tel:${phone}`} className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black text-center shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
            📞 ARA
          </a>
          <a href={whatsappLink} className="flex-1 bg-green-500 text-white py-4 rounded-2xl font-black text-center shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
            💬 TEKLİF
          </a>
        </div>
      </div>
    </HelmetProvider>
  );
}