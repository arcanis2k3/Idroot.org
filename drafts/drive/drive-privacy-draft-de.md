# IDroot Drive – Datenschutzerklärung (Entwurf, deutsche Fassung, maßgeblich)

ENTWURF zur rechtlichen Prüfung. Dieses Dokument ersetzt Teil B des früheren Sammelentwurfs. Angaben in [eckigen Klammern] müssen von Ihnen entschieden oder ergänzt werden. Veröffentlichung unter drive.idroot.org/privacy [BITTE FESTLEGEN: Adresse].

---

**1. Geltung und Verhältnis zur Hauptdatenschutzerklärung.** Diese Drive-Datenschutzerklärung gilt zusätzlich zur Datenschutzerklärung von IDroot unter idroot.org („Hauptdatenschutzerklärung“) für die Nutzung von IDroot Drive unter drive.idroot.org. Verantwortlicher, Kontakt, Ihre Rechte (Auskunft, Berichtigung, Löschung, Einschränkung, Übertragbarkeit, Widerspruch, Beschwerde bei einer Aufsichtsbehörde) und die allgemeinen Angaben zu Auftragsverarbeitern und Übermittlungen stehen in der Hauptdatenschutzerklärung [BITTE VERLINKEN]. Hier stehen nur die Angaben, die das Drive betreffen.

**2. Überblick.** Das Drive ist ein Ende-zu-Ende-verschlüsselter Arbeitsbereich.

| Daten | Zweck | Rechtsgrundlage | Speicherdauer |
|---|---|---|---|
| Konto-ID, E-Mail, Sitzungsdaten | Anmeldung, Zugriffskontrolle | Art. 6 Abs. 1 lit. b | Kontodauer + 30 Tage |
| Verschlüsselte Dateien (zufällige 16-Byte-Datei-ID, verschlüsselter Inhalt) | Speicherung Ihrer Dateien | Art. 6 Abs. 1 lit. b | Bis zur endgültigen Löschung durch Sie, höchstens 45 Tage nach dem Verschieben in den Papierkorb, oder bis zur Kontoschließung |
| Verschlüsselter Katalog (Namen, Ordner, Typen) | Anzeige Ihrer Dateien | Art. 6 Abs. 1 lit. b | wie oben |
| Umhüllter Tresor-Schlüssel, Schlüsselableitungs-Einstellungen (Salt, Iterationen) | Entsperren des Tresors auf Ihrem Gerät | Art. 6 Abs. 1 lit. b | wie oben |
| Dateigrößen, Upload-Zeitpunkte, Upload-Status | Kontingent, Betrieb, Missbrauchsabwehr | Art. 6 Abs. 1 lit. b, lit. f | wie oben |
| IP-Adresse, Zeit, Anfrage, User-Agent (Server-Logs) | Sicherheit, Fehlersuche | Art. 6 Abs. 1 lit. f | 90 Tage |
| Aktivitätsdaten: Konto-Kennung, Tag, Beginn und Ende von Besuchen, genutzte Funktion aus einer festen Liste (pseudonym, siehe Ziffer 10) | Betrieb, Kapazitätsplanung, Verbesserung des Dienstes | Art. 6 Abs. 1 lit. f | 120 Tage, danach nur noch Summen ohne Konto-Kennung |
| Tageszähler ohne Konto-Kennung (Uploads, Downloads, Fehler, fehlgeschlagene Anmeldungen, siehe Ziffer 10) | Betrieb, Fehlererkennung, Sicherheit | Art. 6 Abs. 1 lit. f | etwa 800 Tage |
| Profilbild (nur wenn Sie eines veröffentlichen) | Anzeige; automatische Moderation | Art. 6 Abs. 1 lit. b, lit. f | [BITTE ERGÄNZEN] |

**3. Was der Betreiber nicht sehen kann.** Dateiinhalte, Dateinamen, Ordnernamen und Dateitypen werden auf Ihrem Gerät mit Schlüsseln verschlüsselt, die der Server nicht besitzt. Die Tresor-Passphrase wird nie an den Server gesendet. Der Server kann diese Daten daher weder lesen, durchsuchen, auswerten noch wiederherstellen.

