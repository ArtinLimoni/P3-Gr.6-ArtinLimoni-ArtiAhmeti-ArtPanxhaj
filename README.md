<div align="center">

# 🧠 BeyondTicks
**Aplikacion në gjuhën shqipe për vetë-monitorimin e tikeve, mbajtjen e ditarit dhe përgatitjen e bisedave me profesionistët shëndetësorë.**

![Status](https://img.shields.io/badge/Status-Prototip_Lokal-blue?style=flat-square)
![Language](https://img.shields.io/badge/Gjuha-Shqip-red?style=flat-square)
![Built With](https://img.shields.io/badge/Built_with-React_%2B_Vite-61DAFB?style=flat-square&logo=react&logoColor=black)
![Security](https://img.shields.io/badge/Auth-PBKDF2_%2B_Salt-green?style=flat-square)

</div>

---

## 📖 Përmbledhje

**BeyondTicks** është një aplikacion ueb demonstrues i krijuar për të ndihmuar përdoruesit të regjistrojnë, kuptojnë dhe menaxhojnë më lehtë episodet e tikeve në përditshmëri. Aplikacioni bashkon gjurmimin e shpejtë, mjetet qetësuese, edukimin dhe gjenerimin e një raporti të strukturuar për vizitat mjekësore.

> ⚠️ **Shënim i rëndësishëm mjekësor:** Ky projekt është krijuar për qëllime demonstruese dhe studentore. **Nuk jep diagnozë mjekësore, nuk rekomandon trajtim dhe nuk zëvendëson profesionistin shëndetësor.** Mos vendos të dhëna identifikuese ose informacione që nuk dëshiron t'i ruash në këtë pajisje.

---

## ✨ Modulet dhe Organizimi i Aplikacionit

Aplikacioni është i strukturuar në 5 seksione kryesore:

| Moduli | Përshkrimi |
| :--- | :--- |
| **🏠 Ballina** | Përmbledhja e gjendjes aktuale dhe hyrjet e shpejta (quick actions) për regjistrim të menjëhershëm. |
| **📊 Aktiviteti** | Historia e plotë e tikeve, ditari ditor, raporti i përmbledhur për mjekun, pyetjet e shpeshta (FAQ) dhe qendra e informimit. |
| **🛠️ Mjetet** | Regjistrimi i shpejtë i një tiku, ushtrime të udhëzuara të frymëmarrjes dhe kartela shpjeguese. |
| **🔐 Llogaria & Siguria** | Menaxhimi i profilit, ndryshimi i fjalëkalimit me matës sigurie, regjistri lokal i aktivitetit të sigurisë dhe preferencat. |
| **🛡️ Privatësia** | Kontroll i plotë mbi të dhënat: eksportimi (shkarkimi) ose fshirja e përhershme e tyre nga pajisja. |

---

## 🔄 Si Funksionon (Rrjedha e Përdorimit)

1. **Krijimi i llogarisë lokale:** Përdoruesi regjistrohet me një pseudonim dhe fjalëkalim direkt në shfletues.
2. **Regjistrimi i përditshëm:** Shtohen episode të tikeve ose shënime në ditar me vetëm disa klikime nga *Ballina* ose *Mjetet*.
3. **Menaxhimi i stresit:** Përdoren ushtrimet e frymëmarrjes dhe kartelat edukative në momente ngarkese.
4. **Përgatitja për vizitën mjekësore:** Gjenerohet raporti i përmbledhur tek *Aktiviteti* për ta diskutuar me mjekun.
5. **Kontrolli i plotë mbi privatësinë:** Të dhënat mund të eksportohen në çdo kohë ose të fshihen plotësisht nga pajisja.

---

## 🛠️ Teknologjitë dhe Arkitektura

* **Frontend:** React + Vite për ndërfaqe të shpejtë dhe reaktive.
* **Kriptografia (Client-Side):** Web Crypto API (`crypto.subtle`) për gjenerimin e `salt` unik (`crypto.randomUUID()`) dhe derivimin e fjalëkalimit me **PBKDF2 (SHA-256, 100,000 iteracione)**.
* **Ruajtja e të dhënave:** `localStorage` i shfletuesit, pa varësi nga serverë të jashtëm.
* **Qasja e dizajnit:** Mobile-first, i fokusuar në qartësi vizuale, aksesueshmëri dhe përdorim të lehtë në gjuhën shqipe.

---

## 🚀 Nisja në Kompjuter

Ndiq hapat e mëposhtëm për ta ekzekutuar projektin lokalisht:

1. Instalo [Node.js LTS](https://nodejs.org/) nëse nuk e ke.
2. Hape terminalin në folderin ku ndodhet `package.json`.
3. Ekzekuto:
   ```bash
   npm install
   npm run dev



## Authors
- [@ArtinLimoni](https://github.com/ArtinLimoni)
- [@artiahmeti](https://github.com/artiahmeti)
- [@artpanxhaj](https://github.com/artpanxhaj)

