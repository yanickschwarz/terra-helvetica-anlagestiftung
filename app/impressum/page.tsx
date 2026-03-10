export default function ImpressumPage() {
  return (
    <div className="pt-32 pb-24 px-8 md:px-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Impressum</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Betreiberin dieser Website</h2>
          <p>Terra Helvetica Anlagestiftung<br />Bahnhofstrasse 92<br />CH-8500 Frauenfeld</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Kontakt</h2>
          <p>Telefon: <a href="tel:+41433117000" className="underline">+41 43 311 70 00</a><br />
          E-Mail: <a href="mailto:info@terrahelvetica-anlagestiftung.ch" className="underline">info@terrahelvetica-anlagestiftung.ch</a></p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Haftungsausschluss</h2>
          <p>Alle Angaben auf dieser Website wurden sorgfältig geprüft. Die Terra Helvetica Anlagestiftung lehnt jede Haftung für Schäden ab, die durch die Nutzung der hier veröffentlichten Informationen entstehen können.</p>
        </div>
      </div>
    </div>
  )
}
