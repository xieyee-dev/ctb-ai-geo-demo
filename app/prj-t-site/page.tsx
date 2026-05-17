"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const WA_NUMBER = "6281282285392";

function buildWAUrl(baseMessage: string, params: URLSearchParams) {
  const utmSource = params.get("utm_source") || "";
  const utmMedium = params.get("utm_medium") || "";
  const utmCampaign = params.get("utm_campaign") || "";
  const utmContent = params.get("utm_content") || "";

  const tracking = [utmSource, utmMedium, utmCampaign, utmContent]
    .filter(Boolean)
    .join(" | ");

  const fullMessage = tracking
    ? `${baseMessage}\n\nRef: ${tracking}`
    : baseMessage;

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
}

function CTAButton({
  href,
  className = "",
  text = "Konsultasi Gratis via WhatsApp",
}: {
  href: string;
  className?: string;
  text?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition hover:opacity-90 ${className}`}
    >
      {text}
    </a>
  );
}

function PrjTSitePageContent() {
  const searchParams = useSearchParams();

  const waLink = useMemo(() => {
    const baseMessage =
      "Halo, saya tertarik dengan Prj T. Saya ingin konsultasi gratis via WhatsApp.";
    return buildWAUrl(baseMessage, searchParams);
  }, [searchParams]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Sticky CTA (mobile) */}
      <div className="fixed bottom-4 left-0 right-0 z-50 mx-auto w-[92%] max-w-md md:hidden">
        <CTAButton
          href={waLink}
          className="w-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30"
        />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pt-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
              Prj T • Pendampingan Finansial
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              Mulai langkah finansial Anda dengan lebih terarah.
            </h1>
            <p className="mt-4 max-w-xl text-slate-300 md:text-lg">
              Konsultasi 1-on-1 via WhatsApp. Proses jelas, ramah pemula, dan didampingi tim yang responsif.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton
                href={waLink}
                className="bg-emerald-500 text-slate-950"
              />
              <a
                href="#cara-kerja"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold hover:bg-slate-900"
              >
                Lihat Cara Kerjanya
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Respon cepat • Pendampingan personal • Transparan
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Kenapa mulai dari konsultasi dulu?
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>✅ Bingung mulai dari mana? Kami bantu petakan kebutuhan Anda.</li>
              <li>✅ Takut proses rumit? Kami buat langkah sederhana dan jelas.</li>
              <li>✅ Khawatir salah keputusan? Kami jelaskan opsi secara objektif.</li>
            </ul>
            <div className="mt-6 rounded-xl bg-slate-950 p-4 text-sm text-slate-300">
              <p className="font-medium text-slate-100">Konsultasi awal: GRATIS</p>
              <p className="mt-1">
                Klik tombol WhatsApp dan ceritakan kebutuhan Anda (1-2 menit).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value */}
      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h3 className="text-2xl font-bold">Apa yang Anda dapatkan</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Konsultasi awal gratis via WhatsApp",
              "Pendampingan sesuai profil & tujuan Anda",
              "Penjelasan risiko dan proses dengan bahasa sederhana",
              "Tim support responsif pada jam kerja",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="cara-kerja" className="mx-auto max-w-6xl px-6 py-14">
        <h3 className="text-2xl font-bold">Cara Mulai (3 Langkah)</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "Klik tombol WhatsApp",
            "Ceritakan kebutuhan Anda (1-2 menit)",
            "Dapatkan panduan langkah berikutnya",
          ].map((step, i) => (
            <div
              key={step}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-xs text-emerald-300">Langkah {i + 1}</p>
              <p className="mt-2 text-slate-200">{step}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <CTAButton href={waLink} className="bg-emerald-500 text-slate-950" />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h3 className="text-2xl font-bold">FAQ</h3>
          <div className="mt-6 space-y-4">
            {[
              ["Apakah konsultasi benar-benar gratis?", "Ya, konsultasi awal via WhatsApp tidak dikenakan biaya."],
              ["Apakah saya harus langsung mengambil keputusan?", "Tidak. Anda bisa konsultasi dulu sebelum memutuskan."],
              ["Apakah cocok untuk pemula?", "Ya, materi dan penjelasan disusun agar mudah dipahami pemula."],
              ["Berapa lama respon admin?", "Biasanya cepat pada jam kerja. Di luar jam kerja akan dibalas secepatnya."],
              ["Apakah ada risiko?", "Setiap keputusan finansial memiliki risiko. Pahami profil risiko Anda terlebih dahulu."],
            ].map(([q, a]) => (
              <div
                key={q}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <p className="font-semibold">{q}</p>
                <p className="mt-2 text-sm text-slate-300">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <h3 className="text-2xl font-bold">Siap mulai konsultasi?</h3>
          <p className="mt-2 text-slate-300">
            Klik WhatsApp sekarang dan tim kami akan bantu langkah pertama Anda.
          </p>
          <div className="mt-6">
            <CTAButton href={waLink} className="bg-emerald-500 text-slate-950" />
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Perdagangan/investasi mengandung risiko. Kinerja masa lalu tidak menjamin hasil di masa depan.
            Pastikan Anda memahami produk dan profil risiko sebelum mengambil keputusan.
          </p>
        </div>
      </section>
    </main>
  );
}
export default function PrjTSitePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </main>
    }>
      <PrjTSitePageContent />
    </Suspense>
  );
}
