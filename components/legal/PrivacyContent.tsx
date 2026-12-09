import React from "react";
import { Language } from "@/lib/translations";

export function PrivacyContent({ lang }: { lang: Language }) {
  if (lang === "de") {
    return (
      <div className="space-y-6 text-secondary-text">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Datenschutzerklärung
        </h1>
        <p>
          <strong>Stand:</strong> 9. Dezember 2026
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Verantwortlicher
        </h2>
        <p>
          <strong className="text-foreground">
            Marco Preuss – Einzelunternehmen
          </strong>
          <br />
          Augustenburgstraße 8d, 76229 Karlsruhe, Baden-Württemberg, Deutschland
          <br />
          E-Mail:{" "}
          <a
            href="mailto:mpapps@web.de"
            className="text-primary hover:underline"
          >
            mpapps@web.de
          </a>
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Kurzfassung
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <b>
              Kein Nutzerkonto, kein Tracking für Werbung.
              Erste-Partei-Analytics zur App-Verbesserung werden genutzt.
            </b>
          </li>
          <li>
            Dein Ernährungstagebuch (<b>Food-Logs</b>) wird{" "}
            <b>ausschließlich auf deinem Gerät</b> gespeichert. Für die
            KI-Funktionen wird nur die jeweilige Beschreibung übertragen (siehe
            unten).
          </li>
          <li>
            <b>KI-Schätzung (Text, Spracheingabe, Foto):</b> Die Beschreibung
            deiner Mahlzeit, getippt oder per Spracheingabe erkannt, wird an
            eine Supabase Edge Function gesendet und von dort an <b>OpenAI</b>{" "}
            zur Nährwertschätzung übermittelt. Die Edge Function speichert die
            Beschreibung <b>nicht</b>; das Ergebnis wird{" "}
            <b>ausschließlich lokal</b> auf deinem Gerät gespeichert.
          </li>
          <li>
            <b>Apple Health:</b> Du kannst optional Gewichtsdaten mit Apple
            Health synchronisieren (lesen/schreiben). Dieser Datenaustausch
            erfolgt <b>nur lokal</b>; Health-Daten werden <b>nicht</b> an unsere
            Server gesendet.
          </li>
          <li>
            <b>Optionale Bild-Uploads:</b> Foto wird kurzzeitig in einem{" "}
            <b>privaten</b> Supabase-Bucket in <b>eu-central-1 (Frankfurt)</b>{" "}
            gespeichert; eine Edge Function erzeugt eine{" "}
            <b>kurzlebige Signed-URL</b> und übermittelt sie an OpenAI zur
            Nährwertanalyse. Ein <b>automatischer Löschvorgang</b> löscht das
            Bild innerhalb von ~1 Stunde.
          </li>
          <li>
            <b>Barcode-Scan (optional):</b> Scannst du einen Barcode, fragt die
            App die Produktdaten direkt bei der offenen Lebensmitteldatenbank{" "}
            <b>Open Food Facts (Frankreich)</b> ab. Übertragen werden{" "}
            <b>nur der Barcode</b> und, technisch bedingt, deine{" "}
            <b>IP-Adresse</b>. Wir selbst erhalten diese Daten <b>nicht</b>.
          </li>
          <li>
            <b>Spracheingabe (optional):</b> Die App nutzt die Spracherkennung
            von <b>Apple</b>. Dabei kann iOS deine Sprachaufnahme zur Erkennung
            an Apple übertragen. Die Audioaufnahme wird von der App{" "}
            <b>nicht gespeichert</b> und <b>nicht an uns</b> gesendet.
          </li>
          <li>
            <b>Abo (MacroLoop Pro):</b> Kauf und Zahlung laufen über Apple. Zur
            Verwaltung des Abos verarbeitet <b>RevenueCat</b> Kauf- und
            Abodaten mit einer zufällig erzeugten,{" "}
            <b>pseudonymen App-User-ID</b>; kein Name, keine E-Mail-Adresse,
            keine Zahlungsdaten.
          </li>
          <li>
            <b>Rate Limiting:</b> zur Missbrauchsabwehr verarbeiten wir die{" "}
            <b>IP-Adresse</b> über Upstash Redis in{" "}
            <b>eu-central-1 (Frankfurt, AWS)</b>. Die Zähler sind{" "}
            <b>kurzlebig (~60 s)</b> und werden <b>nicht</b> mit In-App-Daten
            verknüpft.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Welche Daten verarbeiten wir?
        </h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <b>Auf dem Gerät (on-device):</b> dein Ernährungstagebuch (Food-Logs:
            Texte, Mengen, Nährwerte). Das Tagebuch wird nur auf deinem Gerät
            gespeichert; für die KI-Funktionen werden nur die unten genannten
            Angaben übertragen.
          </li>
          <li>
            <b>KI-Schätzung per Text oder Spracheingabe:</b> Die Beschreibung
            deiner Mahlzeit (getippt oder per Spracheingabe erkannt) und die
            App-Sprache werden per TLS an eine Supabase Edge Function gesendet
            und von dort an <b>OpenAI</b> zur Nährwertschätzung übermittelt. Die
            ermittelten Nährwertinfos werden an dein Gerät zurückgesendet und{" "}
            <b>ausschließlich lokal</b> gespeichert. Die Edge Function speichert
            die Beschreibung nicht.
          </li>
          <li>
            <b>Apple Health (optional):</b> Wenn du die Verbindung aktivierst,
            liest und schreibt die App Gewichtsdaten in Apple Health. Die
            Datenverarbeitung erfolgt ausschließlich lokal auf dem Gerät. Wir
            übertragen keine Health-Daten auf externe Server und verwenden sie
            nicht für Werbung oder Analytics.
          </li>
          <li>
            <b>Optionaler Bild-Upload (User Content):</b> kurzfristige
            Speicherung in Supabase (<b>eu-central-1, Frankfurt</b>) zur
            Analyse. Eine eingegebene Beschreibung wird zusammen mit dem Bild
            übermittelt. Bitte lade keine Bilder hoch, die Personen oder
            persönliche Informationen/EXIF enthalten.
          </li>
          <li>
            <b>Zutaten bearbeiten und Zutatenvorschläge (KI):</b> Änderst du die
            Zutaten eines Eintrags oder Favoriten, werden die Zutatenliste (Name,
            Menge, Einheit sowie die bisherigen Nährwerte je Zutat) und die
            App-Sprache zur Neuberechnung an eine Supabase Edge Function und von
            dort an <b>OpenAI</b> gesendet. Rufst du Zutatenvorschläge ab, werden
            zusätzlich der Titel der Mahlzeit, ausgeschlossene und bereits
            vorgeschlagene Zutaten sowie dein <b>Tagesfortschritt</b> bei
            Kalorien, Protein und Ballaststoffen (Anteil am Ziel, verbleibende
            Mengen) übertragen. Die Edge Functions speichern diese Angaben nicht.
          </li>
          <li>
            <b>Barcode-Scan (optional):</b> Erkennt die Kamera einen Barcode,
            sendet die App diesen Barcode direkt von deinem Gerät an Open Food
            Facts (world.openfoodfacts.org), um Produktname und Nährwerte
            abzurufen. Dabei werden technisch bedingt deine <b>IP-Adresse</b>{" "}
            und eine Kennung der App (Name, Version und unsere Kontaktadresse;
            keine Geräte- oder Nutzerkennung) übertragen. Die abgerufenen
            Produktdaten speichert die App in einem Zwischenspeicher auf deinem
            Gerät. Trägst du ein Produkt ein, wird es wie jeder andere Eintrag{" "}
            <b>nur auf deinem Gerät</b> gespeichert. Den Barcode speichern wir
            nicht im Eintrag und senden ihn nicht an unsere Analytics.
          </li>
          <li>
            <b>Spracheingabe (optional):</b> Erlaubst du Mikrofon und
            Spracherkennung, wandelt die Spracherkennung von Apple
            (Speech-Framework von iOS) deine Sprache in Text um. Die App lässt
            dabei die Erkennung auf Apples Servern zu; je nach Gerät und Sprache
            überträgt iOS die Audioaufnahme dafür an <b>Apple</b>. Apple
            verarbeitet sie nach seinen eigenen Datenschutzbestimmungen. Die
            App speichert die Audioaufnahme nicht und sendet sie nicht an uns.
            Der erkannte Text landet im Eingabefeld und wird wie getippter Text
            behandelt.
          </li>
          <li>
            <b>Abonnement (MacroLoop Pro):</b> Kauf und Zahlung laufen
            ausschließlich über Apple (In-App-Käufe). Um dein Abo zu prüfen und
            zu verwalten, nutzt die App <b>RevenueCat</b>. Dabei werden eine
            zufällig erzeugte, <b>pseudonyme App-User-ID</b> (ohne Name oder
            E-Mail-Adresse), Kauf- und Abodaten
            (z. B. gekauftes Produkt, Kauf- und Ablaufzeitpunkt, Abo-Status)
            und technisch bedingt deine <b>IP-Adresse</b> übertragen. Wir legen
            kein Nutzerkonto an und geben RevenueCat weder Namen noch
            E-Mail-Adresse. Zahlungsdaten erhalten weder wir noch RevenueCat.
          </li>
          <li>
            <b>Technisch erforderlich für Ratelimiting (Sicherheit):</b>{" "}
            <b>IP-Adresse</b>, Zeitstempel und ein Zähler werden über Upstash
            Redis in <b>eu-central-1 (Frankfurt, AWS)</b> verarbeitet, um
            Missbrauch zu verhindern und den stabilen Betrieb sicherzustellen.
            Keine Profilbildung oder Marketingnutzung; keine Verknüpfung mit
            deinen In-App-Food-Logs.
          </li>
          <li>
            <b>App-Nutzung & Analytics:</b> Standard-Geräteinformationen,
            App-Lebenszyklus-Ereignisse und <b>pseudonyme Interaktionsdaten</b>,
            verknüpft mit der zufällig erzeugten App-User-ID (siehe
            Abonnement), zur Produktverbesserung und um Fehler zu erkennen
            (z. B. feste Fehlernamen, wenn eine KI-Schätzung fehlschlägt). Bei
            der Übermittlung wird technisch bedingt deine <b>IP-Adresse</b> an
            PostHog übertragen; PostHog kann daraus einen ungefähren Standort
            (Land, Stadt) ableiten. Inhalte deiner Einträge (Mahlzeiten und
            Lebensmittelnamen, Gewicht, Nährwerte, Gesundheitsdaten),
            hochgeladene Bilder, Namen oder E-Mail-Adressen werden nicht an
            PostHog gesendet.
          </li>
          <li>
            <b>Support-Website:</b> Beim Aufruf unserer Webseiten (gehostet bei
            Vercel) kann der Hoster aus Sicherheitsgründen <i>IP-Adressen</i>{" "}
            und Zugriffslogs verarbeiten.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Zwecke und Rechtsgrundlagen
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <b>
              App-Funktion (KI-Schätzung aus Text, Spracheingabe oder Foto,
              Neuberechnung, Zutatenvorschläge):
            </b>{" "}
            Vertragserfüllung/vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b
            DSGVO).
          </li>
          <li>
            <b>App-Funktion (Barcode-Scan):</b> Vertragserfüllung (Art. 6 Abs. 1
            lit. b DSGVO).
          </li>
          <li>
            <b>App-Funktion (Spracheingabe):</b> Vertragserfüllung (Art. 6 Abs.
            1 lit. b DSGVO).
          </li>
          <li>
            <b>Abo-Verwaltung (RevenueCat):</b> Vertragserfüllung (Art. 6 Abs. 1
            lit. b DSGVO).
          </li>
          <li>
            <b>IT-Sicherheit/Betrieb (Ratelimiting & Hosting-Logs):</b>{" "}
            berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).
          </li>
          <li>
            <b>Produktverbesserung & Fehlererkennung (Analytics):</b>{" "}
            berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO), um die
            App-Erfahrung zu optimieren und Fehler zu erkennen.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          So funktioniert die Bildanalyse (Funktionsablauf)
        </h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Upload des Bildes per TLS in einen <b>nicht öffentlichen</b>{" "}
            Supabase-Storage-Bucket (<b>eu-central-1, Frankfurt</b>).
          </li>
          <li>
            Supabase Edge Function erzeugt eine <b>kurzlebige Signed-URL</b> für
            dieses Bild.
          </li>
          <li>
            Die Edge Function übermittelt <b>Signed-URL + Prompt</b> an{" "}
            <b>OpenAI</b> zur Auswertung.
          </li>
          <li>
            Die ermittelten Nährwertinfos werden an die Edge Function
            zurückgesendet und anschließend <b>ausschließlich lokal</b> auf
            deinem Gerät gespeichert.
          </li>
          <li>
            Ein automatischer Löschvorgang <b>entfernt das Bild</b> aus dem
            Storage in der Regel innerhalb von <b>~1 Stunde</b>.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Empfänger / Auftragsverarbeiter
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <b>Supabase, Inc.</b> — privater Storage-Bucket & Signed-URLs;
            Region: <b>eu-central-1 (Frankfurt)</b>. Edge Functions, die
            KI-Anfragen an OpenAI weiterleiten.
          </li>
          <li>
            <b>OpenAI</b> — API für die Nährwertschätzung aus Text und Foto, die
            Neuberechnung und Zutatenvorschläge.{" "}
            <i>Keine Trainingsnutzung der API-Daten by default</i>;
            Eingaben/Ausgaben können bis zu <b>30 Tage</b> zu
            Missbrauchsabwehr-Zwecken vorgehalten werden.
          </li>
          <li>
            <b>Upstash, Inc.</b> — Managed Redis für Ratelimiting; Region:{" "}
            <b>eu-central-1 (Frankfurt, AWS)</b>. Speichert nur kurzlebige
            Zähler (IP, Zeitstempel) zur Fair-Use/Abuse-Prevention.
          </li>
          <li>
            <b>PostHog, Inc.</b> — Erste-Partei-Produktanalytics; Region:{" "}
            <b>EU (Frankfurt) / USA</b>. Verarbeitet pseudonyme Nutzungsdaten,
            verknüpft mit der App-User-ID, und technisch bedingt die
            IP-Adresse.
          </li>
          <li>
            <b>RevenueCat, Inc.</b> — Verwaltung der In-App-Abos (Kaufprüfung,
            Abo-Status) als <b>Auftragsverarbeiter</b>; Region: <b>USA</b>.
            Verarbeitet eine pseudonyme App-User-ID sowie Kauf- und Abodaten.
            Datenschutzerklärung:{" "}
            <a
              href="https://www.revenuecat.com/privacy"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.revenuecat.com/privacy
            </a>
          </li>
          <li>
            <b>Vercel Inc.</b> — Hosting & CDN für die Webseite. Region:
            Global/USA. Speichert Access-Logs (IPs) zu Sicherheitszwecken.
            (SCCs/DPF).
          </li>
          <li>
            <b>Open Food Facts</b> (gemeinnütziger Verein nach französischem
            Recht, Saint-Maur-des-Fossés, Frankreich) — offene
            Lebensmitteldatenbank; erhält beim Barcode-Scan den Barcode und deine
            IP-Adresse und verarbeitet sie als{" "}
            <b>eigener Verantwortlicher, nicht in unserem Auftrag</b> (kein
            Auftragsverarbeiter). Laut seiner Datenschutzerklärung bewahrt Open
            Food Facts Zugriffsprotokolle mit IP-Adresse bis zu <b>3 Jahre</b>{" "}
            auf:{" "}
            <a
              href="https://world.openfoodfacts.org/privacy"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://world.openfoodfacts.org/privacy
            </a>
          </li>
          <li>
            <b>Apple</b> — Abwicklung von In-App-Käufen über den App Store und
            Spracherkennung (Speech-Framework von iOS); verarbeitet diese Daten
            nach seinen eigenen Datenschutzbestimmungen, nicht in unserem
            Auftrag:{" "}
            <a
              href="https://www.apple.com/legal/privacy/"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.apple.com/legal/privacy/
            </a>
          </li>
        </ul>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Übermittlung in Drittländer
        </h2>
        <p>
          Unsere Dienstleister haben ihren Sitz in den USA. Obwohl Daten für
          Storage und Ratelimiting <b>in der EU (Frankfurt, eu-central-1)</b>{" "}
          gespeichert werden, kann ein <b>Remote-Zugriff aus den USA</b> nicht
          ausgeschlossen werden. Übermittlungen/Zugriffe stützen wir auf
          geeignete Garantien (insb. EU-Standardvertragsklauseln, SCCs). Open
          Food Facts hat seinen Sitz in der EU (Frankreich).
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Speicherdauer
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <b>Bilder bei Supabase:</b> automatischer Löschvorgang{" "}
            <b>&lt; 1 Stunde</b> nach Upload.
          </li>
          <li>
            <b>Beschreibungen und Zutatenangaben für die KI-Funktionen:</b>{" "}
            werden von den Edge Functions nicht gespeichert; bei OpenAI bis zu{" "}
            <b>30 Tage</b> zur Missbrauchsabwehr (siehe Empfänger).
          </li>
          <li>
            <b>Ratelimiting-Zähler (Upstash):</b> <b>kurzlebig</b> und verfallen
            automatisch mit dem Sliding-Window (<b>~60 Sekunden</b>). Systemlogs
            des Anbieters können abweichen (Sicherheits-/Betriebszwecke).
          </li>
          <li>
            <b>Produktdaten-Zwischenspeicher (Barcode-Scan):</b> auf deinem
            Gerät, höchstens <b>500 Produkte</b>, gefundene Produkte bis zu{" "}
            <b>30 Tage</b>, sonst <b>1 Tag</b>; wird mit der App gelöscht und
            kann vom System jederzeit geleert werden.
          </li>
          <li>
            <b>Sprachaufnahmen:</b> werden von der App nicht gespeichert.
          </li>
          <li>
            <b>Food-Logs:</b> verbleiben ausschließlich auf deinem Gerät, bis du
            sie löschst oder die App entfernst.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Sicherheit
        </h2>
        <p>
          TLS-Transportverschlüsselung, private Buckets mit Signed-URLs,
          Datenminimierung, kurze Aufbewahrungsfristen.
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Kein Tracking für Fremdwerbung
        </h2>
        <p>
          Wir nutzen Analysedaten ausschließlich selbst (First-Party). Es gibt
          keine Werbe-SDKs, kein Profiling für Dritte, kein
          Device-Fingerprinting und kein Cross-App-Tracking (ATT).
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Rechte der betroffenen Personen
        </h2>
        <p>
          Du hast nach DSGVO insbesondere Rechte auf Auskunft, Berichtigung,
          Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch.
          Außerdem kannst du dich bei einer Aufsichtsbehörde beschweren, z. B.
          beim{" "}
          <a
            href="https://www.baden-wuerttemberg.datenschutz.de/"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            LfDI Baden-Württemberg
          </a>
          .
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Kontakt</h2>
        <p>
          Bei Fragen oder zur Ausübung deiner Rechte:{" "}
          <a
            href="mailto:mpapps@web.de"
            className="text-primary hover:underline"
          >
            mpapps@web.de
          </a>
        </p>

        <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
          Änderungen
        </h2>
        <p>
          Wir passen diese Erklärung an, wenn sich Technik, Rechtslage oder
          unser Dienst ändern. Die aktuelle Fassung ist hier veröffentlicht.
        </p>

        <hr className="my-8 border-border" />
        <p className="text-sm text-secondary-text/80">
          Transparenzhinweise zu Dienstleistern:
          <br />
          Supabase — private Buckets & kurzlebige Signed-URLs (eu-central-1,
          Frankfurt); Scheduler für Löschvorgänge; Edge Functions für
          KI-Anfragen.
          <br />
          OpenAI — API ohne Trainingsnutzung by default; bis zu 30-tägige
          Aufbewahrung zu Abuse-Monitoring.
          <br />
          Upstash — Managed Redis für kurzlebige Ratelimit-Zähler (eu-central-1,
          Frankfurt, AWS).
          <br />
          PostHog — Produktanalytics (EU).
          <br />
          RevenueCat — Abo-Verwaltung mit pseudonymer App-User-ID (USA);
          Auftragsverarbeiter.
          <br />
          Apple — In-App-Käufe und Spracherkennung; nach Apples eigenen
          Datenschutzbestimmungen.
          <br />
          Vercel — Hosting & CDN (Global/USA); kann IP-Adressen aus
          Sicherheitsgründen protokollieren.
          <br />
          Open Food Facts — offene Produktdatenbank (Frankreich); Abfrage nur
          beim Scannen eines Barcodes; eigener Verantwortlicher.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-secondary-text">
      <h1 className="text-3xl font-bold text-foreground mb-4">
        Privacy Policy
      </h1>
      <p>
        <strong>Effective:</strong> December 9, 2026
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        Controller
      </h2>
      <p>
        <strong className="text-foreground">
          Marco Preuss – Sole Proprietor
        </strong>
        <br />
        Augustenburgstraße 8d, 76229 Karlsruhe, Baden-Württemberg, Germany
        <br />
        Email:{" "}
        <a href="mailto:mpapps@web.de" className="text-primary hover:underline">
          mpapps@web.de
        </a>
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Summary</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <b>
            No user accounts, no tracking for advertising. First-party analytics
            are used for product improvement.
          </b>
        </li>
        <li>
          Your food diary (<b>food logs</b>) is stored <b>on device only</b>.
          For the AI features, only the respective description is transmitted
          (see below).
        </li>
        <li>
          <b>AI estimation (text, voice input, photo):</b> The description of
          your meal, typed or recognized via voice input, is sent to a Supabase
          Edge Function and forwarded from there to <b>OpenAI</b> for nutrition
          estimation. The Edge Function does <b>not</b> store the description;
          the result is stored <b>locally only</b> on your device.
        </li>
        <li>
          <b>Apple Health:</b> You can optionally sync weight data with Apple
          Health (read/write). This data exchange happens <b>locally only</b>;
          Health data is <b>never</b> sent to our servers.
        </li>
        <li>
          <b>Optional photo upload:</b> image stored briefly in a <b>private</b>{" "}
          Supabase bucket in <b>eu-central-1 (Frankfurt)</b>; an Edge Function
          creates a <b>short-lived signed URL</b> and sends it to OpenAI for
          nutrition analysis. An <b>automatic delete job</b>{" "}
          <b>deletes the image within ~1 hour</b>.
        </li>{" "}
        <li>
          <b>Barcode scan (optional):</b> When you scan a barcode, the app looks
          up the product directly in the open food database{" "}
          <b>Open Food Facts (France)</b>. Only the <b>barcode</b> and, for
          technical reasons, your <b>IP address</b> are transmitted. We do{" "}
          <b>not</b> receive this data ourselves.
        </li>
        <li>
          <b>Voice input (optional):</b> The app uses <b>Apple</b>&apos;s speech
          recognition. iOS may send your voice recording to Apple for
          recognition. The app does <b>not store</b> the audio and does{" "}
          <b>not send it to us</b>.
        </li>
        <li>
          <b>Subscription (MacroLoop Pro):</b> Purchases and payment are handled
          by Apple. To manage your subscription, <b>RevenueCat</b> processes
          purchase and subscription data with a randomly generated,{" "}
          <b>pseudonymous app user ID</b>; no name, no email address, no
          payment data.
        </li>
        <li>
          <b>Rate limiting:</b> we process the <b>IP address</b> for abuse
          prevention using Upstash Redis in <b>eu-central-1 (Frankfurt, AWS)</b>
          . Counters are <b>short-lived (~60 s window)</b> and not linked to
          in-app data.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        Data we process
      </h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>
          <b>On device:</b> your food diary (food logs: text, amounts,
          nutrition). The diary is stored on your device only; for the AI
          features, only the data listed below is transmitted.
        </li>
        <li>
          <b>AI estimation via text or voice input:</b> The description of your
          meal (typed or recognized via voice input) and the app language are
          sent over TLS to a Supabase Edge Function and forwarded from there to{" "}
          <b>OpenAI</b> for nutrition estimation. The estimated nutrition is
          sent back to your device and stored <b>locally only</b>. The Edge
          Function does not store the description.
        </li>
        <li>
          <b>Apple Health (optional):</b> If you enable the connection, the app
          reads and writes weight data to Apple Health. The data processing
          occurs locally on your device only. We do not transmit Health data to
          external servers, nor do we use it for advertising or analytics.
        </li>
        <li>
          <b>Optional photo (User Content):</b> temporarily stored in Supabase (
          <b>eu-central-1, Frankfurt</b>) to enable analysis. Any description
          you enter is sent along with the image. Please avoid uploading images
          of people or personal data/EXIF.
        </li>
        <li>
          <b>Editing ingredients and ingredient suggestions (AI):</b> If you
          change the ingredients of an entry or favorite, the ingredient list
          (name, amount, unit and the previous nutrition values per ingredient)
          and the app language are sent to a Supabase Edge Function and from
          there to <b>OpenAI</b> for recalculation. If you request ingredient
          suggestions, the meal title, excluded and already suggested
          ingredients and your <b>daily progress</b> for calories, protein and
          fiber (share of goal, remaining amounts) are transmitted as well. The
          Edge Functions do not store this data.
        </li>
        <li>
          <b>Barcode scan (optional):</b> When the camera detects a barcode, the
          app sends this barcode directly from your device to Open Food Facts
          (world.openfoodfacts.org) to retrieve the product name and nutrition
          facts. For technical reasons, your <b>IP address</b> and an app
          identifier (name, version and our contact address; no device or user
          identifier) are transmitted. The app keeps the retrieved product data
          in a cache on your device. If you log a product, it is stored{" "}
          <b>on your device only</b>, like any other entry. We do not store the
          barcode in the entry and do not send it to our analytics.
        </li>
        <li>
          <b>Voice input (optional):</b> If you allow microphone and speech
          recognition access, Apple&apos;s speech recognition (the iOS Speech
          framework) converts your speech to text. The app allows recognition on
          Apple&apos;s servers; depending on device and language, iOS sends the
          audio to <b>Apple</b> for this purpose. Apple processes it under its
          own privacy policy. The app does not store the audio and does not send
          it to us. The recognized text is placed in the input field and treated
          like typed text.
        </li>
        <li>
          <b>Subscription (MacroLoop Pro):</b> Purchases and payment are handled
          exclusively by Apple (in-app purchases). To verify and manage your
          subscription, the app uses <b>RevenueCat</b>. A randomly generated{" "}
          <b>pseudonymous app user ID</b> (without name or email address),
          purchase and subscription data (e.g.
          product purchased, purchase and expiry time, subscription status) and,
          for technical reasons, your <b>IP address</b> are transmitted. We do
          not create a user account and do not give RevenueCat your name or
          email address. Neither we nor RevenueCat receive payment data.
        </li>
        <li>
          <b>Technically necessary for rate limiting (security):</b>{" "}
          <b>IP address</b>, timestamps and a counter processed via Upstash
          Redis in <b>eu-central-1 (Frankfurt, AWS)</b> to prevent abuse and
          ensure service stability. No profiling or marketing use; no linkage to
          in-app food logs.
        </li>
        <li>
          <b>App Usage & Analytics:</b> Standard device information, app
          lifecycle events, and <b>pseudonymous interaction data</b>, linked to
          the randomly generated app user ID (see Subscription), for product
          improvement and to detect errors (e.g. fixed error names when an AI
          estimate fails). For technical reasons, your <b>IP address</b> is
          transmitted to PostHog when this data is sent; PostHog may derive an
          approximate location (country, city) from it. The contents of your
          entries (meals and food names, weight, nutrition values, health
          data), uploaded images, names, and email addresses are not sent to
          PostHog.
        </li>
        <li>
          <b>Support website:</b> When visiting our websites (hosted by Vercel),
          the hoster may process <i>IP addresses</i> and access logs for
          security purposes.
        </li>
      </ol>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        Purposes & legal bases
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <b>
            App functionality (AI estimation from text, voice input or photo,
            recalculation, ingredient suggestions):
          </b>{" "}
          performance of contract (Art. 6(1)(b) GDPR).
        </li>
        <li>
          <b>App functionality (barcode scan):</b> performance of contract (Art.
          6(1)(b) GDPR).
        </li>
        <li>
          <b>App functionality (voice input):</b> performance of contract (Art.
          6(1)(b) GDPR).
        </li>
        <li>
          <b>Subscription management (RevenueCat):</b> performance of contract
          (Art. 6(1)(b) GDPR).
        </li>
        <li>
          <b>Security/operations (rate limiting & hosting logs):</b> legitimate
          interests (Art. 6(1)(f) GDPR).
        </li>
        <li>
          <b>Product Analytics & Diagnostics:</b> legitimate interests (Art.
          6(1)(f) GDPR) to optimize the app experience and detect errors.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        How the image analysis works (functionality)
      </h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>
          The image is uploaded over TLS to a <b>non-public</b> Supabase storage
          bucket (<b>eu-central-1, Frankfurt</b>).
        </li>
        <li>
          A Supabase Edge Function generates a <b>short-lived signed URL</b> for
          that image.
        </li>
        <li>
          The Edge Function sends the signed URL + a text prompt to{" "}
          <b>OpenAI</b> (image analysis).
        </li>
        <li>
          OpenAI returns estimated nutrition; we send these results back to your
          device and store them <b>locally only</b>.
        </li>
        <li>
          An automatic delete job <b>deletes the stored image</b> from Supabase
          typically within <b>~1 hour</b>.
        </li>{" "}
      </ol>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        Recipients / Processors
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <b>Supabase, Inc.</b> — private storage bucket & signed URLs; region:{" "}
          <b>eu-central-1 (Frankfurt)</b>. Edge Functions that forward AI
          requests to OpenAI.
        </li>
        <li>
          <b>OpenAI</b> — API for nutrition estimation from text and photos,
          recalculation and ingredient suggestions.{" "}
          <i>No training on API data by default</i>; inputs/outputs may be
          retained for up to <b>30 days</b> for abuse prevention.
        </li>
        <li>
          <b>Upstash, Inc.</b> — managed Redis for rate limiting; region:{" "}
          <b>eu-central-1 (Frankfurt, AWS)</b>. Stores short-lived counters (IP,
          timestamp) only for abuse/fair-use protection.
        </li>
        <li>
          <b>PostHog, Inc.</b> — first-party product analytics; region:{" "}
          <b>EU (Frankfurt) / US</b>. Processes pseudonymous usage data linked
          to the app user ID and, for technical reasons, the IP address.
        </li>
        <li>
          <b>RevenueCat, Inc.</b> — in-app subscription management (purchase
          verification, subscription status) as a <b>processor</b>; region:{" "}
          <b>US</b>. Processes a pseudonymous app user ID and purchase and
          subscription data. Privacy policy:{" "}
          <a
            href="https://www.revenuecat.com/privacy"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.revenuecat.com/privacy
          </a>
        </li>
        <li>
          <b>Vercel Inc.</b> — Hosting & CDN for the website. Region:
          Global/USA. Stores access logs (IPs) for security purposes.
          (SCCs/DPF).
        </li>
        <li>
          <b>Open Food Facts</b> (non-profit association under French law,
          Saint-Maur-des-Fossés, France) — open food database; receives the
          barcode and your IP address when you scan a barcode and processes them
          as an <b>independent controller, not on our behalf</b> (not a
          processor). According to its privacy policy, Open Food Facts keeps
          access logs including IP addresses for up to <b>3 years</b>:{" "}
          <a
            href="https://world.openfoodfacts.org/privacy"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://world.openfoodfacts.org/privacy
          </a>
        </li>
        <li>
          <b>Apple</b> — processing of in-app purchases via the App Store and
          speech recognition (iOS Speech framework); processes this data under
          its own privacy policy, not on our behalf:{" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.apple.com/legal/privacy/
          </a>
        </li>
      </ul>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        International transfers
      </h2>
      <p>
        Our providers are US-based. While data at rest for storage and rate
        limiting is kept in the EU (<b>Frankfurt, eu-central-1</b>), remote
        access from the US cannot be excluded. Transfers rely on appropriate
        safeguards such as the EU Standard Contractual Clauses (SCCs). Open Food
        Facts is based in the EU (France).
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Retention</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <b>Images on Supabase:</b> automatic deletion, <b>&lt; 1 hour</b>{" "}
          after upload.
        </li>{" "}
        <li>
          <b>Descriptions and ingredient data for the AI features:</b> not
          stored by the Edge Functions; at OpenAI up to <b>30 days</b> for abuse
          prevention (see Recipients / Processors).
        </li>
        <li>
          <b>Rate limiting counters (Upstash):</b> short-lived and expire
          automatically with the sliding-window (<b>~60 seconds</b>). Provider
          system logs may have different retention for security/operations.
        </li>
        <li>
          <b>Product data cache (barcode scan):</b> on your device, at most{" "}
          <b>500 products</b>, products found for up to <b>30 days</b>,
          otherwise <b>1 day</b>; deleted with the app and may be cleared by the
          system at any time.
        </li>
        <li>
          <b>Voice recordings:</b> not stored by the app.
        </li>
        <li>
          <b>Food logs:</b> remain on your device until you delete them or
          remove the app.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Security</h2>
      <p>
        Transport encryption (TLS), private buckets with signed URLs, data
        minimization, and short retention windows.
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        No tracking/ads
      </h2>
      <p>
        We use analytics data exclusively for ourselves (first-party). There are
        no ad SDKs, no third-party profiling, no device fingerprinting, and no
        cross-app tracking (ATT).
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">
        Your rights
      </h2>
      <p>
        You can exercise your GDPR rights (access, rectification, deletion,
        restriction, portability, objection) by contacting us at the email
        above. You may lodge a complaint with a supervisory authority.
      </p>

      <h2 className="text-xl font-bold text-foreground mt-8 mb-4">Changes</h2>
      <p>
        We may update this notice as technology, law, or our service changes.
        The current version is published here.
      </p>

      <hr className="my-8 border-border" />
      <p className="text-sm text-secondary-text/80">
        Transparency notes on service providers:
        <br />
        Supabase — private buckets & short-lived signed URLs (eu-central-1,
        Frankfurt); scheduler for deletion jobs; Edge Functions for AI
        requests.
        <br />
        OpenAI — API without training use by default; up to 30-day retention for
        abuse monitoring.
        <br />
        Upstash — managed Redis for short-lived rate-limit counters
        (eu-central-1, Frankfurt, AWS).
        <br />
        PostHog — product analytics (EU).
        <br />
        RevenueCat — subscription management with a pseudonymous app user ID
        (US); processor.
        <br />
        Apple — in-app purchases and speech recognition; under Apple&apos;s own
        privacy policy.
        <br />
        Vercel — Hosting & CDN (Global/USA); may log IP addresses for security.
        <br />
        Open Food Facts — open product database (France); queried only when you
        scan a barcode; independent controller.
      </p>
    </div>
  );
}