**4. Speicherung und Auftragsverarbeiter.** Verschlüsselte Dateien werden in Cloudflare R2 gespeichert, an dem Ort, den Sie beim Anlegen Ihres Tresors wählen. Speicherung in der EU und in den USA ist durch die Jurisdiktion beschränkt; andere Standorte sind, soweit angeboten, nur eine Präferenz. Ihre Wahl gilt für den Tresor fest. Cloudflare hält mehrere Kopien innerhalb der gewählten Region vor, um Hardwareausfälle abzufangen; diese Kopien sind keine Sicherungen, und der Betreiber führt keine gesonderten Sicherungen oder einen Versionsverlauf. Cloudflare handelt als Auftragsverarbeiter (AVV; EU-US Data Privacy Framework und Standardvertragsklauseln, wie in der Hauptdatenschutzerklärung). Die API- und Kontodaten (Konto, verschlüsselter Katalog und umhüllte Schlüssel) werden unabhängig vom gewählten Dateispeicherort von der IONOS SE in Deutschland gehostet. Uploads und Downloads laufen über kurzlebige signierte Links direkt mit dem Speicher; die verschlüsselten Daten laufen über Ihren Browser oder Ihre App, nicht über den Server des Betreibers. Werden später weitere Speicheranbieter hinzugefügt, werden sie hier und in der Hauptdatenschutzerklärung genannt.

**5. Profilbilder und Sightengine (nur für Profilbilder).**
- **Was und wann:** Nur wenn Sie ein Profilbild veröffentlichen möchten, wird das Bild zur automatischen Prüfung an Sightengine gesendet. Dateien aus Ihrem Drive werden nie gesendet.
- **Auftragsverarbeiter:** Sightengine wird von der Kozelo SAS, 16 bis rue d’Odessa, Boite 37, 75014 Paris, Frankreich, betrieben. Sie handelt als Auftragsverarbeiterin auf Grundlage eines Data Processing Addendum (Art. 28 DSGVO).
- **Was geprüft wird:** Das automatische System prüft, ob das Bild unzulässige Inhalte enthält (z. B. Nacktheit, Gewalt, Hass, rechtswidrige Inhalte). Es dient dazu, das Bild freizugeben oder abzulehnen. Es wird nicht verwendet, um Sie zu identifizieren.
- **Automatisierte Entscheidung:** Das Bild wird vom automatischen System freigegeben oder abgelehnt. Bei Ablehnung wird es nicht veröffentlicht. Sie können sofort über die Schaltfläche „Menschliche Prüfung anfordern“ eine menschliche Überprüfung verlangen und Ihren Standpunkt darlegen. Später ist das auf der Seite support.idroot.org/appeal oder per E-Mail an contact@idroot.org möglich.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Verhinderung rechtswidriger und schädlicher Inhalte) und Art. 6 Abs. 1 lit. b. Sie können nach Art. 21 widersprechen; dann kann Ihr Bild nicht veröffentlicht werden.
- **Speicherung bei Sightengine:** Sightengine löscht Bilder standardmäßig nach der Verarbeitung. Eine Datei wird nur behalten, wenn eine Funktion genutzt wird, die sie speichert (Human-Review-Workflow, Feedback-API, Near-Duplicate-Listen oder Upload-API, Video-Schwärzung). IDroot nutzt keine davon. [BITTE BESTÄTIGEN, dass keine davon im Konto aktiviert ist.]
- **Verarbeitungsort:** Sightengine hat seinen Sitz in Frankreich. Je nach Verfügbarkeit kann es das Bild in der EU (Frankreich, Deutschland, Irland, Finnland), den USA oder Kanada verarbeiten. Findet eine Übermittlung außerhalb des EWR statt, wird sie durch die Standardvertragsklauseln im Data Processing Addendum von Sightengine abgesichert (Art. 46 Abs. 2 lit. c DSGVO). Sie können der Veröffentlichung eines Profilbilds jederzeit widersprechen; dann wird das Bild nicht gesendet.
- **Speicherung bei IDroot:** [BITTE ERGÄNZEN: freigegebene Bilder bis Sie sie entfernen; abgelehnte Bilder werden nicht gespeichert; ein für die menschliche Prüfung eingereichtes Bild nur bis zur Entscheidung.]

