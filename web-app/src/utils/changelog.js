/**
 * Historial de versions i registre de millores - Generador d'Horaris Escolars
 */

export const APP_VERSION = "3.4.1";

export const APP_CHANGELOG = [
  {
    version: "3.4.1",
    date: "2026-12-13",
    title: "Historial de versions, comprovador d'actualitzacions i portal públic renovat",
    highlights: [
      "Nou centre d'Historial de Versions accessible des de la capçalera i el peu de pàgina amb el detall d'evolució de l'aplicació.",
      "Comprovació en línia de noves versions publicades a GitHub Pages (version.json sense memòria cau) amb actualització directa.",
      "Estandardització del repositori públic amb documentació visual renovada, llicència GNU AGPL v3 completa i previsualització Open Graph."
    ]
  },
  {
    version: "3.4.0",
    date: "2026-09-14",
    title: "Suport Multi-Etapa (Infantil I3–I5 i Primària 1r–6è), sessions mixtes i desplegament a GitHub Pages",
    highlights: [
      "Franges horàries independents per a Educació Infantil (hàbits, ambients, racons) i Educació Primària amb prevenció creuada de conflictes d'especialistes i aules compartides.",
      "Suport per a sessions de 45 minuts i mòduls mixtos (30m, 45m, 50m, 1h, 1.5h, 2h) amb càlcul automàtic de sessions setmanals.",
      "Reordenació de franges horàries amb Drag & Drop i botó d'ordenació cronològica automàtica en 1 clic.",
      "Gestor editable i persistent d'àmbits i assignatures suggerides per etapa i publicació automàtica a GitHub Pages (CI/CD)."
    ]
  },
  {
    version: "3.3.0",
    date: "2026-07-20",
    title: "Motor CSP en Web Worker, logotip oficial del centre i plantilla Excel de 6 pestanyes",
    highlights: [
      "Execució del motor de resolució CSP en fil secundari (Web Worker) garantint una interfície 100 % fluida sense bloquejos.",
      "Plantilla Excel (.xlsx) reorganitzada en 6 fulls oficials amb reconeixement d'especialitats i tutories entre parèntesis.",
      "Càrrega del logotip oficial del centre amb renderitzat automàtic a la capçalera dels informes PDF vectorials i graelles Excel."
    ]
  },
  {
    version: "3.2.0",
    date: "2026-06-15",
    title: "Franges asimètriques per dia, criteris pedagògics i editor Drag & Drop",
    highlights: [
      "Definició independent de franges horàries per a cada dia de la setmana per adaptar-se a mitges hores de lectura o tardes diferenciades.",
      "Graella interactiva d'horaris amb edició manual per Drag & Drop, detecció immediata de col·lisions i historial de desfer (Ctrl+Z).",
      "Criteris pedagògics configurables: màxim d'hores lectives diàries per docent, prevenció d'hores buides (finestres) i protecció de divendres tarda."
    ]
  },
  {
    version: "3.0.0",
    date: "2026-05-10",
    title: "Nova arquitectura web SPA 100 % client-side en 8 passos",
    highlights: [
      "Assistent guiat en 8 passos: Mestres, Grups i Aules, Activitats, Validació prèvia, Bloquejos globals, Generació CSP, Editor visual i Exportació.",
      "Privacitat RGPD total: persistència automàtica a localStorage i còpies de seguretat locals en format JSON sense cap servidor extern.",
      "Exportació d'horaris per grups, docents i espais en PDF vectorial (jsPDF) i fulls de càlcul Excel formatats (ExcelJS)."
    ]
  }
];

/**
 * Compara dues versions semàntiques (ex. "3.4.2" vs "3.4.1").
 * Retorna true només si remoteVer és estrictament superior a currentVer.
 */
export function isNewerVersion(remoteVer, currentVer) {
  const parse = (v) =>
    String(v || "")
      .replace(/^v/i, "")
      .split(".")
      .map((n) => parseInt(n, 10) || 0);

  const r = parse(remoteVer);
  const c = parse(currentVer);
  const maxLen = Math.max(r.length, c.length);

  for (let i = 0; i < maxLen; i++) {
    const rv = r[i] ?? 0;
    const cv = c[i] ?? 0;
    if (rv > cv) return true;
    if (rv < cv) return false;
  }
  return false;
}
