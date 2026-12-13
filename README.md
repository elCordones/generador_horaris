<div align="center">
  <img src="web-app/public/favicon.svg" alt="Logo Generador d'Horaris Escolars" width="96" height="96">

  <h1>Generador d'Horaris Escolars</h1>

  <p>
    <strong>Aplicació web SPA oberta i 100 % <em>client-side</em> per a la confecció algorítmica (motor CSP), optimització i edició d'horaris d'Infantil i Primària.</strong>
  </p>

  <p>
    <a href="https://elcordones.github.io/generador_horaris/"><img src="https://img.shields.io/badge/Demo-GitHub%20Pages-2563eb?style=flat-square&logo=githubpages&logoColor=white" alt="Demo GitHub Pages"></a>
    <img src="https://img.shields.io/badge/Versi%C3%B3-3.4.1-0ea5e9?style=flat-square" alt="Versió 3.4.1">
    <img src="https://img.shields.io/badge/Motor-CSP%20Web%20Worker-10b981?style=flat-square&logo=react&logoColor=white" alt="React 19 + CSP Web Worker">
    <a href="LICENSE"><img src="https://img.shields.io/badge/Codi-AGPL%20v3-f97316?style=flat-square&logo=gnu&logoColor=white" alt="Llicència codi AGPL v3"></a>
    <a href="https://creativecommons.org/licenses/by-sa/4.0/"><img src="https://img.shields.io/badge/Continguts-CC%20BY--SA%204.0-64748b?style=flat-square&logo=creativecommons&logoColor=white" alt="CC BY-SA 4.0"></a>
  </p>

  <p>
    <a href="https://elcordones.github.io/generador_horaris/"><strong>🌐 Obrir l'Aplicació en directe</strong></a>
    &nbsp;·&nbsp;
    <a href="#-guia-ràpida-dús"><strong>🚀 Guia d'ús</strong></a>
    &nbsp;·&nbsp;
    <a href="GUIA_US_USUARI.md"><strong>📖 Manual complet</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/elCordones/generador_horaris/issues"><strong>🐛 Informar d'un error o millora</strong></a>
  </p>
</div>

---

## 📸 Vista prèvia de l'aplicació

<p align="center">
  <img src="docs/screenshots/home-light.png" alt="Pantalla principal de l'assistent del Generador d'Horaris Escolars" width="100%">
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/schedule-editor.png" alt="Graella interactiva d'horaris generada pel motor CSP amb edició Drag & Drop" width="100%">
      <br>
      <sub><b>Graella interactiva generada pel motor CSP amb Drag &amp; Drop i desfer (Ctrl+Z)</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/settings-multietapa.png" alt="Configuració del centre amb franges multi-etapa Infantil i Primària" width="100%">
      <br>
      <sub><b>Configuració Multi-Etapa (Infantil I3–I5 i Primària 1r–6è) i logotip oficial</b></sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/screenshots/export-pdf-excel.png" alt="Exportació oficial d'horaris a PDF vectorial i Excel formatat" width="85%">
      <br>
      <sub><b>Exportació oficial en PDF vectorial (per grups, mestres i aules) i Excel (.xlsx)</b></sub>
    </td>
  </tr>
</table>

---

## 🎯 Què és i a qui s'adreça?

**Generador d'Horaris Escolars** és una aplicació web oberta que substitueix les hores d'encaix manual en fulls de càlcul per un **motor algorítmic de satisfacció de restriccions (CSP)** que executa milers d'iteracions en segon pla sense bloquejar el navegador. Admet les particularitats reals dels centres d'**Educació Infantil (I3–I5)** i **Educació Primària (1r–6è)**, incloent-hi especialistes compartits, aules comunes i franges horàries independents per etapa.

* **Destinataris:** Equips directius, caps d'estudis, coordinacions pedagògiques i claustres d'Educació Infantil i Primària.
* **Privacitat total (RGPD):** Execució **100 % *client-side*** al navegador. Els noms dels mestres, la configuració del centre i els fitxers `.xlsx` / `.json` no s'envien mai a cap servidor extern.

---

## ✨ Funcionalitats principals

