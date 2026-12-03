/**
 * ЧЕРНОВИК политики конфиденциальности — на проверку юристу Forge.
 * Основа: Закон Республики Молдова о защите персональных данных № 195/2024 (дату вступления в силу сверить).
 * [ПЛЕЙСХОЛДЕР] — реквизиты оператора (юрлицо, IDNO, адрес, email).
 */
export const OPERATOR = {
  name: "[ПЛЕЙСХОЛДЕР: юрлицо Forge Academy]",
  idno: "[ПЛЕЙСХОЛДЕР: IDNO]",
  address: "[ПЛЕЙСХОЛДЕР: адрес]",
  email: "[ПЛЕЙСХОЛДЕР: email]",
};

type Section = { h: string; p: string[] };

export const privacy: Record<"ru" | "ro", { updated: string; sections: Section[] }> = {
  ru: {
    updated: "Редакция от [ПЛЕЙСХОЛДЕР: дата]",
    sections: [
      { h: "Кто обрабатывает данные", p: [`Оператор: ${OPERATOR.name}, IDNO ${OPERATOR.idno}, ${OPERATOR.address}. Связь по вопросам данных: ${OPERATOR.email}.`] },
      { h: "Какие данные мы собираем", p: ["Из формы заявки: имя, телефон, сфера бизнеса и роль (если указаны), выбранное размещение, комментарий.", "Технические данные: язык страницы, источник перехода (UTM-метки, идентификаторы рекламных кликов), адрес страницы, браузер, хэш IP-адреса (сам IP-адрес не хранится)."] },
      { h: "Зачем", p: ["Чтобы связаться с вами по заявке, ответить на вопросы, выставить счёт и организовать поездку.", "Чтобы защищать форму от спама и понимать, какие рекламные каналы работают."] },
      { h: "Основание", p: ["Ваше согласие, которое вы даёте галочкой в форме, и подготовка договора по вашему запросу. Согласие можно отозвать в любой момент, написав нам."] },
      { h: "Кому передаются данные", p: ["Сотрудникам Forge Academy, которые работают с заявками. Данные хранятся у поставщиков, которые обеспечивают работу сайта: Supabase (база данных, регион ЕС), Vercel (хостинг), Telegram (уведомление менеджеру). При вашем согласии на cookie — Google Analytics и Meta (Facebook/Instagram)."] },
      { h: "Сколько храним", p: ["Заявки — до [ПЛЕЙСХОЛДЕР: срок] после окончания экспедиции, затем удаляем, если вы не стали участником (тогда — сколько требует законодательство о бухучёте)."] },
      { h: "Cookie", p: ["Необходимые cookie запоминают язык и ваш выбор по cookie. Аналитические (Google Analytics) и маркетинговые (Meta Pixel) загружаются только после вашего согласия. Изменить выбор можно по ссылке «Настройки cookie» внизу страницы."] },
      { h: "Ваши права", p: ["Вы можете запросить доступ к своим данным, их исправление или удаление, ограничить обработку или отозвать согласие — напишите на адрес оператора. Жалобу можно подать в Национальный центр по защите персональных данных Республики Молдова."] },
    ],
  },
  ro: {
    updated: "Versiunea din [PLACEHOLDER: data]",
    sections: [
      { h: "Cine prelucrează datele", p: [`Operator: ${OPERATOR.name}, IDNO ${OPERATOR.idno}, ${OPERATOR.address}. Contact pentru întrebări despre date: ${OPERATOR.email}.`] },
      { h: "Ce date colectăm", p: ["Din formularul de înscriere: numele, telefonul, domeniul afacerii și rolul (dacă le indici), tipul de cazare ales, comentariul.", "Date tehnice: limba paginii, sursa vizitei (etichete UTM, identificatori ai clicurilor publicitare), adresa paginii, browserul, hash-ul adresei IP (adresa IP în sine nu se păstrează)."] },
      { h: "De ce", p: ["Ca să te contactăm în legătură cu cererea, să răspundem la întrebări, să emitem factura și să organizăm călătoria.", "Ca să protejăm formularul de spam și să înțelegem ce canale publicitare funcționează."] },
      { h: "Temeiul", p: ["Acordul tău, exprimat prin bifa din formular, și pregătirea contractului la cererea ta. Poți retrage acordul oricând, scriindu-ne."] },
      { h: "Cui transmitem datele", p: ["Angajaților Forge Academy care lucrează cu cererile. Datele sunt păstrate la furnizorii care asigură funcționarea site-ului: Supabase (baza de date, regiunea UE), Vercel (hosting), Telegram (notificarea managerului). Cu acordul tău pentru cookie — Google Analytics și Meta (Facebook/Instagram)."] },
      { h: "Cât timp păstrăm", p: ["Cererile — până la [PLACEHOLDER: termen] după încheierea expediției, apoi le ștergem dacă nu ai devenit participant (altfel — cât cere legislația contabilă)."] },
      { h: "Cookie", p: ["Cookie-urile necesare rețin limba și alegerea ta privind cookie-urile. Cele de analitică (Google Analytics) și marketing (Meta Pixel) se încarcă doar după acordul tău. Poți schimba alegerea prin linkul „Setări cookie” din subsolul paginii."] },
      { h: "Drepturile tale", p: ["Poți solicita accesul la date, rectificarea sau ștergerea lor, restricționarea prelucrării sau retragerea acordului — scrie la adresa operatorului. O plângere poate fi depusă la Centrul Național pentru Protecția Datelor cu Caracter Personal al Republicii Moldova."] },
    ],
  },
};
