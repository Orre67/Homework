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

  {
    id: "so-v49-frihetstiden",
    amne: "SO",
    titel: "Frihetstiden",
    till: "2026-12-04",
    typ: "plugga",
    stycken: [
      {
        rubrik: "Frihetstiden 1719–1772",
        text: [
          { bild:{ src:"frihetstiden/omslag.jpg", text:"Kung Adolf Fredriks namnstämpel", bredd:420 } },
          "Under *stormaktstiden* var Sverige med i ==många krig==. Sverige var fattigt och befolkningen hade det svårt. År 1718 dog Karl XII, vilket räknas som stormaktstidens slut.",
          "Tidsperioden som följde kallas för *frihetstiden*. ==Enväldet försvann== och Sveriges befolkning fick ==mer att säga till om==. Man fick tycka och tänka mer fritt."
        ],
        ruta: "Det som är märkt Extra är överkurs. Börja med det andra, och läs det extra om du hinner."
      },
      {
        rubrik: "Riksdagen",
        text: [
          "För att förhindra att Sverige skulle bli ett envälde igen stiftade (skapade) regeringen en *grundlag*. I denna grundlag stod det att kungen, riksrådet och riksdagen skulle dela på makten. Grundlagen kunde inte ändras om de fyra stånden inte var överens.",
          { bild:{ src:"frihetstiden/pyramid.jpg", text:"De fyra stånden: adel, präster, borgare och bönder", bredd:300 } },
          "Sverige hade fortfarande en kung men *riksdagen* ==styrde==. I riksdagen satt ==adel, präster, borgare och bönder== (de fyra stånden). Riksdagen samlades minst vart tredje år.",
          { extra:"Trots att alla samhällsklasser i Sverige nu fick vara med och påverka beslut var det ==ändå inte riktigt rättvist==. I Sverige var 90 % av befolkningen bönder, men de hade fortfarande inte mer än en röst. Adeln och borgarna var 2 % av befolkningen men hade också varsin röst." }
        ]
      },
      {
        rubrik: "Riksrådet",
        text: [
          { bild:{ src:"frihetstiden/arvid-horn.jpg", alt:"Porträtt från 1700-talet", bredd:200 } },
          "När riksdagen inte var samlad var det *riksrådet* som bestämde i Sverige.",
          { extra:"I riksrådet satt ==kungen och 16 adelsmän==. Rådsherrarna hade var sin röst medan kungen hade två. Kungen kunde alltså bli nedröstad." },
          "*Arvid Horn* var ==kanslipresident== och ledde arbetet i riksrådet. Han kämpade för att stärka Sverige genom att ==utveckla jordbruket== och handeln i stället för att gå in i nya krig. Han hade mycket stöd från bönder och äldre män som själva hade upplevt stormaktstidens krig."
        ]
      },
      {
        rubrik: "Hattarna och mössorna",
        text: [
          "Hattar och mössor var ==Sveriges första partier==. Arvid Horn och hans anhängare hörde till mössorna, och hattpartiet bestod av unga adelsmän. Båda partiernas mål var att stärka Sverige, men de hade olika åsikter om hur det skulle gå till.",
          { bild:{ src:"frihetstiden/hattar-mossor.jpg", text:"Hattarna och mössorna", bredd:320 } },
          "*Hattarna* ville att Sverige återigen skulle bli starkt genom att ==kriga== och på så sätt vinna mark och makt. Det var främst ==unga adelsmän== som stödde hattarna. De hade inte sett vad alla krig under stormaktstiden hade haft för negativ påverkan på Sveriges befolkning.",
          "*Mössorna* ville i stället att Sverige skulle stärkas genom ==förbättrat jordbruk== och handel. Det var främst ==bönder== som stödde mössorna.",
          { extra:"Hattarna tog över makten år 1738. Under åren som de styrde Sverige startade de ==krig mot Ryssland== vid två tillfällen, för att ta tillbaka de områden Sverige förlorat när Karl XII var kung. Det misslyckades och Sveriges befolkning fick det inte bättre." },
          { extra:"När mössorna återigen fick makten år 1765 var Sverige fattigt på grund av krigen. De ville att Sverige skulle bli ett öppet samhälle där människor fick ha egna åsikter och kunde söka egen kunskap, till exempel i tidningar. Tidigare hade tidningar censurerats. Mössorna tyckte inte att det var bra och ==införde== därför ==tryckfrihet som en del i grundlagen==." }
        ]
      },
      {
        rubrik: "Ostindiska kompaniet",
        text: [
          "Handeln med andra länder ökade under frihetstiden. Rika köpmän i Göteborg bildade *Ostindiska kompaniet*, och de skickade fartyg till Östasien.",
          "De ==exporterade järn, koppar, tjära och trä==. De ==importerade kryddor, salt, socker, te, kaffe, kakao och tobak==. Varorna såldes främst till andra länder. Köpmännen blev mycket rika på handeln.",
          { bild:{ src:"frihetstiden/ostindiska.jpg", alt:"Hamn med fartyg och köpmän", bredd:520 } }
        ]
      },
      {
        rubrik: "Vetenskapsmän under frihetstiden",
        text: [
          "Vetenskapen blev stor under den här tidsperioden eftersom det blev tillåtet att tänka fritt. Syftet var att kunna sprida upptäckter och kunskaper för att förbättra människors liv.",
          "*Anders Celsius* var en av de kända vetenskapsmännen. Han uppfann den ==temperaturskala== som vi använder i dag, Celsius-skalan.",
          "*Carl von Linné* var ytterligare en vetenskapsman. Han undersökte bland annat växter och djur. Han ==delade in alla växter och djur i släkter och gav dem latinska namn==.",
          { bild:{ src:"frihetstiden/linne-vaxter.jpg", text:"Växter med latinska namn", bredd:260 } }
        ]
      },
      {
        rubrik: "Spår från frihetstiden",
        text: [
          "Det finns många spår av frihetstiden kvar än i dagens samhälle. Till exempel använder vi Celsius-skalan och Carl von Linnés system för att ordna växter och djur i olika grupper, och även deras latinska namn.",
          "Fler exempel på spår av frihetstiden i dagens samhälle är:",
          ["Ett första steg mot demokrati", "Grundlagar", "Tryckfrihetslagen", "Partier"]
        ]
      }
    ],

    /* Frågorna att träna på inför provet, med svar ur texten. */
    instudering: [
      { q:"Varför kallas frihetstiden just frihetstiden?",
        a:"Enväldet försvann och befolkningen fick mer att säga till om. Man fick tycka och tänka mer fritt." },
      { q:"Vad handlade de första grundlagarna om?",
        a:["Att kungen, riksrådet och riksdagen skulle dela på makten, så att Sverige inte skulle bli ett envälde igen.",
           "Grundlagen kunde inte ändras om inte de fyra stånden var överens.",
           { extra:"År 1765 lade mössorna till tryckfrihet i grundlagen." }] },
      { q:"Hur styrdes Sverige under frihetstiden?",
        a:"Sverige hade fortfarande en kung, men det var riksdagen som styrde. Kungen, riksrådet och riksdagen delade på makten. När riksdagen inte var samlad bestämde riksrådet." },
      { q:"Beskriv riksdagen.",
        a:["I riksdagen satt de fyra stånden: adel, präster, borgare och bönder. Riksdagen styrde Sverige och samlades minst vart tredje år.",
           { extra:"Det var inte riktigt rättvist. Bönderna var 90 % av befolkningen men hade bara en röst, precis som adeln och borgarna som var 2 %." }] },
      { q:"Beskriv riksrådet.",
        a:["Riksrådet bestämde i Sverige när riksdagen inte var samlad. Arvid Horn var kanslipresident och ledde arbetet.",
           { extra:"I riksrådet satt kungen och 16 adelsmän. Rådsherrarna hade en röst var och kungen två, så kungen kunde bli nedröstad." }] },
      { q:"Berätta vad du vet om Arvid Horn.",
        a:"Han var kanslipresident och ledde arbetet i riksrådet. Han hörde till mössorna och ville stärka Sverige genom att utveckla jordbruket och handeln i stället för att gå i nya krig. Han hade stöd från bönder och äldre män som själva hade upplevt stormaktstidens krig." },
      { q:"Vad var hattarna och mössorna?",
        a:"Sveriges första partier. Båda ville stärka Sverige, men de hade olika åsikter om hur det skulle gå till." },
      { q:"Berätta om hattarna.",
        a:["Hattarna ville göra Sverige starkt igen genom att kriga och vinna mark och makt. Det var främst unga adelsmän som stödde dem. De hade inte sett hur krigen under stormaktstiden hade drabbat befolkningen.",
           { extra:"Hattarna tog makten 1738 och startade krig mot Ryssland två gånger för att ta tillbaka förlorade områden. Det misslyckades." }] },
      { q:"Berätta om mössorna.",
        a:["Mössorna ville stärka Sverige genom förbättrat jordbruk och handel. Det var främst bönder som stödde dem. Arvid Horn hörde till mössorna.",
           { extra:"Mössorna fick makten igen 1765. De ville ha ett öppet samhälle och införde tryckfrihet i grundlagen." }] },
      { q:"Hur såg hattarna och mössorna på krig?",
        a:"Hattarna ville kriga för att vinna mark och makt. Mössorna ville undvika krig och i stället satsa på jordbruk och handel." },
      { q:"Berätta om Ostindiska kompaniet.",
        a:"Rika köpmän i Göteborg bildade Ostindiska kompaniet. De skickade fartyg till Östasien och handlade med varor som främst såldes vidare till andra länder. Köpmännen blev mycket rika." },
      { q:"Vad exporterade Sverige?",
        a:"Järn, koppar, tjära och trä." },
      { q:"Vad importerade Sverige?",
        a:"Kryddor, salt, socker, te, kaffe, kakao och tobak." },
      { q:"Berätta om Anders Celsius.",
        a:"En vetenskapsman under frihetstiden. Han uppfann temperaturskalan som vi använder i dag, Celsius-skalan." },
      { q:"Berätta om Carl von Linné.",
        a:"En vetenskapsman som undersökte växter och djur. Han delade in alla växter och djur i släkter och gav dem latinska namn." },
      { q:"Nämn några spår från frihetstiden.",
        a:[["Celsius-skalan", "Linnés system och de latinska namnen på växter och djur", "Ett första steg mot demokrati", "Grundlagar", "Tryckfrihetslagen", "Partier"]] }
    ],

    /* Begreppskorten. Framsidan är kortet ur häftet, baksidan förklaringen.
       Baksidorna är tryckta spegelvänt i häftet, här sitter de på rätt kort. */
    kort: [
      { namn:"frihetstiden",         bild:"frihetstiden/kort-frihetstiden.jpg",         bak:"Perioden då riksdagen hade makten i svensk politik och landet var fritt från envälde." },
      { namn:"envälde",              bild:"frihetstiden/kort-envalde.jpg",              bak:"När en person har all makt i landet." },
      { namn:"riksdagen",            bild:"frihetstiden/kort-riksdagen.jpg",            bak:"De fyra stånden som hade sammanträde minst vart tredje år." },
      { namn:"riksrådet",            bild:"frihetstiden/kort-riksradet.jpg",            bak:"En grupp adelsmän som styrde Sverige och fattade alla beslut när riksdagen inte var sammankallad." },
      { namn:"Arvid Horn",           bild:"frihetstiden/kort-arvid-horn.jpg",           bak:"Kanslipresident i riksrådet. Tillhörde mössorna." },
      { namn:"mössorna",             bild:"frihetstiden/kort-mossorna.jpg",             bak:"Partiet som var sparsamma och satsade på fred och jordbruk." },
      { namn:"hattarna",             bild:"frihetstiden/kort-hattarna.jpg",             bak:"Partiet som ville ha revansch på Ryssland och använda pengar till handel." },
      { namn:"grundlagar",           bild:"frihetstiden/kort-grundlagar.jpg",           bak:"Lagar som handlar om hur landet ska styras." },
      { namn:"tryckfrihet",          bild:"frihetstiden/kort-tryckfrihet.jpg",          bak:"Rätten att få säga vad man vill i tryckt skrift." },
      { namn:"censur",               bild:"frihetstiden/kort-censur.jpg",               bak:"De eller den som styr ett land vill kontrollera information och kan även förbjuda information." },
      { namn:"export",               bild:"frihetstiden/kort-export.jpg",               bak:"När man säljer varor till utlandet." },
      { namn:"import",               bild:"frihetstiden/kort-import.jpg",               bak:"När man köper varor från utlandet." },
      { namn:"Ostindiska kompaniet", bild:"frihetstiden/kort-ostindiska-kompaniet.jpg", bak:"Handelsbolag som hade ensamrätt på import av siden, te, porslin och kryddor från Kina och Indien." },
      { namn:"Carl von Linné",       bild:"frihetstiden/kort-linne.jpg",                bak:"Känd botanist under 1700-talet som namngav och sorterade alla växter i olika kategorier." }
    ],

    fragor: [
      { q:"Vilka år var frihetstiden?",
        a:"1719–1772", fel:["1611–1718", "1772–1809", "1521–1611"] },
      { q:"Varför kallas frihetstiden just frihetstiden?",
        a:"Enväldet försvann och folket fick mer att säga till om",
        fel:["Sverige blev fritt från Danmark", "Alla fick rösta i fria val", "Kungen fick all makt i landet"] },
      { q:"Vilken händelse räknas som slutet på stormaktstiden?",
        a:"Karl XII dog år 1718", fel:["Hattarna tog makten 1738", "Ostindiska kompaniet bildades", "Tryckfriheten infördes"] },
      { q:"Vad handlade de första grundlagarna om?",
        a:"Att kungen, riksrådet och riksdagen skulle dela på makten",
        fel:["Att kungen skulle bestämma allt själv", "Att alla skulle få rösta i fria val", "Att Sverige skulle starta krig mot Ryssland"] },
      { q:"Vem hade mest makt under frihetstiden?",
        a:"Riksdagen", fel:["Kungen", "Kyrkan", "Ostindiska kompaniet"] },
      { q:"Vilka fyra stånd satt i riksdagen?",
        a:"Adel, präster, borgare och bönder",
        fel:["Kungen, adel, präster och bönder", "Adel, soldater, borgare och bönder", "Präster, köpmän, bönder och kvinnor"] },
      { q:"Hur ofta samlades riksdagen?",
        a:"Minst vart tredje år", fel:["Varje vecka", "Vart tionde år", "Bara när kungen ville"] },
      { q:"Vad gjorde riksrådet?",
        a:"Bestämde i Sverige när riksdagen inte var samlad",
        fel:["Valde ny kung", "Ledde armén i krig", "Skrev tidningar"] },
      { q:"Vem var Arvid Horn?",
        a:"Kanslipresident som ledde arbetet i riksrådet",
        fel:["Kung efter Karl XII", "Ledare för hattarna", "Vetenskapsman som uppfann en temperaturskala"] },
      { q:"Hur ville Arvid Horn stärka Sverige?",
        a:"Genom att utveckla jordbruket och handeln i stället för att kriga",
        fel:["Genom att starta krig mot Ryssland", "Genom att ge kungen mer makt", "Genom att förbjuda tidningar"] },
      { q:"Vad var hattarna och mössorna?",
        a:"Sveriges första partier", fel:["Två adelssläkter", "Två handelsbolag", "Två delar av riksrådet"] },
      { q:"Vad ville hattarna?",
        a:"Göra Sverige starkt genom krig och vinna mark och makt",
        fel:["Stärka Sverige genom bättre jordbruk och handel", "Införa tryckfrihet", "Ge bönderna fler röster"] },
      { q:"Vilka stödde främst hattarna?",
        a:"Unga adelsmän", fel:["Bönder", "Äldre män som varit med i krigen", "Präster"] },
      { q:"Vad ville mössorna?",
        a:"Stärka Sverige genom förbättrat jordbruk och handel",
        fel:["Vinna tillbaka mark genom krig", "Ge kungen all makt igen", "Stänga handeln med andra länder"] },
      { q:"Vilka stödde främst mössorna?",
        a:"Bönder", fel:["Unga adelsmän", "Kungen", "Köpmännen i Ostindiska kompaniet"] },
      { q:"Hur såg hattarna och mössorna på krig?",
        a:"Hattarna ville kriga, mössorna ville undvika krig",
        fel:["Mössorna ville kriga, hattarna ville undvika krig", "Båda ville kriga mot Ryssland", "Ingen av dem brydde sig om krig"] },
      { q:"Var bildades Ostindiska kompaniet?",
        a:"I Göteborg", fel:["I Stockholm", "I Uppsala", "I Kina"] },
      { q:"Vad exporterade Sverige?",
        a:"Järn, koppar, tjära och trä", fel:["Te, kaffe och kakao", "Kryddor, socker och tobak", "Siden och porslin"] },
      { q:"Vad importerade Sverige?",
        a:"Kryddor, salt, socker, te, kaffe, kakao och tobak", fel:["Järn, koppar, tjära och trä", "Bara guld och silver", "Vete och potatis"] },
      { q:"Vad är Anders Celsius känd för?",
        a:"Han uppfann temperaturskalan vi använder i dag", fel:["Han gav växter latinska namn", "Han ledde riksrådet", "Han bildade Ostindiska kompaniet"] },
      { q:"Vad är Carl von Linné känd för?",
        a:"Han delade in växter och djur i släkter och gav dem latinska namn",
        fel:["Han uppfann termometern", "Han var kung under frihetstiden", "Han ledde hattarna"] },
      { q:"Vilket av de här är ett spår från frihetstiden i dag?",
        a:"Tryckfrihetslagen", fel:["Enväldet", "Stormaktstidens krig", "De fyra stånden i riksdagen"] },
      { q:"Vad betyder envälde?",
        a:"När en person har all makt i landet", fel:["När folket bestämmer", "När riksdagen styr", "När två partier delar på makten"] },
      { q:"Vad betyder tryckfrihet?",
        a:"Rätten att få säga vad man vill i tryckt skrift", fel:["Rätten att trycka egna pengar", "Att kungen bestämmer vad tidningarna skriver", "Att man får rösta på vem man vill"] },
      { q:"Vad betyder censur?",
        a:"Att den som styr kontrollerar och kan förbjuda information", fel:["Att alla får skriva vad de vill", "Att man räknar rösterna i ett val", "Att man säljer varor till utlandet"] },
      { q:"Vad är export?",
        a:"När man säljer varor till utlandet", fel:["När man köper varor från utlandet", "När man förbjuder handel", "När man byter varor inom landet"] },
      { q:"Vad är import?",
        a:"När man köper varor från utlandet", fel:["När man säljer varor till utlandet", "När man tillverkar varor själv", "När man skickar soldater utomlands"] },
      { q:"Extra: Varför var riksdagen inte riktigt rättvis?",
        a:"Bönderna var 90 % av folket men hade ändå bara en röst",
        fel:["Bara kungen fick rösta", "Kvinnorna hade flest röster", "Adeln hade inte någon röst alls"] },
      { q:"Extra: Hur många röster hade kungen i riksrådet?",
        a:"Två", fel:["En", "Sexton", "Alla röster"] },
      { q:"Extra: Vad hände när hattarna styrde?",
        a:"De startade krig mot Ryssland två gånger, men misslyckades",
        fel:["De införde tryckfrihet", "De vann tillbaka allt Karl XII förlorat", "De bildade Ostindiska kompaniet"] },
      { q:"Extra: Vad gjorde mössorna när de fick makten 1765?",
        a:"Införde tryckfrihet som en del i grundlagen",
        fel:["Startade krig mot Ryssland", "Gav kungen all makt igen", "Förbjöd alla tidningar"] }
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

     Valfritt:
     instudering  frågor att fundera på, där svaret visas när man trycker:
                  { q:"fråga", a:"svar" } – a kan också vara en lista som text.
     kort         begreppskort som vänds när man trycker:
                  { namn:"envälde", bild:"mapp/kort.jpg", bak:"förklaringen" }
     I text (och i svaren) blir { extra:"..." } ett stycke märkt Extra.
     En bild med bildtext: { bild:{ src:"mapp/bild.jpg", text:"bildtext", bredd:300 } }
  --------------------------------------------------------------------------- */

];