**6. Besondere Kategorien personenbezogener Daten.** Der Betreiber verarbeitet den Inhalt Ihrer Dateien nicht und weiß nicht, was sie enthalten. Wenn Sie Gesundheitsdaten oder andere besondere Kategorien personenbezogener Daten Dritter (Art. 9 DSGVO) speichern, sind Sie dafür verantwortlich, dass eine Rechtsgrundlage besteht und die betroffenen Personen informiert sind.

**7. Sicherheit.** TLS bei der Übertragung; clientseitige AES-256-Verschlüsselung mit einem eigenen zufälligen Schlüssel pro Datei; Tresor-Schlüssel, umhüllt mit einem aus Ihrer Passphrase abgeleiteten Schlüssel; signierte, zeitlich begrenzte Übertragungslinks; Zugriffskontrolle pro Konto.

**8. Berufsgeheimnisträger.** Siehe Drive-Nutzungsbedingungen, Ziffer 10. [ENTSCHEIDUNG: Auftragsverarbeitungsvertrag / Verschwiegenheitsverpflichtung auf Anfrage.]

**9. Meldungen und Moderationsfälle.** Wenn Sie Inhalte melden oder ein Profilbild abgelehnt oder entfernt wird, speichert der Betreiber einen Fall: Meldetext, E-Mail-Adresse der meldenden Person (der betroffenen Person nicht angezeigt), Entscheidung und Begründung, versandte Mitteilungen und eine etwaige Bitte um menschliche Prüfung (Widerspruch). Fordern Sie nach einer Ablehnung eine menschliche Prüfung an und reichen das Bild erneut ein, wird diese Kopie nur bis zur Entscheidung gespeichert und mit ihr gelöscht; ein abgelehntes Bild wird sonst nicht aufbewahrt. Jeder Abruf eines solchen Bildes durch die Administration wird protokolliert. Wird ein Bild per E-Mail eingereicht, löschen wir die E-Mail nach der Entscheidung [BITTE ENTSCHEIDEN: ob Bilder per E-Mail angenommen werden]. Zweck: Bearbeitung von Meldungen und Prüfungswünschen und Erfüllung gesetzlicher Pflichten. Rechtsgrundlage: Art. 6 Abs. 1 lit. c und lit. f DSGVO. Speicherdauer: abgeschlossene Fälle werden 12 Monate nach der Entscheidung gelöscht [BITTE BESTÄTIGEN: Frist; im Backend derzeit 12 Monate].

