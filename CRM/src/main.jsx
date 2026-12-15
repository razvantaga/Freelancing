import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import DataProvider from "./components/common/DataProvider";

//      Prioritate mare: FUNDATIA
// #	Funcționalitate	Situația actuală	De ce contează
// 1	Persistența datelor(backend + bază de date, sau temporar localStorage)	Datele vin din JSON și se pierd la refresh	Fără ea, niciun CRUD nu are efect real -- bifat
// 2	Autentificare(login, logout, sesiune)	Utilizatorul „Alex Rivera” e hardcodat	Datele sunt private; e baza pentru roluri
// 3	Routing cu URL - uri(/invoices/123)	Tab - urile sunt state în App.jsx	Link - uri partajabile, butonul Back, refresh pe aceeași pagină -- bifat
// 4	Date legate între module Payments nu schimbă statusul facturii; Clients se calculează o singură dată din JSON	O plată înregistrată trebuie să marcheze factura plătită și să actualizeze soldul clientului -- bifat
// 5	Dashboard și Reports calculate din date	Sumele, graficele și listele sunt hardcodate în externalData.js	Altfel cifrele nu reflectă realitatea -- bifat

//        Prioritate medie: FUNCTII DE FACTURARE
// #	Funcționalitate	Situația actuală
// 6	Facturi cu linii de produs / serviciu, TVA, discount și total calculat	O factură are doar o sumă -- bifat
// 7	Generare PDF pentru factură și trimitere pe email	Lipsește
// 8	Plăți parțiale și sold rămas pe factură	Statusul partially_paid există, dar nu are logică  -- bifat
// 9	Refund pentru plăți	Acțiunea există în meniu, dar nu face nimic -- bifat
// 10	Facturi recurente(abonamente lunare)	Lipsește
// 11	Mai multe monede, cu curs de schimb	Facturile sunt fixate pe USD
// 12	Detectare automată „overdue” după dueDate	Statusul e static
// 13	Upload de chitanțe la cheltuieli	Butonul „Upload receipt” nu face nimic
// 14	Export CSV / PDF / ZIP pentru contabil	Butoanele din Reports nu fac nimic
// 15	Settings funcțional(profil, firmă, valori implicite pentru facturi)	Formularele nu salvează

//          Prioritate medie: FUNCTIILE CRM PROPRIU-ZISE
// #	Funcționalitate	Ce înseamnă
// 16	Pagină de detaliu pentru client	Facturile, plățile, notele și istoricul clientului într - un singur loc
// 17	Mai multe persoane de contact per client	Acum există un singur contact 
// 18	Pipeline de vânzări(leads → ofertă → negociere → câștigat / pierdut)	Vizualizare Kanban, cu valoare estimată pe deal
// 19	Oferte(quotes) convertibile în factură	Un flux standard în CRM - urile de facturare
// 20	Activități și task - uri(apeluri, întâlniri, follow - up) cu termen	Legate de client sau de deal
// 21	Notițe și jurnal de activitate(timeline)	Cine a modificat ce și când -- bifat
// 22	Remindere automate pe email pentru facturile restante	Butonul „Send reminder” nu face nimic
// 23	Notificări în aplicație	Iconița de notificări e doar vizuală -- bifat
// 24	Căutare globală(Ctrl K)	Butonul e doar vizual -- bifat

//          Prioritate mică: EXTINDERI
// #	Funcționalitate	Observații
// 25	Roluri și permisiuni(admin, contabil, vânzări)	După autentificare
// 26	Mai mulți utilizatori într - un workspace	Echipă cu drepturi diferite
// 27	Import CSV pentru clienți și cheltuieli	Migrare din alte sisteme
// 28	Integrări de plată(Stripe, PayPal) cu link de plată pe factură	Statusul se actualizează automat prin webhook
// 29	Calendar pentru task - uri și scadențe	Opțional, sincronizat cu Google Calendar
// 30	Tag - uri și câmpuri personalizate pe clienți	Pentru segmentare
// 31	Filtre salvate și sortare pe coloane	Listele au acum doar filtre de bază
// 32	Ștergere reversibilă(arhivare) în loc de ștergere definitivă	Acum ștergerea e permanentă
// 33	Traduceri(i18n)	Textele sunt amestecate: UI - ul e în engleză, iar validările clienților în română -- bifat

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <DataProvider>
                <App />
            </DataProvider>
        </BrowserRouter>
    </StrictMode>,
);
