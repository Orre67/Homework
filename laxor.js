/* ==========================================================================
   Gustavs läxor – det här är den enda filen som behöver ändras varje vecka.

   Varje läxa är ett objekt i listan LAXOR. Gemensamma fält:

     id     kort unikt namn, t.ex. "spanska-v38". Resultaten sparas under det
            namnet, så byt inte id på en läxa som redan är igång.
     amne   ämnet som visas på kortet ("Spanska", "Matte", "SO", ...).
     titel  rubrik.
     till   sista dag, "ÅÅÅÅ-MM-DD". Valfritt. När dagen har passerat flyttas
            läxan ner under "Tidigare" – den går fortfarande att öva på.
     typ    "glosor", "fragor", "plugga", "klocka", "karta" eller "uppgift".
            Exempel på alla finns i README.md.

   Läxor som inte längre behövs kan tas bort helt. Resultaten i adminvyn
   finns kvar ändå.
   ========================================================================== */

const LAXOR = [

  /* ---- Glosor: ord som förhörs åt båda hållen -----------------------------
     sprak   språkkod: "es" spanska, "en" engelska, "de" tyska, "fr" franska.
             Styr uppläsningen och vilket fält som är det främmande språket.
     glosor  { es:"hola", sv:"hej", esAlt:["..."], svAlt:["..."] }
             esAlt/svAlt är fler svar som också godkänns. Stora/små bokstäver,
             accenter och ¿?¡! spelar ingen roll vid rättningen – utom om
             exakt:true, då måste accenterna vara rätt (bra för par som tu/tú).
  --------------------------------------------------------------------------- */
  {
    id: "spanska-v41",
    amne: "Spanska",
    titel: "Min familj",
    till: "2026-10-09",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"soy español",    sv:"jag är spanjor",          esAlt:["soy española"], svAlt:["jag är spansk"] },
      { es:"mis padres",     sv:"mina föräldrar" },
      { es:"mis hermanos",   sv:"mina syskon/bröder",      svAlt:["mina syskon","mina bröder"] },
      { es:"mis abuelos",    sv:"mina mor-/farföräldrar",  svAlt:["mina morföräldrar","mina farföräldrar","mina mor/farföräldrar",
                                                                    "mina far/morföräldrar","mina mor- och farföräldrar","mina far- och morföräldrar"] },
      { es:"tengo",          sv:"jag har" },
      { es:"bailar",         sv:"dansa",                   svAlt:["att dansa"] },
      { es:"tiene",          sv:"hon/han har",             svAlt:["han har","hon har","han/hon har"] },
      { es:"hermana mayor",  sv:"storasyster",             esAlt:["la hermana mayor","mi hermana mayor"], svAlt:["stor syster","äldre syster"] },
      { es:"blanco",         sv:"vit",                     esAlt:["blanca"], svAlt:["vitt"] },
      { es:"negro",          sv:"svart",                   esAlt:["negra"] }
    ]
  },

  {
    id: "spanska-v42",
    amne: "Spanska",
    titel: "Familj och fritid",
    till: "2026-10-16",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"años",               sv:"år",                  exakt:true },   /* ñ måste vara med – anos är ett annat ord */
      { es:"trabajar",           sv:"arbeta",              svAlt:["att arbeta","jobba","att jobba"] },
      { es:"también",            sv:"också",               svAlt:["även"] },
      { es:"primo",              sv:"kusin",               esAlt:["prima","el primo"] },
      { es:"en mi tiempo libre", sv:"på min fritid",       svAlt:["på fritiden","på min lediga tid","på min fri tid"] },
      { es:"tío",                sv:"morbror/farbror",     esAlt:["el tío"], svAlt:["morbror","farbror","farbror/morbror","morbror eller farbror","farbror eller morbror"] },
      { es:"hijos",              sv:"barn",                esAlt:["los hijos"], svAlt:["barnen","söner"] },
      { es:"estar con amigos",   sv:"att vara med vänner", svAlt:["vara med vänner","att vara med kompisar","vara med kompisar","att umgås med vänner","umgås med vänner"] },
      { es:"viajar",             sv:"resa",                svAlt:["att resa"] },
      { es:"hermano menor",      sv:"lillebror",           esAlt:["el hermano menor","mi hermano menor"], svAlt:["lille bror","yngre bror","lillebrorsa","min lillebror"] }
    ]
  },

  {
    id: "spanska-v45",
    amne: "Spanska",
    titel: "Djur",
    till: "2026-11-06",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"pájaro",  sv:"fågel",    esAlt:["el pájaro"] },
      { es:"caballo", sv:"häst",     esAlt:["el caballo"] },
      { es:"perro",   sv:"hund",     esAlt:["el perro"] },
      { es:"rata",    sv:"råtta",    esAlt:["la rata"] },
      { es:"conejo",  sv:"kanin",    esAlt:["el conejo"] },
      { es:"araña",   sv:"spindel",  esAlt:["la araña"] },
      { es:"vaca",    sv:"ko",       esAlt:["la vaca"] },
      { es:"gato",    sv:"katt",     esAlt:["el gato"] },
      { es:"cabra",   sv:"får",      esAlt:["la cabra"], svAlt:["get"] },   /* cabra är egentligen get, läraren skrev får */
      { es:"oso",     sv:"björn",    esAlt:["el oso"] },
      { es:"león",    sv:"lejon",    esAlt:["el león"] }
    ]
  },

  {
    id: "spanska-v46",
    amne: "Spanska",
    titel: "Mi prima",
    till: "2026-11-13",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"¿no?",    sv:"eller hur?",             svAlt:["inte sant","va"] },
      { es:"soy yo",  sv:"det är jag" },
      { es:"morena",  sv:"mörkhyad/mörkhårig",     esAlt:["moreno"], svAlt:["mörkhyad","mörkhårig","mörkhårig/mörkhyad","brunett"] },
      { es:"la foto", sv:"fotot",                  esAlt:["foto"], svAlt:["foto","bilden","fotografiet"] },
      { es:"la chica",sv:"tjejen",                 esAlt:["chica"], svAlt:["tjej","flickan","flicka"] },
      { es:"¡claro!", sv:"såklart!",               svAlt:["så klart","självklart","klart"] },
      { es:"veo",     sv:"jag ser" },
      { es:"baja",    sv:"kort (tjej)",            svAlt:["kort","liten"] },
      { es:"rubia",   sv:"blond (tjej)",           svAlt:["blond"] },
      { es:"oye",     sv:"hörru, lyssna",          svAlt:["hörru","lyssna","hör du","hörru lyssna","hallå"] }
    ]
  },

  {
    id: "spanska-v47",
    amne: "Spanska",
    titel: "Gramática – heter, bor, har, är",
    till: "2026-11-20",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"llamo",  sv:"jag heter",       esAlt:["me llamo"] },
      { es:"llamas", sv:"du heter",        esAlt:["te llamas"] },
      { es:"llama",  sv:"hen/den heter",   esAlt:["se llama"], svAlt:["hen heter", "den heter", "han heter", "hon heter", "det heter", "han/hon heter", "hon/han heter", "han/hon/den heter", "hen/den heter"] },
      { es:"vivo",   sv:"jag bor" },
      { es:"vives",  sv:"du bor" },
      { es:"vive",   sv:"hen/den bor",     svAlt:["hen bor", "den bor", "han bor", "hon bor", "det bor", "han/hon bor", "hon/han bor", "han/hon/den bor", "hen/den bor"] },
      { es:"tengo",  sv:"jag har" },
      { es:"tienes", sv:"du har" },
      { es:"tiene",  sv:"hen/den har",     svAlt:["hen har", "den har", "han har", "hon har", "det har", "han/hon har", "hon/han har", "han/hon/den har", "hen/den har"] },
      { es:"soy",    sv:"jag är" },
      { es:"eres",   sv:"du är" },
      { es:"es",     sv:"hen/den är",      svAlt:["hen är", "den är", "han är", "hon är", "det är", "han/hon är", "hon/han är", "han/hon/den är", "hen/den är"] }
    ]
  },

  {
    id: "spanska-v48",
    amne: "Spanska",
    titel: "Hablamos después",
    till: "2026-11-27",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"Me gusta jugar al fútbol", sv:"jag gillar att spela fotboll", svAlt:["jag tycker om att spela fotboll"] },
      { es:"Eres alto",           sv:"du är lång",           esAlt:["eres alta"] },
      { es:"¡Qué sorpresa!",      sv:"Vilken överraskning!" },
      { es:"el chico",            sv:"killen",               esAlt:["chico"], svAlt:["kille","pojken","pojke"] },
      { es:"Soy alérgica",        sv:"jag är allergisk",     esAlt:["soy alérgico"] },
      { es:"Tengo prisa",         sv:"jag har bråttom" },
      { es:"¿Hablamos después?",  sv:"ska vi höras sen?",    svAlt:["ska vi höras senare","ska vi prata sen","ska vi prata senare","hörs vi sen"] },
      { es:"¿Qué hora es?",       sv:"Vad är klockan?",      svAlt:["hur mycket är klockan"] },
      { es:"Son las nueve",       sv:"klockan är nio",       esAlt:["son la nueve"] },   /* läraren skrev "son la nueve" */
      { es:"Hasta pronto",        sv:"vi hörs snart",        svAlt:["vi ses snart","hej så länge"] }
    ]
  },

  {
    id: "spanska-v49",
    amne: "Spanska",
    titel: "Mat – comida",
    till: "2026-12-04",
    typ: "glosor",
    sprak: "es",
    glosor: [
      { es:"arroz",        sv:"ris",      esAlt:["el arroz"] },
      { es:"queso",        sv:"ost",      esAlt:["el queso"] },
      { es:"pan",          sv:"bröd",     esAlt:["el pan"] },
      { es:"naranja",      sv:"apelsin",  esAlt:["la naranja"] },
      { es:"manzana",      sv:"äpple",    esAlt:["la manzana"] },
      { es:"patata/papas", sv:"potatis",  esAlt:["patata","papas","papa","patatas","la patata","las papas"] },
      { es:"ensalada",     sv:"sallad",   esAlt:["la ensalada"] },
      { es:"tomate",       sv:"tomat",    esAlt:["el tomate"] },
      { es:"azúcar",       sv:"socker",   esAlt:["el azúcar"] },
      { es:"sal",          sv:"salt",     esAlt:["la sal"] }
    ]
  },

  /* ---- Klocka: dra visarna så att klockan visar rätt tid ------------------
     antal   hur många klockslag per omgång (5 som standard)
     former  vilka slags klockslag som kommer: "hel" (Klockan 5), "over"
             (Kvart över 5), "halv" (Halv 6), "i" (Kvart i 6).
             Utelämnad = alla fyra.
     timmar  vilka timmar som kan komma, och där timvisaren snäpper.
             Utelämnad = alla tolv.
     minuter var minutvisaren snäpper. Utelämnad = de minuter som formerna
             behöver (0, 15, 30, 45). Nästa nivå: [0,5,10,15,...,55].
     Klockslagen lottas fram på nytt varje gång, så det blir nya frågor.
  --------------------------------------------------------------------------- */
  {
    id: "klockan-elsa",
    amne: "Matte",
    titel: "Klockan – hel, halv och kvart",
    typ: "klocka",
    antal: 5,
    former: ["hel", "over", "halv", "i"]
  },

  /* ---- Karta: världsdelar, hav, floder och städer på en världskarta -------
     platser  vilka platser som ska övas. Utelämnad = alla. Det finns:
                världsdelar: nordamerika, sydamerika, europa, asien, afrika,
                             oceanien, antarktis
                hav:         stilla-havet, atlanten, indiska-oceanen,
                             norra-ishavet, antarktiska-oceanen
                floder:      mississippi, amazonfloden, nilen, indus, chang-jiang
                städer:      se PLATSER i index.html (new-york, kairo, moskva ...)
     Man väljer själv mellan att peka ut platsen på kartan och att skriva
     namnet på den plats som lyser gult (eller blandat).
     Städer visas som prickar (svart = obligatorisk, grå = extra). Har läxan
     städer från flera världsdelar kan man öva på en världsdel i taget eller
     på hela världen.
  --------------------------------------------------------------------------- */
  {
    id: "geografi-v42-stader",
    amne: "Geografi",
    titel: "Städer i världen – obligatoriska",
    till: "2026-10-20",
    typ: "karta",
    platser: [
      "new-york", "los-angeles", "mexico-city", "brasilia", "rio-de-janeiro",
      "buenos-aires", "kairo", "nairobi", "kapstaden", "canberra", "sydney", "wellington",
      "moskva", "bagdad", "teheran", "new-delhi", "beijing", "seoul", "tokyo"
    ]
  },

  {
    id: "geografi-v42-stader-extra",
    amne: "Geografi",
    titel: "Städer i världen – extra",
    till: "2026-10-20",
    typ: "karta",
    platser: [
      "vancouver", "toronto", "ottawa", "san-francisco", "washington", "caracas", "lagos",
      "pretoria", "johannesburg", "melbourne", "st-petersburg", "kabul", "xian",
      "pyongyang", "riyadh", "bombay", "bangkok"
    ]
  },

  {
    id: "geografi-v42-stader-alla",
    amne: "Geografi",
    titel: "Städer i världen – blandat",
    till: "2026-10-20",
    typ: "karta",
    platser: [
      "new-york", "los-angeles", "mexico-city", "brasilia", "rio-de-janeiro",
      "buenos-aires", "kairo", "nairobi", "kapstaden", "canberra", "sydney", "wellington",
      "moskva", "bagdad", "teheran", "new-delhi", "beijing", "seoul", "tokyo", "vancouver",
      "toronto", "ottawa", "san-francisco", "washington", "caracas", "lagos", "pretoria",
      "johannesburg", "melbourne", "st-petersburg", "kabul", "xian", "pyongyang", "riyadh",
      "bombay", "bangkok"
    ]
  }

  /* ---- Plugga: text att läsa eller lyssna på + ett prov --------------------
     stycken  ett kort per rubrik. Varje stycke har:
                rubrik  rubriken (blir understruken, som i papperet)
                text    en lista där varje del är antingen
                          "vanlig text"         → ett textstycke
                          ["punkt","punkt"]     → en punktlista
                          { bild:"partier" }    → en färdig bild. Det finns
                                                  "partier", "riksdag" och
                                                  "valsedlar". En egen bildfil
                                                  läggs in som
                                                  { bild:{ src:"bild.png", alt:"..." } }
                ruta    valfri faktaruta (de inramade rutorna i papperet)
              I texten betyder *stjärnor* fetstil, _understreck_ kursiv stil
              och ==lika med== gul överstrykning.
              Högtalaren vid rubriken läser upp hela stycket.

     fragor   provet. { q:"fråga", a:"rätt svar", fel:["fel","fel","fel"] }
              blir en flervalsfråga – svarsalternativen blandas varje gång.
              Utan fel-listan får man skriva svaret själv (som typ "fragor").
              bild:"centerpartiet" visar en partisymbol ovanför frågan.
  --------------------------------------------------------------------------- */

];