**10. Nutzungsstatistiken sowie Betriebs- und Sicherheitszähler.** Wir erfassen, wie der Dienst genutzt wird und ob er funktioniert. Zwecke sind der sichere und zuverlässige Betrieb, das Erkennen von Fehlern und Angriffen, die Kapazitätsplanung und die Verbesserung des Dienstes. Das berechtigte Interesse (Art. 6 Abs. 1 lit. f DSGVO) liegt darin, den Dienst stabil und sicher zu betreiben und seine Nutzung zu verstehen.
- **Aktivitätsdaten (pseudonym):** Wir speichern Ihre Konto-Kennung zusammen mit dem Tag der Aktivität, dem Beginn und Ende von Besuchen (ein Besuch endet nach 30 Minuten ohne Anfrage) und der genutzten Funktion aus einer festen Liste (zum Beispiel Drive, Konto, Sicherheit). Wir speichern dabei keine IP-Adressen, keine Dateinamen, keine Inhalte und keine einzelnen aufgerufenen Adressen. Da die Daten mit Ihrem Konto verknüpft sind, sind sie personenbezogen. Wir fassen sie nachts zu Zahlen ohne Konto-Kennung zusammen (zum Beispiel aktive Konten je Tag, Rückkehr nach 1, 2, 4 und 8 Wochen) und löschen die Einzeldaten nach 120 Tagen.
- **Zähler ohne Konto-Kennung:** Tageszähler für Anfragen, Uploads, Downloads, gelöschte Dateien, fehlgeschlagene und abgebrochene Übertragungen, wegen des Kontingents abgelehnte Uploads sowie fehlgeschlagene und gebremste Anmeldeversuche, getrennt nach Art (Passwort, zweiter Faktor, Passkey, Admin-Konsole). Sie enthalten kein Konto, keine E-Mail-Adresse, keinen Anmeldenamen und keine IP-Adresse. Sie werden etwa 800 Tage gespeichert.
- **Speicherbestand:** Aus den Angaben zu Dateigrößen und Kontingent werten wir Gesamtwerte aus (Zahl und Größe der Dateien, Durchschnitt und Median je Konto, Speicher je Tarif). Gruppen unter 5 Konten werden nicht ausgewiesen. Tagesstände der Gesamtwerte speichern wir etwa 800 Tage.
- **Auswertung:** Die Berichte gehen als Summen per E-Mail an die Administration. Wir geben sie nicht weiter, nutzen sie nicht für Werbung und treffen auf ihrer Grundlage keine Entscheidungen über einzelne Personen.
- **Gerät:** Für diese Statistik wird nichts auf Ihrem Gerät gespeichert und nichts von dort ausgelesen. Die Zahlen entstehen auf dem Server, wenn Sie angemeldet Anfragen stellen. Die Cookies und den lokalen Speicher, die für die Anmeldung nötig sind, beschreibt Ziffer 11. [BITTE RECHTLICH PRÜFEN: § 25 TDDDG.]
- **Widerspruch:** Sie können der Verarbeitung der Aktivitätsdaten nach Art. 21 DSGVO widersprechen. [BITTE ENTSCHEIDEN: Umsetzung. Eine Ausnahme einzelner Konten von der Erfassung ist technisch noch nicht vorgesehen.]

**11. Cookies und lokaler Speicher.** Auf drive.idroot.org und dashboard.idroot.org [BITTE PRÜFEN: welche Adressen das Drive tatsächlich nutzt und ob Cookies für beide Adressen gelten] setzen wir nur Cookies und nutzen nur lokalen Speicher, die für die Anmeldung technisch erforderlich sind. Wir setzen keine Cookies oder ähnlichen Techniken für Werbung, Reichweitenmessung oder Profilbildung und binden keine Tracker von Dritten ein. [BITTE PRÜFEN, dass auf den genannten Adressen und idroot.org nichts anderes Daten auf dem Gerät speichert oder ausliest, etwa Schriftarten, CDN oder eingebettete Skripte.]

| Name | Zweck | Dauer |
|---|---|---|
| `idroot_session` (Cookie) | Erkennt, dass Sie angemeldet sind. Nur für unsere Server lesbar (HttpOnly), SameSite=Lax, bei HTTPS mit Secure. Wird bei der Anmeldung gesetzt und beim Abmelden gelöscht. | 1, 7, 30 oder 180 Tage, je nach der Sitzungsdauer, die Sie in Ihren Einstellungen wählen (Standard: 180 Tage) |
| Sitzungs-Cookie von Better Auth [BITTE ERGÄNZEN: Name und Dauer] | Anmeldung über unser Anmeldesystem | [BITTE ERGÄNZEN] |
| `auth_prefs` (Cookie) | Merkt sich kurz Ihre Angaben bei der Registrierung mit einem sozialen Konto (Nutzungsbedingungen, Newsletter), bis die Anmeldung abgeschlossen ist | [BITTE ERGÄNZEN: Dauer] |
| Lokaler Speicher des Browsers (Schlüssel `did`, `accountId`, `session`, `oauth`, `handle`) | Die Web-App merkt sich Ihr angemeldetes Konto und Ihre Sitzung auf diesem Gerät | bis zur Abmeldung oder bis Sie die Browserdaten löschen [BITTE BESTÄTIGEN] |

