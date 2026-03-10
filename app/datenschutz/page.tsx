export default function DatenschutzPage() {
  return (
    <div className="pt-32 pb-24 px-8 md:px-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Datenschutzerklärung</h1>
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">1. Verantwortlicher</h2>
          <p>Terra Helvetica Anlagestiftung, Bahnhofstrasse 92, CH-8500 Frauenfeld</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">2. Erhebung und Verarbeitung von Personendaten</h2>
          <p>Wir erheben und verarbeiten personenbezogene Daten nur, soweit dies für die Bereitstellung unserer Website und Dienstleistungen erforderlich ist oder Sie uns ausdrücklich Ihre Einwilligung erteilt haben.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">3. Cookies und Analytics</h2>
          <p>Diese Website verwendet Google Analytics zur Analyse des Nutzerverhaltens. Google Analytics setzt Cookies. Sie können der Nutzung von Cookies widersprechen.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">4. Kontaktformular</h2>
          <p>Wenn Sie uns über das Kontaktformular kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage verwendet und nicht an Dritte weitergegeben.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">5. Ihre Rechte</h2>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten. Richten Sie Ihre Anfrage an: <a href="mailto:info@terrahelvetica-anlagestiftung.ch" className="underline" style={{color:'#2C7873'}}>info@terrahelvetica-anlagestiftung.ch</a></p>
        </section>
      </div>
    </div>
  )
}
