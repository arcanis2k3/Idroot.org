import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const APK =
  "https://github.com/arcanis2k3/Authenticator/releases/download/v3.5.3-idroot/idroot-authenticator-3.5.3-idroot.apk";
const REPO = "https://github.com/arcanis2k3/Authenticator";
const REL_354 = "https://github.com/arcanis2k3/Authenticator/releases/tag/v3.5.4-idroot";
const GITHUB = "https://github.com/arcanis2k3";
const DASHBOARD = "https://dashboard.idroot.org";

// Owner-confirmed monthly prices. Change the wording here if the billing period changes.
const CLOUD_PERIOD = {
  en: "/ month",
  de: "/ Monat",
  es: "/ mes",
  pt: "/ mês",
  ja: "/ 月",
};
const CLOUD_PRICE_125 = "2.49 USD";
const CLOUD_PRICE_1TB = "8 USD";
const CLOUD_PRICE_5TB = "20 USD";

const LANGS = ["en", "de", "es", "pt", "ja"];

const NAMES = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  pt: "Português",
  ja: "日本語",
};

const copy = {
  en: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    navLabel: "Primary",
    langLabel: "Language",
    navProducts: "Products",
    navAuth: "Authenticator",
    about: "About",
    aboutLink: "About IDroot",
    products: "Products",
    github: "GitHub",
    contact: "Contact",
    legal: "Legal",
    legalNotice: "Legal Notice",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    status: "Status",
    feedback: "Feedback",
    support: "Voluntary support",
    view: "View",
    also: "Also",
    all: "All products",
    hubName: "Identity Hub",
    authName: "IDroot Authenticator",
    cloudName: "IDroot Cloud",
    intName: "Open Integrations",
    hubStatus: "Alpha completed",
    authStatus: "Available",
    cloudStatus: "In development",
    hubSentence: "Check that a person is real.",
    authSentence: "Offline codes that stay on your device.",
    cloudSentence: "The cloud for everyone.",
    intSentence: "Connections with open standards.",
    titleHome: "IDroot — Who are you really talking to?",
    metaHome: "In the age of AI, it is hard to know who you are dealing with. IDroot helps protect against fraud.",
    h1: "Who are you really talking to?",
    lede: "In the age of AI, it is hard to know.",
    heroHelp: "IDroot helps protect against fraud.",
    betaBadge: "Public beta",
    betaLine: "Public beta. Be among the first few thousand users and get rewards.",
    betaSoon: "Details coming soon.",
    navAbout: "About",
    titleAbout: "About IDroot",
    metaAbout: "IDroot started in 2026 to make fraud as hard as possible. A small team led by Sebastian Fleckenstein.",
    aboutLede: "We started IDroot in 2026 to make fraud as hard as possible.",
    aboutTeam: "A small team.",
    aboutLead: "Sebastian Fleckenstein, 36, leads it.",
    aboutBio: "He has been learning about programming and computers since the early 2000s. He has a scientific career at two universities, one in Europe and one in America.",
    ctaProducts: "See the products",
    ctaAuth: "Get the Authenticator",
    heroAlt: "Illustration of a person, a digital identity card, and an AI figure.",
    statementH: "Digital technology for everyone.",
    s1: "Security should be standard.",
    s2: "Privacy should be a given.",
    s3: "Access should be for everyone.",
    titleAuth: "IDroot Authenticator — IDroot",
    metaAuth: "Offline two-factor codes for Android. Download the APK. Not on Google Play or F-Droid yet.",
    authLede: "Offline two-factor codes. On your device.",
    download: "Download APK",
    source: "Source on GitHub",
    soon: "Coming soon to Google Play and F-Droid.",
    apkBefore: "The download is version 3.5.3, the latest release that includes an APK file. ",
    apkLink: "Release 3.5.4",
    apkAfter: " is on GitHub and has no APK file.",
    does: "What it does",
    f1: "Offline TOTP and HOTP codes",
    f2: "Encrypted vault on the device",
    f3: "AES-256-GCM encryption",
    f4: "Secure notes",
    f5: "Import from Aegis vaults",
    shots: "The app",
    shot1: "IDroot Authenticator on Android, showing an empty vault and the words No entries found.",
    shot2: "Appearance settings in IDroot Authenticator, with theme and language options.",
    shotCap: "Screens from the app.",
    authFine: "Android app. Open source under GPL-3. A fork of Aegis Authenticator, with its own signing key. Not affiliated with Beem Development. No account.",
    titleHub: "Identity Hub — IDroot",
    metaHub: "A check against fake profiles and impersonation. Alpha completed. Not a public product yet.",
    hubLede: "A check against fake profiles and impersonation.",
    hub1: "Reusable identity verification",
    hub2: "Digital identity management",
    hub3: "Verified credentials",
    hubNote: "The alpha test is complete. Identity Hub is not a public product yet.",
    contactCta: "Contact",
    titleCloud: "IDroot Cloud — IDroot",
    metaCloud: "The cloud for everyone. In development. Planned monthly sizes, not available yet.",
    cloudLede: "The cloud for everyone.",
    cloudIntro: "Simple storage. Not available yet.",
    encryptLine: "Encrypted by default, as it should be.",
    planned: "Planned",
    p1: "End-to-end encryption",
    p2: "Client-side encryption",
    p3: "Advanced key management",
    p4: "Secure file storage and sharing",
    cloudNote: "These are plans, not features you can use today.",
    titleInt: "Open Integrations — IDroot",
    metaInt: "A secondary IDroot path for open standards, including the AT Protocol.",
    intLede: "A side path for open standards.",
    int1: "AT Protocol",
    int2: "Bluesky and other apps on that protocol",
    int3: "Other open standards",
    intNote: "Verified handles on the AT Protocol already exist. The Terms describe them. They are not the center of IDroot.",
    devCta: "Developer access is not open yet",
    dashCta: "Handle dashboard",
    discloseTitle: "One detail",
    discloseText: "Ask for one fact, such as age or a real person, without the rest of the ID.",
    agreeTitle: "Agreements",
    agreeText: "Sign an agreement with a person you can check. From a small agreement to a contract.",
    creditTitle: "Verification credits",
    creditText: "It will be possible to buy credits for verifications. Prices are not set.",
    plansTitle: "Planned sizes",
    freeLabel: "Free",
    sizesNote: "These sizes and prices are planned. You cannot buy storage yet.",
    statusTitle: "Status",
    statusLede: "Where each part of IDroot stands.",
    statusPast: "Past notes",
    past1: "The alpha test finished. Work on the Identity Hub continued.",
    past2: "OAuth login delays and handle provisioning issues were resolved.",
    past3: "Some sign-in failures for AT Protocol providers were resolved.",
    devTitle: "Developers",
    devLede: "A way for other services to use IDroot is planned.",
    devNote: "There is no public API today.",
    formTitle: "Contact",
    formLede: "Send a question or a note.",
    formNote: "A message does not open a product.",
    labName: "Name (optional)",
    labEmail: "Email",
    labCategory: "Category",
    labMessage: "Message (optional)",
    phName: "Your name",
    phMessage: "Your question",
    optBeta: "Closed beta question",
    optGeneral: "General feedback",
    optBug: "Bug report",
    optFeature: "Feature request",
    optOther: "Other",
    valBeta: "Closed Beta Access Request",
    valGeneral: "General Feedback",
    valBug: "Bug Report",
    valFeature: "Feature Request",
    valOther: "Other",
    btnSend: "Send",
    txtLoading: "Sending...",
    txtSuccess: "Thank you. Your message has been received.",
    txtError: "Something went wrong. Please try again later.",
  },
  de: {
    skip: "Zum Inhalt",
    menu: "Menü",
    close: "Schließen",
    navLabel: "Hauptnavigation",
    langLabel: "Sprache",
    navProducts: "Produkte",
    navAuth: "Authenticator",
    about: "Über",
    aboutLink: "Über IDroot",
    products: "Produkte",
    github: "GitHub",
    contact: "Kontakt",
    legal: "Rechtliches",
    legalNotice: "Impressum",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    status: "Status",
    feedback: "Feedback",
    support: "Freiwillige Unterstützung",
    view: "Ansehen",
    also: "Außerdem",
    all: "Alle Produkte",
    hubName: "Identity Hub",
    authName: "IDroot Authenticator",
    cloudName: "IDroot Cloud",
    intName: "Open Integrations",
    hubStatus: "Alpha abgeschlossen",
    authStatus: "Verfügbar",
    cloudStatus: "In Entwicklung",
    hubSentence: "Prüfen, ob eine Person echt ist.",
    authSentence: "Offline-Codes, die auf deinem Gerät bleiben.",
    cloudSentence: "Die Cloud für jeden.",
    intSentence: "Verbindungen zu offenen Standards.",
    titleHome: "IDroot — Mit wem sprichst du wirklich?",
    metaHome: "Im Zeitalter von KI ist schwer zu wissen, mit wem du es zu tun hast. IDroot hilft gegen Betrug.",
    h1: "Mit wem sprichst du wirklich?",
    lede: "Im Zeitalter von KI ist das schwer zu wissen.",
    heroHelp: "IDroot hilft gegen Betrug.",
    betaBadge: "Öffentliche Beta",
    betaLine: "Öffentliche Beta. Sei unter den ersten paar Tausend und erhalte Belohnungen.",
    betaSoon: "Details folgen.",
    navAbout: "Über uns",
    titleAbout: "Über IDroot",
    metaAbout: "IDroot startete 2026, um Betrug so schwer wie möglich zu machen. Ein kleines Team, geleitet von Sebastian Fleckenstein.",
    aboutLede: "Wir haben IDroot 2026 gestartet, um Betrug so schwer wie möglich zu machen.",
    aboutTeam: "Ein kleines Team.",
    aboutLead: "Sebastian Fleckenstein, 36, leitet es.",
    aboutBio: "Er lernt seit den frühen 2000er-Jahren über Programmierung und Computer. Er hat eine wissenschaftliche Laufbahn an zwei Universitäten, einer in Europa und einer in Amerika.",
    ctaProducts: "Produkte ansehen",
    ctaAuth: "Authenticator holen",
    heroAlt: "Illustration einer Person, einer digitalen Identitätskarte und einer KI-Figur.",
    statementH: "Digitale Technologie für alle.",
    s1: "Sicherheit soll Standard sein.",
    s2: "Privatsphäre soll selbstverständlich sein.",
    s3: "Zugang soll für alle da sein.",
    titleAuth: "IDroot Authenticator — IDroot",
    metaAuth: "Offline-Codes für Android. APK herunterladen. Noch nicht bei Google Play oder F-Droid.",
    authLede: "Offline-Codes für die Anmeldung. Auf deinem Gerät.",
    download: "APK herunterladen",
    source: "Quelltext auf GitHub",
    soon: "Demnächst bei Google Play und F-Droid.",
    apkBefore: "Der Download ist Version 3.5.3, die letzte Veröffentlichung mit einer APK-Datei. ",
    apkLink: "Version 3.5.4",
    apkAfter: " liegt auf GitHub und enthält keine APK-Datei.",
    does: "Was die App kann",
    f1: "Offline-Codes mit TOTP und HOTP",
    f2: "Verschlüsselter Tresor auf dem Gerät",
    f3: "Verschlüsselung mit AES-256-GCM",
    f4: "Sichere Notizen",
    f5: "Import aus Aegis-Tresoren",
    shots: "Die App",
    shot1: "IDroot Authenticator auf Android, mit einem leeren Tresor und dem Text „No entries found“.",
    shot2: "Darstellungseinstellungen in IDroot Authenticator, mit Design und Sprache.",
    shotCap: "Bildschirme aus der App.",
    authFine: "Android-App. Open Source unter GPL-3. Ein Fork von Aegis Authenticator, mit eigenem Signaturschlüssel. Nicht verbunden mit Beem Development. Kein Konto.",
    titleHub: "Identity Hub — IDroot",
    metaHub: "Eine Prüfung gegen falsche Profile. Alpha abgeschlossen. Noch kein öffentliches Produkt.",
    hubLede: "Eine Prüfung gegen falsche Profile.",
    hub1: "Wiederverwendbare Identitätsprüfung",
    hub2: "Verwaltung digitaler Identitäten",
    hub3: "Geprüfte Nachweise",
    hubNote: "Der Alpha-Test ist abgeschlossen. Der Identity Hub ist noch kein öffentliches Produkt.",
    contactCta: "Kontakt",
    titleCloud: "IDroot Cloud — IDroot",
    metaCloud: "Die Cloud für jeden. In Entwicklung. Geplante monatliche Größen, noch nicht verfügbar.",
    cloudLede: "Die Cloud für jeden.",
    cloudIntro: "Einfacher Speicher. Noch nicht verfügbar.",
    encryptLine: "Standardmäßig verschlüsselt, so wie es sein soll.",
    planned: "Geplant",
    p1: "Ende-zu-Ende-Verschlüsselung",
    p2: "Clientseitige Verschlüsselung",
    p3: "Erweiterte Schlüsselverwaltung",
    p4: "Sicheres Speichern und Teilen von Dateien",
    cloudNote: "Das sind Pläne, keine Funktionen für heute.",
    titleInt: "Open Integrations — IDroot",
    metaInt: "Ein ergänzender Bereich von IDroot für offene Standards, einschließlich des AT Protocol.",
    intLede: "Ein Nebenweg für offene Standards.",
    int1: "AT Protocol",
    int2: "Bluesky und andere Apps auf diesem Protokoll",
    int3: "Weitere offene Standards",
    intNote: "Verifizierte Handles für das AT Protocol gibt es bereits. Die Nutzungsbedingungen beschreiben sie. Sie stehen nicht im Mittelpunkt von IDroot.",
    devCta: "Zugang für Entwickler ist noch nicht offen",
    dashCta: "Handle-Dashboard",
    discloseTitle: "Ein Detail",
    discloseText: "Bitte um eine einzelne Angabe, zum Beispiel das Alter oder dass jemand ein echter Mensch ist. Der Rest des Ausweises bleibt verborgen.",
    agreeTitle: "Vereinbarungen",
    agreeText: "Unterschreibe eine Vereinbarung mit einer Person, die du prüfen kannst. Von einer kleinen Absprache bis zum Vertrag.",
    creditTitle: "Verifizierungsguthaben",
    creditText: "Guthaben für Verifizierungen sollen gekauft werden können. Preise dafür sind nicht festgelegt.",
    plansTitle: "Geplante Größen",
    freeLabel: "Kostenlos",
    sizesNote: "Diese Größen und Preise sind geplant. Speicher kann man noch nicht kaufen.",
    statusTitle: "Status",
    statusLede: "Wo jeder Teil von IDroot steht.",
    statusPast: "Bisher",
    past1: "Der Alpha-Test war abgeschlossen. Die Arbeit am Identity Hub ging weiter.",
    past2: "Verzögerungen bei der OAuth-Anmeldung und bei der Handle-Vergabe waren behoben.",
    past3: "Einige Anmeldefehler bei AT-Protocol-Anbietern waren behoben.",
    devTitle: "Entwickler",
    devLede: "Ein Weg für andere Dienste, IDroot zu nutzen, ist geplant.",
    devNote: "Es gibt heute keine öffentliche API.",
    formTitle: "Kontakt",
    formLede: "Schick eine Frage oder eine Nachricht.",
    formNote: "Eine Nachricht öffnet kein Produkt.",
    labName: "Name (optional)",
    labEmail: "E-Mail",
    labCategory: "Kategorie",
    labMessage: "Nachricht (optional)",
    phName: "Dein Name",
    phMessage: "Deine Frage",
    optBeta: "Frage zur Closed Beta",
    optGeneral: "Allgemeines Feedback",
    optBug: "Fehlerbericht",
    optFeature: "Funktionswunsch",
    optOther: "Sonstiges",
    valBeta: "Closed Beta Access Request",
    valGeneral: "Allgemeines Feedback",
    valBug: "Fehlerbericht",
    valFeature: "Funktionswunsch",
    valOther: "Sonstiges",
    btnSend: "Senden",
    txtLoading: "Wird gesendet...",
    txtSuccess: "Danke. Deine Nachricht ist angekommen.",
    txtError: "Etwas ist schiefgelaufen. Bitte versuche es später erneut.",
  },
  es: {
    skip: "Saltar al contenido",
    menu: "Menú",
    close: "Cerrar",
    navLabel: "Navegación principal",
    langLabel: "Idioma",
    navProducts: "Productos",
    navAuth: "Authenticator",
    about: "Acerca de",
    aboutLink: "Sobre IDroot",
    products: "Productos",
    github: "GitHub",
    contact: "Contacto",
    legal: "Legal",
    legalNotice: "Aviso Legal",
    privacy: "Privacidad",
    terms: "Términos de Servicio",
    status: "Estado",
    feedback: "Feedback",
    support: "Apoyo voluntario",
    view: "Ver",
    also: "Además",
    all: "Todos los productos",
    hubName: "Identity Hub",
    authName: "IDroot Authenticator",
    cloudName: "IDroot Cloud",
    intName: "Open Integrations",
    hubStatus: "Alpha completada",
    authStatus: "Disponible",
    cloudStatus: "En desarrollo",
    hubSentence: "Comprueba que una persona es real.",
    authSentence: "Códigos sin conexión que se quedan en tu dispositivo.",
    cloudSentence: "La nube para todos.",
    intSentence: "Conexiones con estándares abiertos.",
    titleHome: "IDroot — ¿Con quién hablas realmente?",
    metaHome: "En la era de la IA, es difícil saber con quién tratas. IDroot ayuda a proteger contra el fraude.",
    h1: "¿Con quién hablas realmente?",
    lede: "En la era de la IA, es difícil saberlo.",
    heroHelp: "IDroot ayuda a proteger contra el fraude.",
    betaBadge: "Beta pública",
    betaLine: "Beta pública. Sé de los primeros miles de usuarios y recibe recompensas.",
    betaSoon: "Los detalles llegarán pronto.",
    navAbout: "Acerca de",
    titleAbout: "Sobre IDroot",
    metaAbout: "IDroot empezó en 2026 para hacer el fraude lo más difícil posible. Un equipo pequeño, dirigido por Sebastian Fleckenstein.",
    aboutLede: "Empezamos IDroot en 2026 para hacer el fraude lo más difícil posible.",
    aboutTeam: "Un equipo pequeño.",
    aboutLead: "Sebastian Fleckenstein, de 36 años, lo dirige.",
    aboutBio: "Aprende sobre programación y computadoras desde principios de los años 2000. Tiene una carrera científica en dos universidades, una en Europa y otra en América.",
    ctaProducts: "Ver los productos",
    ctaAuth: "Obtener Authenticator",
    heroAlt: "Ilustración de una persona, una tarjeta de identidad digital y una figura de IA.",
    statementH: "Tecnología digital para todas las personas.",
    s1: "La seguridad debe ser el estándar.",
    s2: "La privacidad debe ser lo normal.",
    s3: "El acceso debe ser para todas las personas.",
    titleAuth: "IDroot Authenticator — IDroot",
    metaAuth: "Códigos de doble factor sin conexión para Android. Descarga el APK. Aún no está en Google Play ni en F-Droid.",
    authLede: "Códigos de doble factor sin conexión. En tu dispositivo.",
    download: "Descargar APK",
    source: "Código en GitHub",
    soon: "Próximamente en Google Play y F-Droid.",
    apkBefore: "La descarga es la versión 3.5.3, la última publicación que incluye un archivo APK. ",
    apkLink: "La versión 3.5.4",
    apkAfter: " está en GitHub y no tiene archivo APK.",
    does: "Qué hace",
    f1: "Códigos TOTP y HOTP sin conexión",
    f2: "Bóveda cifrada en el dispositivo",
    f3: "Cifrado AES-256-GCM",
    f4: "Notas seguras",
    f5: "Importación desde bóvedas de Aegis",
    shots: "La app",
    shot1: "IDroot Authenticator en Android, con una bóveda vacía y el texto “No entries found”.",
    shot2: "Ajustes de apariencia en IDroot Authenticator, con tema e idioma.",
    shotCap: "Pantallas de la app.",
    authFine: "App para Android. Código abierto bajo GPL-3. Un fork de Aegis Authenticator, con su propia clave de firma. Sin relación con Beem Development. Sin cuenta.",
    titleHub: "Identity Hub — IDroot",
    metaHub: "Una comprobación contra perfiles falsos. Alpha completada. Todavía no es un producto público.",
    hubLede: "Una comprobación contra perfiles falsos.",
    hub1: "Verificación de identidad reutilizable",
    hub2: "Gestión de la identidad digital",
    hub3: "Credenciales verificadas",
    hubNote: "La prueba alpha está completa. Identity Hub todavía no es un producto público.",
    contactCta: "Contacto",
    titleCloud: "IDroot Cloud — IDroot",
    metaCloud: "La nube para todos. En desarrollo. Tamaños mensuales previstos, todavía no disponibles.",
    cloudLede: "La nube para todos.",
    cloudIntro: "Almacenamiento simple. Todavía no está disponible.",
    encryptLine: "Cifrado por defecto, como debe ser.",
    planned: "Previsto",
    p1: "Cifrado de extremo a extremo",
    p2: "Cifrado del lado del cliente",
    p3: "Gestión avanzada de claves",
    p4: "Almacenamiento y uso compartido seguros de archivos",
    cloudNote: "Son planes, no funciones que puedas usar hoy.",
    titleInt: "Open Integrations — IDroot",
    metaInt: "Una parte secundaria de IDroot para estándares abiertos, incluido el AT Protocol.",
    intLede: "Una parte secundaria para estándares abiertos.",
    int1: "AT Protocol",
    int2: "Bluesky y otras apps de ese protocolo",
    int3: "Otros estándares abiertos",
    intNote: "Los handles verificados en el AT Protocol ya existen. Los términos los describen. No son el centro de IDroot.",
    devCta: "El acceso para desarrolladores todavía no está abierto",
    dashCta: "Panel de handles",
    discloseTitle: "Un solo dato",
    discloseText: "Pide un solo dato, como la edad o que alguien es una persona real, sin el resto del documento.",
    agreeTitle: "Acuerdos",
    agreeText: "Firma un acuerdo con una persona que puedes comprobar. Desde un acuerdo pequeño hasta un contrato.",
    creditTitle: "Créditos de verificación",
    creditText: "Será posible comprar créditos para verificaciones. Los precios no están definidos.",
    plansTitle: "Tamaños previstos",
    freeLabel: "Gratis",
    sizesNote: "Estos tamaños y precios están previstos. Todavía no puedes comprar almacenamiento.",
    statusTitle: "Estado",
    statusLede: "En qué punto está cada parte de IDroot.",
    statusPast: "Notas anteriores",
    past1: "La prueba alpha terminó. El trabajo en Identity Hub siguió.",
    past2: "Los retrasos de inicio de sesión OAuth y de asignación de handles quedaron resueltos.",
    past3: "Algunos fallos de inicio de sesión con proveedores del AT Protocol quedaron resueltos.",
    devTitle: "Desarrolladores",
    devLede: "Una forma de que otros servicios usen IDroot está prevista.",
    devNote: "Hoy no hay una API pública.",
    formTitle: "Contacto",
    formLede: "Envía una pregunta o una nota.",
    formNote: "Un mensaje no abre un producto.",
    labName: "Nombre (opcional)",
    labEmail: "Correo",
    labCategory: "Categoría",
    labMessage: "Mensaje (opcional)",
    phName: "Tu nombre",
    phMessage: "Tu pregunta",
    optBeta: "Pregunta sobre la beta cerrada",
    optGeneral: "Comentarios generales",
    optBug: "Informe de errores",
    optFeature: "Solicitud de funciones",
    optOther: "Otro",
    valBeta: "Closed Beta Access Request",
    valGeneral: "Comentarios generales",
    valBug: "Informe de errores",
    valFeature: "Solicitud de funciones",
    valOther: "Otro",
    btnSend: "Enviar",
    txtLoading: "Enviando...",
    txtSuccess: "Gracias. Hemos recibido tu mensaje.",
    txtError: "Algo ha fallado. Inténtalo más tarde.",
  },
  pt: {
    skip: "Ir para o conteúdo",
    menu: "Menu",
    close: "Fechar",
    navLabel: "Navegação principal",
    langLabel: "Idioma",
    navProducts: "Produtos",
    navAuth: "Authenticator",
    about: "Sobre",
    aboutLink: "Sobre a IDroot",
    products: "Produtos",
    github: "GitHub",
    contact: "Contato",
    legal: "Legal",
    legalNotice: "Aviso Legal",
    privacy: "Privacidade",
    terms: "Termos de Serviço",
    status: "Status",
    feedback: "Feedback",
    support: "Apoio voluntário",
    view: "Ver",
    also: "Também",
    all: "Todos os produtos",
    hubName: "Identity Hub",
    authName: "IDroot Authenticator",
    cloudName: "IDroot Cloud",
    intName: "Open Integrations",
    hubStatus: "Alpha concluída",
    authStatus: "Disponível",
    cloudStatus: "Em desenvolvimento",
    hubSentence: "Confira se uma pessoa é real.",
    authSentence: "Códigos offline que ficam no seu dispositivo.",
    cloudSentence: "A nuvem para todo mundo.",
    intSentence: "Conexões com padrões abertos.",
    titleHome: "IDroot — Com quem você está falando de verdade?",
    metaHome: "Na era da IA, é difícil saber com quem você está lidando. A IDroot ajuda a proteger contra fraude.",
    h1: "Com quem você está falando de verdade?",
    lede: "Na era da IA, é difícil saber.",
    heroHelp: "A IDroot ajuda a proteger contra fraude.",
    betaBadge: "Beta pública",
    betaLine: "Beta pública. Esteja entre os primeiros milhares de usuários e receba recompensas.",
    betaSoon: "Os detalhes vêm em breve.",
    navAbout: "Sobre",
    titleAbout: "Sobre a IDroot",
    metaAbout: "A IDroot começou em 2026 para tornar a fraude o mais difícil possível. Uma equipe pequena, liderada por Sebastian Fleckenstein.",
    aboutLede: "Começamos a IDroot em 2026 para tornar a fraude o mais difícil possível.",
    aboutTeam: "Uma equipe pequena.",
    aboutLead: "Sebastian Fleckenstein, 36 anos, lidera a equipe.",
    aboutBio: "Ele aprende sobre programação e computadores desde o início dos anos 2000. Tem uma carreira científica em duas universidades, uma na Europa e outra na América.",
    ctaProducts: "Ver os produtos",
    ctaAuth: "Obter o Authenticator",
    heroAlt: "Ilustração de uma pessoa, um cartão de identidade digital e uma figura de IA.",
    statementH: "Tecnologia digital para todas as pessoas.",
    s1: "A segurança deve ser o padrão.",
    s2: "A privacidade deve ser o básico.",
    s3: "O acesso deve ser para todas as pessoas.",
    titleAuth: "IDroot Authenticator — IDroot",
    metaAuth: "Códigos de dois fatores offline para Android. Baixe o APK. Ainda não está no Google Play nem no F-Droid.",
    authLede: "Códigos de dois fatores offline. No seu dispositivo.",
    download: "Baixar APK",
    source: "Código no GitHub",
    soon: "Em breve no Google Play e no F-Droid.",
    apkBefore: "O download é a versão 3.5.3, a última publicação que inclui um arquivo APK. ",
    apkLink: "A versão 3.5.4",
    apkAfter: " está no GitHub e não tem arquivo APK.",
    does: "O que faz",
    f1: "Códigos TOTP e HOTP offline",
    f2: "Cofre criptografado no dispositivo",
    f3: "Criptografia AES-256-GCM",
    f4: "Notas seguras",
    f5: "Importação de cofres do Aegis",
    shots: "O app",
    shot1: "IDroot Authenticator no Android, com um cofre vazio e o texto “No entries found”.",
    shot2: "Ajustes de aparência no IDroot Authenticator, com tema e idioma.",
    shotCap: "Telas do app.",
    authFine: "App para Android. Código aberto sob GPL-3. Um fork do Aegis Authenticator, com a própria chave de assinatura. Sem ligação com a Beem Development. Sem conta.",
    titleHub: "Identity Hub — IDroot",
    metaHub: "Uma checagem contra perfis falsos. Alpha concluída. Ainda não é um produto público.",
    hubLede: "Uma checagem contra perfis falsos.",
    hub1: "Verificação de identidade reutilizável",
    hub2: "Gestão da identidade digital",
    hub3: "Credenciais verificadas",
    hubNote: "O teste alpha está concluído. O Identity Hub ainda não é um produto público.",
    contactCta: "Contato",
    titleCloud: "IDroot Cloud — IDroot",
    metaCloud: "A nuvem para todo mundo. Em desenvolvimento. Tamanhos mensais planejados, ainda não disponíveis.",
    cloudLede: "A nuvem para todo mundo.",
    cloudIntro: "Armazenamento simples. Ainda não está disponível.",
    encryptLine: "Criptografado por padrão, como deve ser.",
    planned: "Planejado",
    p1: "Criptografia de ponta a ponta",
    p2: "Criptografia no cliente",
    p3: "Gestão avançada de chaves",
    p4: "Armazenamento e compartilhamento seguros de arquivos",
    cloudNote: "São planos, não funções que você possa usar hoje.",
    titleInt: "Open Integrations — IDroot",
    metaInt: "Uma parte secundária da IDroot para padrões abertos, incluindo o AT Protocol.",
    intLede: "Uma parte secundária para padrões abertos.",
    int1: "AT Protocol",
    int2: "Bluesky e outros apps desse protocolo",
    int3: "Outros padrões abertos",
    intNote: "Os handles verificados no AT Protocol já existem. Os termos os descrevem. Eles não são o centro da IDroot.",
    devCta: "O acesso para desenvolvedores ainda não está aberto",
    dashCta: "Painel de handles",
    discloseTitle: "Um só dado",
    discloseText: "Peça um só dado, como a idade ou que alguém é uma pessoa real, sem o resto do documento.",
    agreeTitle: "Acordos",
    agreeText: "Assine um acordo com uma pessoa que você pode conferir. De um acordo pequeno a um contrato.",
    creditTitle: "Créditos de verificação",
    creditText: "Será possível comprar créditos para verificações. Os preços não estão definidos.",
    plansTitle: "Tamanhos planejados",
    freeLabel: "Grátis",
    sizesNote: "Estes tamanhos e preços são planejados. Você ainda não pode comprar armazenamento.",
    statusTitle: "Status",
    statusLede: "Onde cada parte da IDroot está.",
    statusPast: "Notas anteriores",
    past1: "O teste alpha terminou. O trabalho no Identity Hub continuou.",
    past2: "Atrasos no login OAuth e na entrega de handles foram resolvidos.",
    past3: "Algumas falhas de login com provedores do AT Protocol foram resolvidas.",
    devTitle: "Desenvolvedores",
    devLede: "Um modo de outros serviços usarem a IDroot está planejado.",
    devNote: "Não há uma API pública hoje.",
    formTitle: "Contato",
    formLede: "Envie uma pergunta ou uma nota.",
    formNote: "Uma mensagem não abre um produto.",
    labName: "Nome (opcional)",
    labEmail: "E-mail",
    labCategory: "Categoria",
    labMessage: "Mensagem (opcional)",
    phName: "Seu nome",
    phMessage: "Sua pergunta",
    optBeta: "Pergunta sobre a beta fechada",
    optGeneral: "Feedback geral",
    optBug: "Relato de bug",
    optFeature: "Solicitação de recurso",
    optOther: "Outro",
    valBeta: "Closed Beta Access Request",
    valGeneral: "Feedback geral",
    valBug: "Relato de bug",
    valFeature: "Solicitação de recurso",
    valOther: "Outro",
    btnSend: "Enviar",
    txtLoading: "Enviando...",
    txtSuccess: "Obrigado. Sua mensagem foi recebida.",
    txtError: "Algo deu errado. Tente de novo mais tarde.",
  },
  ja: {
    skip: "本文へ",
    menu: "メニュー",
    close: "閉じる",
    navLabel: "メインメニュー",
    langLabel: "言語",
    navProducts: "製品",
    navAuth: "Authenticator",
    about: "概要",
    aboutLink: "IDroot について",
    products: "製品",
    github: "GitHub",
    contact: "連絡先",
    legal: "法的情報",
    legalNotice: "法的通知",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    status: "ステータス",
    feedback: "フィードバック",
    support: "任意の支援",
    view: "見る",
    also: "そのほか",
    all: "すべての製品",
    hubName: "Identity Hub",
    authName: "IDroot Authenticator",
    cloudName: "IDroot Cloud",
    intName: "Open Integrations",
    hubStatus: "アルファ版は完了",
    authStatus: "利用できます",
    cloudStatus: "開発中",
    hubSentence: "相手が実在する人かを確認します。",
    authSentence: "オフラインのコード。端末の中に残ります。",
    cloudSentence: "すべての人のためのクラウド。",
    intSentence: "オープンな標準との接続。",
    titleHome: "IDroot — 本当は、だれと話していますか？",
    metaHome: "AI の時代には、相手がだれかわかりにくい。IDroot は、詐欺から守る助けになります。",
    h1: "本当は、だれと話していますか？",
    lede: "AI の時代には、相手がわかりにくい。",
    heroHelp: "IDroot は、詐欺から守る助けになります。",
    betaBadge: "公開ベータ",
    betaLine: "公開ベータです。最初の数千人のひとりになり、報酬を受け取れます。",
    betaSoon: "詳細は、これからお知らせします。",
    navAbout: "紹介",
    titleAbout: "IDroot について",
    metaAbout: "IDroot は 2026 年に始まりました。詐欺を、できるだけ難しくするためです。Sebastian Fleckenstein が率いる小さなチームです。",
    aboutLede: "私たちは 2026 年に IDroot を始めました。詐欺を、できるだけ難しくするためです。",
    aboutTeam: "小さなチームです。",
    aboutLead: "Sebastian Fleckenstein（36）が率いています。",
    aboutBio: "2000 年代の初めから、プログラミングとコンピュータを学んでいます。ヨーロッパとアメリカの、二つの大学で科学の仕事をしています。",
    ctaProducts: "製品を見る",
    ctaAuth: "Authenticator を入手",
    heroAlt: "人と、デジタルな身分のカードと、AI のイラスト。",
    statementH: "すべての人のためのデジタル技術。",
    s1: "セキュリティは標準であるべきです。",
    s2: "プライバシーはあたりまえであるべきです。",
    s3: "アクセスはすべての人のためにあるべきです。",
    titleAuth: "IDroot Authenticator — IDroot",
    metaAuth: "Android 向けのオフライン二要素コード。APK をダウンロード。Google Play と F-Droid には、まだありません。",
    authLede: "オフラインの二要素コード。あなたの端末の中です。",
    download: "APK をダウンロード",
    source: "GitHub のソース",
    soon: "Google Play と F-Droid では、これから提供予定です。",
    apkBefore: "このダウンロードはバージョン 3.5.3 です。APK ファイルがある最新の公開です。",
    apkLink: "バージョン 3.5.4",
    apkAfter: " は GitHub にあり、APK ファイルはありません。",
    does: "できること",
    f1: "オフラインの TOTP と HOTP コード",
    f2: "端末の中の暗号化された保管庫",
    f3: "AES-256-GCM による暗号化",
    f4: "安全なメモ",
    f5: "Aegis の保管庫からの読み込み",
    shots: "アプリ",
    shot1: "Android の IDroot Authenticator。空の保管庫と “No entries found” の文字。",
    shot2: "IDroot Authenticator の外観設定。テーマと言語の項目。",
    shotCap: "アプリの画面です。",
    authFine: "Android アプリです。GPL-3 のオープンソースです。Aegis Authenticator のフォークで、署名鍵は別です。Beem Development とは関係ありません。アカウントは要りません。",
    titleHub: "Identity Hub — IDroot",
    metaHub: "偽のプロフィールを確かめるための確認。アルファ版は完了。まだ公開製品ではありません。",
    hubLede: "偽のプロフィールを確かめるための確認です。",
    hub1: "再利用できる本人確認",
    hub2: "デジタルアイデンティティの管理",
    hub3: "確認済みの資格情報",
    hubNote: "アルファテストは完了しています。Identity Hub は、まだ公開された製品ではありません。",
    contactCta: "連絡する",
    titleCloud: "IDroot Cloud — IDroot",
    metaCloud: "すべての人のためのクラウド。開発中。月ごとの予定容量。まだ使えません。",
    cloudLede: "すべての人のためのクラウド。",
    cloudIntro: "シンプルな保管。まだ使えません。",
    encryptLine: "最初から暗号化。そうあるべきです。",
    planned: "予定",
    p1: "エンドツーエンド暗号化",
    p2: "クライアント側の暗号化",
    p3: "高度な鍵の管理",
    p4: "ファイルの安全な保存と共有",
    cloudNote: "これは予定です。今日使える機能ではありません。",
    titleInt: "Open Integrations — IDroot",
    metaInt: "オープンな標準のための、IDroot の補足です。AT Protocol を含みます。",
    intLede: "オープンな標準のための補足です。",
    int1: "AT Protocol",
    int2: "Bluesky と、そのプロトコル上の他のアプリ",
    int3: "そのほかのオープンな標準",
    intNote: "AT Protocol の認証済みハンドルは、すでにあります。利用規約に説明があります。IDroot の中心ではありません。",
    devCta: "開発者向けのアクセスは、まだ開いていません",
    dashCta: "ハンドルのダッシュボード",
    discloseTitle: "一つの項目",
    discloseText: "年齢や、実在する人であることなど、一つの事実だけを頼めます。身分証の残りは出ません。",
    agreeTitle: "合意",
    agreeText: "確認できる相手と、合意に署名できます。小さな合意から契約までです。",
    creditTitle: "確認クレジット",
    creditText: "本人確認のためのクレジットを買えるようになります。価格は決まっていません。",
    plansTitle: "予定の容量",
    freeLabel: "無料",
    sizesNote: "この容量と価格は予定です。保管はまだ買えません。",
    statusTitle: "ステータス",
    statusLede: "IDroot の各部分が、今どこにあるか。",
    statusPast: "これまでの記録",
    past1: "アルファテストは終わりました。Identity Hub の作業は続きました。",
    past2: "OAuth ログインの遅延と、ハンドルの割り当て問題は解消しました。",
    past3: "一部の AT Protocol 提供者でのログイン障害は解消しました。",
    devTitle: "開発者",
    devLede: "他のサービスが IDroot を使う方法は、予定です。",
    devNote: "公開 API は、今日はありません。",
    formTitle: "連絡",
    formLede: "質問やメモを送ってください。",
    formNote: "メッセージを送っても、製品は開きません。",
    labName: "名前（任意）",
    labEmail: "メール",
    labCategory: "種類",
    labMessage: "メッセージ（任意）",
    phName: "お名前",
    phMessage: "質問",
    optBeta: "クローズドベータについての質問",
    optGeneral: "一般的なフィードバック",
    optBug: "バグ報告",
    optFeature: "機能リクエスト",
    optOther: "その他",
    valBeta: "Closed Beta Access Request",
    valGeneral: "General Feedback",
    valBug: "バグ報告",
    valFeature: "機能リクエスト",
    valOther: "その他",
    btnSend: "送信",
    txtLoading: "送信中...",
    txtSuccess: "ありがとうございます。メッセージを受け取りました。",
    txtError: "問題が起きました。あとでもう一度お試しください。",
  },
};