* **Suport Multi-Etapa natiu (Infantil I3–I5 i Primària 1r–6è):** Franges horàries independents (*Hàbits, Racons, Ambients, Esbarjos*) amb resolució creuada de conflictes quan mestres especialistes (Anglès, Música, EF/Psicomotricitat) o aules es comparteixen entre etapes.
* **Motor CSP en fil secundari (Web Worker):** Càlcul intensiu fora del fil principal per mantenir la interfície fluida a 60 fps, amb validació prèvia d'hores i restriccions abans de generar.
* **Sessions mixtes i franges flexibles:** Suport natiu per a mòduls de 30m, 45m, 50m, 1h, 1.5h i 2h, reordenació Drag & Drop i ordenació cronològica en 1 clic.
* **Plantilla Excel intel·ligent en 6 pestanyes (`ExcelJS`):** Importació i exportació directa en `.xlsx`, reconeixent especialitats entre parèntesis (ex. `Joan Garcia (Educació Física, Tutor 5è A)`).
* **Editor interactiu d'horaris:** Retoc manual mitjançant **Drag & Drop** amb detecció immediata de col·lisions de mestres o espais i historial de desfer (`Ctrl+Z`).
* **Exportació oficial llesta per imprimir:** Informes **PDF vectorials** (`jsPDF`) i graelles **Excel** amb el **logotip oficial del centre**, còpia de seguretat local en `.json` i persistència automàtica a `localStorage`.

---

## 🚀 Guia ràpida d'ús

### Opció 1: Directament en línia (sense instal·lació)
1. Obre **[https://elcordones.github.io/generador_horaris/](https://elcordones.github.io/generador_horaris/)** des de Chrome, Edge, Firefox o Safari.
2. Explora l'aplicació amb les **dades d'exemple precarregades** o descarrega la **plantilla Excel de 6 pestanyes** des de la barra superior per carregar el teu centre.

### Opció 2: Execució en local (React 19 + Vite 8)
1. Clona el repositori i instal·la les dependències:
   ```bash
   git clone https://github.com/elCordones/generador_horaris.git
   cd generador_horaris/web-app
   npm install
   ```
2. Inicia el servidor local o compila la versió de producció:
   ```bash
   npm run dev     # Entorn de desenvolupament (http://localhost:5173)
   npm run build   # Compilació optimitzada a web-app/dist/
   ```

---

<details>
<summary><strong>🧱 Arquitectura tècnica i estructura del projecte</strong></summary>

Aplicació SPA desenvolupada amb **React 19**, **Vite 8**, **Tailwind CSS v4**, **Web Workers API**, **ExcelJS** i **jsPDF**, desplegada automàticament a GitHub Pages via GitHub Actions.

```text
generador_horaris/
├── .github/workflows/
│   └── deploy.yml                  # CI/CD automàtic a GitHub Pages
├── web-app/
│   ├── index.html                  # App Shell + Open Graph
│   ├── public/
│   │   ├── favicon.svg             # Icona vectorial del projecte
│   │   └── version.json            # Manifest remot per comprovar actualitzacions
│   └── src/
│       ├── App.jsx                 # Estat global, localStorage i flux de 8 passos
│       ├── components/             # 8 pestanyes de l'assistent, Header, configuració i ChangelogModal
│       └── utils/
│           ├── changelog.js        # Historial estructurat de versions i comparador semàntic
│           ├── solver.js           # Motor CSP multi-etapa amb gestió de conflictes
│           ├── solverWorker.js     # Web Worker per a càlcul en segon pla
│           ├── excelTemplate.js    # Generació i lectura de la plantilla de 6 fulls
│           ├── exporters.js        # Exportadors PDF vectorial i Excel amb logotip
│           └── validation.js       # Auditoria prèvia de càrrega horària i restriccions
├── GUIA_US_USUARI.md               # Manual detallat pas a pas
├── DOCUMENTACIO_TECNICA.md         # Especificacions tècniques del motor
├── LICENSE                         # Llicència completa GNU AGPL v3
└── docs/screenshots/               # Captures de pantalla per a la documentació
```

</details>

<details>
<summary><strong>📥 Estructura de la plantilla Excel de 6 pestanyes</strong></summary>

La plantilla `.xlsx` generada des de la barra superior estructura totes les dades del centre en 6 fulls:

1. `1_INSTRUCCIONS` — Guia d'emplenament i exemples de format.
2. `2_FRANGES` — Definició de franges horàries independents per a Infantil i Primària.
3. `3_MESTRES` — Claustre amb especialitats i tutories entre parèntesis.
4. `4_GRUPS_I_AULES` — Grups classe amb etapa (`Infantil` / `Primària`) i espais compartits.
5. `5_ACTIVITATS` — Hores setmanals i durada per sessió (30m, 45m, 1h, etc.).
6. `6_BLOQUEJOS` — Franges reservades (coordinacions, claustres, exclusives).

</details>

---

## 📄 Llicència i autoria

© **David Cordones · 2026**

* **Codi font:** Llicenciat sota [**GNU AGPL v3**](LICENSE).
* **Continguts i recursos pedagògics:** Llicenciats sota [**Creative Commons BY-SA 4.0**](https://creativecommons.org/licenses/by-sa/4.0/).