- **Rechtsgrundlage:** Das Speichern und Auslesen ist nach § 25 Abs. 2 Nr. 2 TDDDG ohne Einwilligung zulässig, weil es unbedingt erforderlich ist, damit wir den von Ihnen gewünschten Dienst, die Anmeldung, bereitstellen. Die Verarbeitung der darin enthaltenen personenbezogenen Daten beruht auf Art. 6 Abs. 1 lit. b DSGVO. Eine Einwilligungsabfrage (Cookie-Banner) ist dafür nicht nötig. [BITTE RECHTLICH PRÜFEN.]
- **Ihre Kontrolle:** Sie können Cookies und lokalen Speicher jederzeit in Ihrem Browser löschen oder blockieren. Dann werden Sie abgemeldet und müssen sich erneut anmelden. Die Sitzungsdauer ändern Sie in Ihren Einstellungen.
- **Vertrauenswürdige Geräte:** [BITTE ERGÄNZEN: Falls eine Kennung für „vertrauenswürdige Geräte“ auf dem Gerät gespeichert wird, hier mit Ort und Dauer nennen.]

**12. Anordnungen von Gerichten und Behörden.** Wir können gesetzlich verpflichtet sein, Daten herauszugeben oder Inhalte zu sperren oder zu löschen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO.
- Wir prüfen jede Anordnung auf Zuständigkeit, Form und Umfang und geben nur heraus, was verlangt und rechtlich zulässig ist.
- Verschlüsselte Dateiinhalte, Dateinamen, Ordnernamen, Dateitypen und Schlüssel können wir nicht entschlüsseln und deshalb nicht herausgeben.
- Herausgegeben werden könnten Daten, die wir tatsächlich gespeichert haben, etwa Kontodaten (Konto-Kennung, E-Mail-Adresse), technische Daten zu Dateien (Kennungen, Größen, Zeitpunkte), Moderationsfälle und Server-Logs, jeweils nur für die in Ziffer 2 genannte Speicherdauer.
- Wir informieren Sie vorab über eine Anordnung, die Ihr Konto betrifft, soweit das Gesetz oder die Anordnung das nicht verbietet.
- [BITTE ENTSCHEIDEN: Ob wir einen Transparenzbericht über Anordnungen veröffentlichen, und ob wir Daten auf ausdrückliche Anordnung vorübergehend sichern, was die Speicherdauer verlängert.]

**13. Ihre Rechte beim Drive.** Ihre Rechte nach der Hauptdatenschutzerklärung gelten auch hier. Besonderheiten: Die Kontolöschung löscht die verschlüsselten Dateien. Der Betreiber kann keine Kopie der entschlüsselten Inhalte herausgeben, weil er sie nicht entschlüsseln kann; den Export machen Sie selbst im Drive. Das Widerspruchsrecht nach Art. 21 gilt auch für die Aktivitätsdaten in Ziffer 10 und die Profilbildprüfung in Ziffer 5.

---

### Anpassungen in der Hauptdatenschutzerklärung (idroot.org)
- **§ 4 „Was wir nicht erheben“:** Dort steht, dass keine automatisierten Entscheidungen erfolgen. Das ändern: Die Profilbildprüfung im Drive ist ein automatisierter Freigabe-/Ablehnungsschritt (Verweis auf die Drive-Datenschutzerklärung, Ziffer 5). Klarstellen: keine Werbe- oder Analyse-Tracker Dritter; die eigene Statistik des Drive steht in der Drive-Datenschutzerklärung.
- **§ 6 Auftragsverarbeiter:** 6.5 Sightengine und 6.6 Cloudflare R2 (Dateispeicher) ergänzen.
- **§ 7 Internationale Übermittlungen:** Sightengine (USA/Kanada möglich, Standardvertragsklauseln) ergänzen; R2-Grundlage ergänzen, sobald bestätigt.
- **§ 8 Rechte:** Verweis auf Ziffer 13 der Drive-Datenschutzerklärung.
- **Empfänger:** „Gerichte und Behörden, soweit eine Anordnung vorliegt“ aufnehmen.
- **Zusammenfassungsbox oben:** Sätze zum Drive und zur Profilbildprüfung, zur Nutzungsstatistik („Wir zählen, wie der Dienst genutzt wird und ob er funktioniert. Einzeldaten mit Konto-Kennung löschen wir nach 120 Tagen; sie werden vorher zu Zahlen ohne Konto-Kennung zusammengefasst.“) und zu Cookies („Wir verwenden nur Cookies und lokalen Speicher, die für die Anmeldung erforderlich sind.“), jeweils mit Verweis auf die Drive-Datenschutzerklärung.