const enKeys = Object.keys(copy.en);
for (const lang of LANGS) {
  const keys = Object.keys(copy[lang]);
  const missing = enKeys.filter((key) => !keys.includes(key));
  const extra = keys.filter((key) => !enKeys.includes(key));
  if (missing.length || extra.length) {
    throw new Error(`${lang} keys missing=${missing.join(",")} extra=${extra.join(",")}`);
  }
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function t(lang, key) {
  return esc(copy[lang][key]);
}

function contactPath(lang) {
  return lang === "de" ? "/de/hilfe-und-kontakt.html" : `/${lang}/feedback.html`;
}

function chevron() {
  return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
}

function langSwitcher(lang) {
  const links = LANGS.map((code) => {
    const active = code === lang ? ` class="active" aria-current="true"` : "";
    return `          <a href="/${code}/index.html" hreflang="${code}" lang="${code}"${active}>${NAMES[code]}</a>`;
  }).join("\n");
  return `        <div class="lang-switcher">
          <button class="lang-btn" id="langBtn" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="langDropdown" aria-label="${t(lang, "langLabel")}">
            ${lang.toUpperCase()}
            ${chevron()}
          </button>
          <div class="lang-dropdown" id="langDropdown">
${links}
          </div>
        </div>`;
}

function header(lang, page) {
  const current = (file) => (page === file ? ` aria-current="page"` : "");
  return `    <a class="skip" href="#main">${t(lang, "skip")}</a>
    <header class="site-header">
      <div class="brand">
        <a class="logo" href="/${lang}/index.html">idroot<span>.org</span></a>
        <a class="beta-badge" href="/${lang}/about.html">${t(lang, "betaBadge")}</a>
      </div>
      <nav class="site-nav" id="site-nav" aria-label="${t(lang, "navLabel")}">
        <a href="/${lang}/index.html#products">${t(lang, "navProducts")}</a>
        <a href="/${lang}/authenticator.html"${current("authenticator.html")}>${t(lang, "navAuth")}</a>
        <a href="/${lang}/about.html"${current("about.html")}>${t(lang, "navAbout")}</a>
      </nav>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-open-label="${t(lang, "menu")}" data-close-label="${t(lang, "close")}">
        <span class="nav-toggle-bars" aria-hidden="true"></span>
        <span class="nav-toggle-label">${t(lang, "menu")}</span>
      </button>
${langSwitcher(lang)}
    </header>`;
}

function footer(lang) {
  const ext = (href, label) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  return `    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div>
          <h2>${t(lang, "about")}</h2>
          <ul>
            <li><a href="/${lang}/about.html">${t(lang, "aboutLink")}</a></li>
            <li><a href="/${lang}/status.html">${t(lang, "status")}</a></li>
            <li><a href="/${lang}/developers.html">${t(lang, "devTitle")}</a></li>
          </ul>
        </div>
        <div>
          <h2>${t(lang, "products")}</h2>
          <ul>
            <li><a href="/${lang}/identity-hub.html">${t(lang, "hubName")}</a></li>
            <li><a href="/${lang}/authenticator.html">${t(lang, "authName")}</a></li>
            <li><a href="/${lang}/cloud.html">${t(lang, "cloudName")}</a></li>
            <li><a href="/${lang}/integrations.html">${t(lang, "intName")}</a></li>
          </ul>
        </div>
        <div>
          <h2>${t(lang, "github")}</h2>
          <ul>
            <li>${ext(GITHUB, "GitHub")}</li>
          </ul>
        </div>
        <div>
          <h2>${t(lang, "contact")}</h2>
          <ul>
            <li><a href="mailto:contact@idroot.org">contact@idroot.org</a></li>
            <li><a href="${contactPath(lang)}">${t(lang, "feedback")}</a></li>
          </ul>
        </div>
        <div>
          <h2>${t(lang, "legal")}</h2>
          <ul>
            <li><a href="/${lang}/legal.html">${t(lang, "legalNotice")}</a></li>
            <li><a href="/${lang}/privacy-policy.html">${t(lang, "privacy")}</a></li>
            <li><a href="/${lang}/terms.html">${t(lang, "terms")}</a></li>
          </ul>
        </div>
      </div>
      <div class="wrap">
        <p class="support-line">${t(lang, "support")}:
          ${ext("https://revolut.me/flek90", "Revolut")},
          ${ext("https://paypal.me/flek90", "PayPal")},
          ${ext("https://ko-fi.com/L4L1SWCRA", "Ko-fi")},
          ${ext("https://github.com/sponsors/arcanis2k3", "GitHub Sponsors")}
        </p>
        <div class="footer-base">
          <p>© 2026 Sebastian Fleckenstein</p>
          <a class="cf-badge" href="https://www.cloudflare.com/" target="_blank" rel="noopener noreferrer">
            <img src="/BDES-5287_ProtectedByCloudflareBadge_web_badges_5.png" alt="Protected by Cloudflare" width="140" height="36" />
          </a>
        </div>
      </div>
    </footer>`;
}

function hreflang(file) {
  const links = LANGS.map(
    (lang) =>
      `    <link rel="alternate" hreflang="${lang}" href="https://idroot.org/${lang}/${file}" />`,
  );
  links.push(
    `    <link rel="alternate" hreflang="x-default" href="https://idroot.org/en/${file}" />`,
  );
  return links.join("\n");
}

function shell(lang, file, title, description, body) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#f7fafd" />
${hreflang(file)}
    <link rel="canonical" href="https://idroot.org/${lang}/${file}" />
    <meta name="robots" content="index, follow" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Serif+Display&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/site.css" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="shortcut icon" href="/favicon.ico" />
  </head>
  <body>
${header(lang, file)}
    <main id="main">
${body}
    </main>
${footer(lang)}
    <script src="/chat/widget.js" defer></script>
    <script src="/site.js" defer></script>
    <script src="/shared.js" defer></script>
  </body>
</html>
`;
}

function home(lang) {
  return `      <div class="wrap hero">
        <div class="hero-copy">
          <p class="eyebrow">IDroot</p>
          <h1>${lang === "ja" ? "本当は、<br />だれと話していますか？" : t(lang, "h1")}</h1>
          <p class="lede">${t(lang, "lede")}</p>
          <p class="hero-help">${t(lang, "heroHelp")}</p>
          <p class="beta-line"><a href="/${lang}/about.html">${t(lang, "betaLine")}</a> ${t(lang, "betaSoon")}</p>
          <div class="hero-actions">
            <a class="btn" href="#products">${t(lang, "ctaProducts")}</a>
            <a class="btn btn-quiet" href="/${lang}/authenticator.html">${t(lang, "ctaAuth")}</a>
          </div>
        </div>
        <div class="hero-art">
          <img src="/illustrations/hero.svg" alt="${t(lang, "heroAlt")}" width="760" height="540" fetchpriority="high" />
        </div>
      </div>
      <section class="wrap products" id="products">
        <div id="how-it-works"></div>
        <div id="why"></div>
        <h2 class="section-title">${t(lang, "products")}</h2>
        <div class="product-grid">
          <a class="product-card" id="identity-hub" href="/${lang}/identity-hub.html">
            <img class="illu tile-hub" src="/illustrations/hub.svg" alt="" width="320" height="220" />
            <span class="status status-alpha">${t(lang, "hubStatus")}</span>
            <h3>${t(lang, "hubName")}</h3>
            <p class="sentence">${t(lang, "hubSentence")}</p>
            <span class="more">${t(lang, "view")}</span>
          </a>
          <a class="product-card" href="/${lang}/authenticator.html">
            <img class="illu tile-auth" src="/illustrations/authenticator.svg" alt="" width="320" height="220" />
            <span class="status status-ok">${t(lang, "authStatus")}</span>
            <h3>${t(lang, "authName")}</h3>
            <p class="sentence">${t(lang, "authSentence")}</p>
            <span class="more">${t(lang, "view")}</span>
          </a>
          <a class="product-card" href="/${lang}/cloud.html">
            <img class="illu tile-cloud" src="/illustrations/cloud.svg" alt="" width="320" height="220" />
            <span class="status status-plan">${t(lang, "cloudStatus")}</span>
            <h3>${t(lang, "cloudName")}</h3>
            <p class="sentence">${t(lang, "cloudSentence")}</p>
            <span class="more">${t(lang, "view")}</span>
          </a>
        </div>
        <a class="side-card" href="/${lang}/integrations.html">
          <img class="illu" src="/illustrations/integrations.svg" alt="" width="320" height="140" />
          <div>
            <p class="kicker">${t(lang, "also")}</p>
            <h3>${t(lang, "intName")}</h3>
            <p class="sentence">${t(lang, "intSentence")}</p>
            <span class="more">${t(lang, "view")}</span>
          </div>
        </a>
      </section>
      <section class="wrap statement" id="about">
        <h2>${t(lang, "statementH")}</h2>
        <p>${t(lang, "s1")}</p>
        <p>${t(lang, "s2")}</p>
        <p>${t(lang, "s3")}</p>
      </section>`;
}

function authenticator(lang) {
  return `      <article class="wrap page">
        <a class="back" href="/${lang}/index.html#products">${t(lang, "all")}</a>
        <div class="product-hero">
          <div>
            <span class="status status-ok">${t(lang, "authStatus")}</span>
            <h1>${t(lang, "authName")}</h1>
            <p class="lede">${t(lang, "authLede")}</p>
            <div class="hero-actions">
              <a class="btn" href="${APK}">${t(lang, "download")}</a>
              <a class="btn btn-quiet" href="${REPO}" target="_blank" rel="noopener noreferrer">${t(lang, "source")}</a>
            </div>
            <p class="soon">${t(lang, "soon")}</p>
            <p class="note">${t(lang, "apkBefore")}<a href="${REL_354}" target="_blank" rel="noopener noreferrer">${t(lang, "apkLink")}</a>${t(lang, "apkAfter")}</p>
          </div>
          <img class="illu tile-auth" src="/illustrations/authenticator.svg" alt="" width="320" height="220" />
        </div>
        <section class="block">
          <h2>${t(lang, "does")}</h2>
          <ul class="feature-list">
            <li>${t(lang, "f1")}</li>
            <li>${t(lang, "f2")}</li>
            <li>${t(lang, "f3")}</li>
            <li>${t(lang, "f4")}</li>
            <li>${t(lang, "f5")}</li>
          </ul>
        </section>
        <section class="block">
          <h2>${t(lang, "shots")}</h2>
          <div class="shots">
            <figure>
              <img src="/images/authenticator/vault.jpg" alt="${t(lang, "shot1")}" width="720" height="1600" />
            </figure>
            <figure>
              <img src="/images/authenticator/appearance.jpg" alt="${t(lang, "shot2")}" width="720" height="1600" />
            </figure>
          </div>
          <p class="note">${t(lang, "shotCap")}</p>
        </section>
        <p class="fine">${t(lang, "authFine")}</p>
      </article>`;
}

function hub(lang) {
  return `      <article class="wrap page">
        <a class="back" href="/${lang}/index.html#products">${t(lang, "all")}</a>
        <div class="product-hero">
          <div>
            <span class="status status-alpha">${t(lang, "hubStatus")}</span>
            <h1>${t(lang, "hubName")}</h1>
            <p class="lede">${t(lang, "hubLede")}</p>
            <ul class="plain-list">
              <li>${t(lang, "hub1")}</li>
              <li>${t(lang, "hub2")}</li>
              <li>${t(lang, "hub3")}</li>
            </ul>
            <p class="note">${t(lang, "hubNote")}</p>
            <div class="hero-actions">
              <a class="btn btn-quiet" href="${contactPath(lang)}">${t(lang, "contactCta")}</a>
              <a class="btn btn-quiet" href="/${lang}/status.html">${t(lang, "status")}</a>
            </div>
          </div>
          <img class="illu tile-hub" src="/illustrations/hub.svg" alt="" width="320" height="220" />
        </div>
        <section class="block">
          <h2>${t(lang, "planned")}</h2>
          <div class="concept-grid">
            <article class="concept-card">
              <img src="/illustrations/disclosure.svg" alt="" width="320" height="200" />
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>${t(lang, "discloseTitle")}</h3>
              <p class="sentence">${t(lang, "discloseText")}</p>
            </article>
            <article class="concept-card">
              <img src="/illustrations/agreement.svg" alt="" width="320" height="200" />
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>${t(lang, "agreeTitle")}</h3>
              <p class="sentence">${t(lang, "agreeText")}</p>
            </article>
            <article class="concept-card">
              <img src="/illustrations/credits.svg" alt="" width="320" height="200" />
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>${t(lang, "creditTitle")}</h3>
              <p class="sentence">${t(lang, "creditText")}</p>
            </article>
          </div>
        </section>
      </article>`;
}

function cloud(lang) {
  return `      <article class="wrap page">
        <a class="back" href="/${lang}/index.html#products">${t(lang, "all")}</a>
        <div class="product-hero">
          <div>
            <span class="status status-plan">${t(lang, "cloudStatus")}</span>
            <h1>${t(lang, "cloudName")}</h1>
            <p class="lede">${t(lang, "cloudLede")}</p>
            <p class="note">${t(lang, "cloudIntro")}</p>
            <p class="note">${t(lang, "encryptLine")}</p>
          </div>
          <img class="illu tile-cloud" src="/illustrations/cloud.svg" alt="" width="320" height="220" />
        </div>
        <section class="block">
          <h2>${t(lang, "plansTitle")}</h2>
          <p class="note">${t(lang, "sizesNote")}</p>
          <div class="plan-grid">
            <article class="plan-card">
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>15 GB</h3>
              <p class="price">${t(lang, "freeLabel")}</p>
            </article>
            <article class="plan-card">
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>125 GB</h3>
              <p class="price">${esc(CLOUD_PRICE_125)} ${esc(CLOUD_PERIOD[lang])}</p>
            </article>
            <article class="plan-card">
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>1 TB</h3>
              <p class="price">${esc(CLOUD_PRICE_1TB)} ${esc(CLOUD_PERIOD[lang])}</p>
            </article>
            <article class="plan-card">
              <span class="status status-plan">${t(lang, "planned")}</span>
              <h3>5 TB</h3>
              <p class="price">${esc(CLOUD_PRICE_5TB)} ${esc(CLOUD_PERIOD[lang])}</p>
            </article>
          </div>
        </section>
      </article>`;
}

function integrations(lang) {
  return `      <article class="wrap page">
        <a class="back" href="/${lang}/index.html#products">${t(lang, "all")}</a>
        <div class="product-hero">
          <div>
            <p class="kicker">${t(lang, "also")}</p>
            <h1>${t(lang, "intName")}</h1>
            <p class="lede">${t(lang, "intLede")}</p>
            <ul class="plain-list">
              <li>${t(lang, "int1")}</li>
              <li>${t(lang, "int2")}</li>
              <li>${t(lang, "int3")}</li>
            </ul>
            <p class="note">${t(lang, "intNote")}</p>
            <ul class="plain-list">
              <li><a href="/${lang}/terms.html">${t(lang, "terms")}</a></li>
              <li><a href="/${lang}/status.html">${t(lang, "status")}</a></li>
              <li><a href="/${lang}/developers.html">${t(lang, "devCta")}</a></li>
              <li><a href="${DASHBOARD}" target="_blank" rel="noopener noreferrer">${t(lang, "dashCta")}</a></li>
            </ul>
          </div>
          <img class="illu" src="/illustrations/integrations.svg" alt="" width="320" height="140" />
        </div>
      </article>`;
}

function statusPage(lang) {
  return `      <article class="wrap page">
        <span class="status status-alpha">${t(lang, "hubStatus")}</span>
        <h1>${t(lang, "statusTitle")}</h1>
        <p class="lede">${t(lang, "statusLede")}</p>
        <div class="concept-grid">
          <article class="concept-card">
            <span class="status status-alpha">${t(lang, "hubStatus")}</span>
            <h3>${t(lang, "hubName")}</h3>
            <p class="sentence">${t(lang, "hubNote")}</p>
          </article>
          <article class="concept-card">
            <span class="status status-ok">${t(lang, "authStatus")}</span>
            <h3>${t(lang, "authName")}</h3>
            <p class="sentence">${t(lang, "authSentence")}</p>
          </article>
          <article class="concept-card">
            <span class="status status-plan">${t(lang, "cloudStatus")}</span>
            <h3>${t(lang, "cloudName")}</h3>
            <p class="sentence">${t(lang, "cloudLede")}</p>
          </article>
        </div>
        <section class="history">
          <h2>${t(lang, "statusPast")}</h2>
          <article>
            <time datetime="2026-09-18">2026-09-18</time>
            <p>${t(lang, "past1")}</p>
          </article>
          <article>
            <time datetime="2026-06-01">2026-06-01</time>
            <p>${t(lang, "past2")}</p>
          </article>
          <article>
            <time datetime="2026-05-31">2026-05-31</time>
            <p>${t(lang, "past3")}</p>
          </article>
        </section>
      </article>`;
}

function developers(lang) {
  return `      <article class="wrap page">
        <span class="status status-plan">${t(lang, "planned")}</span>
        <h1>${t(lang, "devTitle")}</h1>
        <p class="lede">${t(lang, "devLede")}</p>
        <p class="note">${t(lang, "devNote")}</p>
        <div class="hero-actions">
          <a class="btn btn-quiet" href="${contactPath(lang)}">${t(lang, "contactCta")}</a>
        </div>
      </article>`;
}

function feedback(lang) {
  const option = (valueKey, labelKey, selected) =>
    `<option value="${t(lang, valueKey)}"${selected ? " selected" : ""}>${t(lang, labelKey)}</option>`;
  return `      <article class="wrap page">
        <h1>${t(lang, "formTitle")}</h1>
        <p class="lede">${t(lang, "formLede")}</p>
        <p class="note">${t(lang, "formNote")}</p>
        <form class="form" id="feedback-form" onsubmit="handleFeedbackSubmit(event)">
          <div>
            <label for="name">${t(lang, "labName")}</label>
            <input id="name" name="name" type="text" autocomplete="name" placeholder="${t(lang, "phName")}" />
          </div>
          <div>
            <label for="email">${t(lang, "labEmail")}</label>
            <input id="email" name="email" type="email" autocomplete="email" required placeholder="you@email.com" />
          </div>
          <div>
            <label for="category">${t(lang, "labCategory")}</label>
            <select id="category" name="category">
              ${option("valGeneral", "optGeneral", true)}
              ${option("valBeta", "optBeta", false)}
              ${option("valBug", "optBug", false)}
              ${option("valFeature", "optFeature", false)}
              ${option("valOther", "optOther", false)}
            </select>
          </div>
          <div>
            <label for="message">${t(lang, "labMessage")}</label>
            <textarea id="message" name="message" rows="5" placeholder="${t(lang, "phMessage")}"></textarea>
          </div>
          <button class="btn" type="submit" data-loading-text="${t(lang, "txtLoading")}" data-success-text="${t(lang, "txtSuccess")}" data-error-text="${t(lang, "txtError")}">${t(lang, "btnSend")}</button>
        </form>
        <div id="form-status"></div>
      </article>`;
}

function about(lang) {
  return `      <article class="wrap page">
        <h1>${t(lang, "titleAbout")}</h1>
        <p class="lede">${t(lang, "aboutLede")}</p>
        <div class="person">
          <div class="initials" aria-hidden="true">SF</div>
          <div>
            <p class="kicker">${t(lang, "aboutTeam")}</p>
            <h2>${t(lang, "aboutLead")}</h2>
            <p>${t(lang, "aboutBio")}</p>
          </div>
        </div>
        <p class="note"><a href="mailto:contact@idroot.org">contact@idroot.org</a></p>
      </article>`;
}

const pages = [
  ["index.html", "titleHome", "metaHome", home],
  ["about.html", "titleAbout", "metaAbout", about],
  ["authenticator.html", "titleAuth", "metaAuth", authenticator],
  ["identity-hub.html", "titleHub", "metaHub", hub],
  ["cloud.html", "titleCloud", "metaCloud", cloud],
  ["integrations.html", "titleInt", "metaInt", integrations],
  ["status.html", "statusTitle", "statusLede", statusPage],
  ["developers.html", "devTitle", "devLede", developers],
  ["feedback.html", "formTitle", "formLede", feedback],
];

for (const lang of LANGS) {
  for (const [file, titleKey, metaKey, render] of pages) {
    const docTitle = ["statusTitle", "devTitle", "formTitle"].includes(titleKey)
      ? `${t(lang, titleKey)} — IDroot`
      : t(lang, titleKey);
    const html = `<!-- Generated by scripts/render-site.mjs. Edit that file, then re-run it. -->\n${shell(lang, file, docTitle, t(lang, metaKey), render(lang))}`;
    writeFileSync(join(root, lang, file), html);
    if (lang === "de" && file === "feedback.html") {
      const hilfe = html.replace(
        '<link rel="canonical" href="https://idroot.org/de/feedback.html" />',
        '<link rel="canonical" href="https://idroot.org/de/hilfe-und-kontakt.html" />',
      );
      writeFileSync(join(root, "de", "hilfe-und-kontakt.html"), hilfe);
    }
  }
}

for (const lang of LANGS) {
  const target = `/${lang}/cloud.html`;
  const html = `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <title>IDroot Cloud</title>
    <link rel="canonical" href="https://idroot.org${target}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)});</script>
  </head>
  <body>
    <a href="${target}">IDroot Cloud</a>
  </body>
</html>
`;
  writeFileSync(join(root, lang, "secure-cloud.html"), html);
}

function sitemapBlock() {
  const files = pages
    .map(([file]) => file)
    .filter((file) => !["index.html", "status.html", "feedback.html"].includes(file));
  const urls = [];
  for (const file of files) {
    for (const lang of LANGS) {
      const alternates = LANGS.map(
        (code) =>
          `    <xhtml:link rel="alternate" hreflang="${code}" href="https://idroot.org/${code}/${file}"/>`,
      ).join("\n");
      urls.push(`  <url>
    <loc>https://idroot.org/${lang}/${file}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://idroot.org/en/${file}"/>
${alternates}
  </url>`);
    }
  }
  return `  <!-- site-products:start -->\n${urls.join("\n")}\n  <!-- site-products:end -->`;
}

const sitemapPath = join(root, "sitemap.xml");
let sitemap = readFileSync(sitemapPath, "utf8");
const block = sitemapBlock();
if (sitemap.includes("<!-- site-products:start -->")) {
  sitemap = sitemap.replace(/  <!-- site-products:start -->[\s\S]*?<!-- site-products:end -->/, block);
} else {
  sitemap = sitemap.replace("</urlset>", `${block}\n</urlset>`);
}
writeFileSync(sitemapPath, sitemap);

console.log(`Wrote ${LANGS.length * pages.length} pages`);
