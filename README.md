# BeyondTicks

BeyondTicks është një aplikacion demonstrues në gjuhën shqipe për vetë-monitorimin e tikeve, mbajtjen e ditarit dhe përgatitjen e një përmbledhjeje për bisedë me profesionistin shëndetësor.

## Nisja në kompjuter

1. Instalo [Node.js LTS](https://nodejs.org/) nëse nuk e ke.
2. Hape terminalin në folderin ku ndodhet `package.json`.
3. Ekzekuto:

```bash
npm install
npm run dev
```

4. Hape adresën lokale që shfaq Vite në terminal (zakonisht `http://localhost:5173`).

## Llogaria dhe të dhënat

- Krijo llogari me pseudonim dhe fjalëkalim, pastaj përdor të njëjtat të dhëna për kyçje.
- Llogaria dhe shënimet ruhen lokalisht në `localStorage` të shfletuesit.
- Fjalëkalimi ruhet si hash PBKDF2 me salt; nuk ruhet si tekst i lexueshëm.
- Kjo është llogari lokale demonstrimi, jo autentikim me server. Nuk ka sinkronizim mes pajisjeve dhe të dhënat shëndetësore nuk janë të enkriptuara.
- Nëse pastrohen të dhënat e shfletuesit ose përdoret pajisje/shfletues tjetër, llogaria lokale nuk bartet automatikisht.
- Përdor faqen Privatësia për të shkarkuar ose fshirë të dhënat.

## Kufizime të rëndësishme

Ky projekt është demonstrues/studentor. Nuk jep diagnozë, nuk rekomandon trajtim dhe nuk e zëvendëson profesionistin shëndetësor. Mos vendos të dhëna identifikuese ose informacione që nuk dëshiron t'i ruash në këtë pajisje. Për përdorim real me të dhëna shëndetësore duhen rishikuar siguria, enkriptimi, autentikimi, pëlqimi dhe kërkesat ligjore.


## Organizimi i ri i aplikacionit

- **Ballina**: përmbledhja dhe hyrjet e shpejta.
- **Aktiviteti**: historia e tikeve, ditari, raporti për mjekun, pyetjet e shpeshta dhe qendra e informimit.
- **Mjetet**: regjistrimi i një tiki, ushtrimi i frymëmarrjes dhe kartela shpjeguese.
- **Llogaria & siguria**: profili, ndryshimi i fjalëkalimit, aktiviteti lokal i sigurisë dhe preferencat.
- **Privatësia**: eksportimi dhe fshirja e të dhënave.

## Kufizime të rëndësishme të këtij versioni

Ky është ende prototip lokal. Llogaria dhe të dhënat ruhen në `localStorage` në shfletuesin aktual; nuk ka backend, verifikim emaili, rikuperim real të fjalëkalimit, 2FA apo menaxhim të sesioneve në pajisje të tjera. Ndryshimi i fjalëkalimit verifikohet lokalisht. Për publikim dhe përdorim me të dhëna shëndetësore duhet backend i sigurt, databazë, enkriptim i të dhënave, autentikim dhe proces i verifikuar për rikuperimin e llogarisë.
