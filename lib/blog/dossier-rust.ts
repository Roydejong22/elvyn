import type { Artikel } from "./types";

const datum = "2026-12-02";

export const dossier: Artikel[] = [
  {
    slug: "communicatiedossier-opbouwen",
    titel: "Een sterk communicatiedossier opbouwen: zo doe je dat",
    metaTitel: "Communicatiedossier opbouwen",
    beschrijving:
      "Een communicatiedossier helpt je bij advocaat, mediator of rechter. Zo bouw je een sterk dossier op: wat je bewaart, hoe je het ordent en wat je vermijdt.",
    zoekwoord: "communicatiedossier ex",
    cluster: "dossier",
    pijler: true,
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["berichten-als-bewijs-bij-de-rechter", "ex-dreigt-met-advocaat-of-rechter", "ouderschapsapp-of-whatsapp"],
    intro:
      "Je weet hoe het gaat. Maar kun je het ook laten zien? Een goed communicatiedossier maakt het verschil als je ooit bij een advocaat, mediator of rechter zit. En het helpt je zelf om grip te houden op de feiten.",
    inhoud: [
      { h2: "Wat is een communicatiedossier?" },
      {
        p: "Een overzicht van alle relevante communicatie met je ex, plus belangrijke gebeurtenissen. Geordend, met datum en tijd. Het doel: een feitelijk beeld van hoe de communicatie verloopt.",
      },
      { h2: "Wat bewaar je?" },
      {
        ul: [
          "Berichten via WhatsApp, sms, mail of een ouderschapsapp.",
          "Een logboek van gebeurtenissen: no-shows, te laat komen, incidenten bij overdrachten.",
          "Afspraken die zijn gemaakt, en of ze zijn nagekomen.",
          "Relevante post, zoals brieven van een advocaat.",
        ],
      },
      { h2: "Zo orden je het" },
      {
        ol: [
          "**Exporteer gesprekken regelmatig.** In WhatsApp kun je een chat exporteren. Bewaar ook screenshots met zichtbare datum.",
          "**Houd een logboek bij.** Eén regel per gebeurtenis: datum, tijd, wat er gebeurde, hoe je reageerde.",
          "**Bewaar een back-up,** bijvoorbeeld in de cloud of op een usb-stick.",
          "**Wees feitelijk.** Geen interpretaties of emoties in je logboek.",
        ],
      },
      { h2: "Je eigen berichten tellen ook" },
      {
        p: "Dit vergeten veel mensen. Een dossier laat niet alleen zien hoe hij communiceert, maar ook hoe jij dat doet. Eén boos bericht van jou kan een heel dossier ondermijnen. Daarom is het zo belangrijk om [rustig en zakelijk te communiceren](/blog/communiceren-met-narcistische-ex).",
      },
      {
        chat: {
          label: "Wat een rechter liever leest",
          hij: "Je bent een waardeloze moeder en dat ga ik bewijzen.",
          fout: "Jij bent degene die waardeloos is. Iedereen weet hoe je echt bent.",
          jij: "Ik reageer alleen op berichten over de kinderen. Zaterdag om 10:00 zijn ze bij je, zoals afgesproken.",
        },
      },
      { h2: "Mag je berichten gebruiken als bewijs?" },
      {
        p: "Dat lees je in [kunnen berichten als bewijs dienen bij de rechter?](/blog/berichten-als-bewijs-bij-de-rechter) En dreigt hij zelf met juridische stappen, lees dan [hoe je reageert als je ex dreigt met een advocaat](/blog/ex-dreigt-met-advocaat-of-rechter).",
      },
      {
        p: "Elk bericht in [ClearReply](/) is getoetst op hoe het overkomt bij een advocaat, mediator of rechter. De bundel bevat ook een gids om een sterk communicatiedossier op te bouwen.",
      },
      { tip: "Dit artikel is geen juridisch advies. Bespreek met je advocaat wat in jouw situatie relevant is." },
    ],
  },

  {
    slug: "berichten-als-bewijs-bij-de-rechter",
    titel: "Kunnen WhatsApp-berichten als bewijs dienen bij de rechter?",
    metaTitel: "WhatsApp-berichten als bewijs",
    beschrijving:
      "Kun je WhatsApp-berichten van je ex gebruiken bij de rechter? Wat mag als bewijs, hoe je berichten bewaart en waarom je eigen berichten ook tellen.",
    zoekwoord: "whatsapp berichten bewijs rechter",
    cluster: "dossier",
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["communicatiedossier-opbouwen", "ex-dreigt-met-advocaat-of-rechter", "ouderschapsapp-of-whatsapp"],
    intro:
      "Je hebt honderden berichten waarin hij dreigt, verwijt en afspraken omdraait. Kun je daar iets mee bij de rechter? Het korte antwoord: vaak wel. Maar er zijn een paar dingen die je moet weten.",
    inhoud: [
      { h2: "Berichten mogen meestal worden ingebracht" },
      {
        p: "In Nederlandse familiezaken mag je in principe berichten inbrengen, bijvoorbeeld via je advocaat. De rechter bepaalt zelf hoeveel waarde hij eraan hecht. Een los bericht zegt weinig. Een duidelijk patroon, goed gedocumenteerd, zegt veel meer.",
      },
      { h2: "Context is alles" },
      {
        p: "Een rechter kijkt naar het hele gesprek, niet naar één zin. Daarom is een volledige export vaak sterker dan een losse screenshot. En daarom tellen jouw eigen berichten net zo hard mee.",
      },
      { h2: "Zo bewaar je berichten goed" },
      {
        ul: [
          "Exporteer het volledige gesprek (in WhatsApp: chat exporteren).",
          "Maak daarnaast screenshots waarop datum en naam zichtbaar zijn.",
          "Bewaar alles op een veilige plek, met een back-up.",
          "Bewerk niets. Een aangepaste screenshot ondermijnt je geloofwaardigheid.",
        ],
      },
      { h2: "Jouw berichten zijn ook bewijs" },
      {
        p: "Dit is het punt dat veel ouders onderschatten. Als jij in een emotioneel moment iets lelijks terugstuurt, staat dat er ook. Rustige, zakelijke berichten zijn dus niet alleen goed voor de sfeer. Ze beschermen je positie.",
      },
      {
        chat: {
          hij: "Je ziet de kinderen nooit meer als je zo doorgaat.",
          jij: "Ik houd me aan de afspraken in het ouderschapsplan. Woensdag haal ik ze om 17:00 op.",
        },
      },
      {
        p: "Lees ook [hoe je een sterk communicatiedossier opbouwt](/blog/communicatiedossier-opbouwen) en [of je beter een ouderschapsapp of WhatsApp gebruikt](/blog/ouderschapsapp-of-whatsapp).",
      },
      {
        p: "De berichten in [ClearReply](/) zijn opgesteld met drie echtscheidingsadvocaten. Je kunt ze gerust laten zien aan je advocaat of de rechter.",
      },
      { tip: "Dit artikel is algemene informatie en geen juridisch advies. Wat in jouw zaak kan en verstandig is, bespreek je met je advocaat." },
    ],
  },

  {
    slug: "communiceren-over-alimentatie",
    titel: "Communiceren over alimentatie en kosten met je ex",
    metaTitel: "Communiceren over alimentatie met je ex",
    beschrijving:
      "Gesprekken over alimentatie en kosten van de kinderen lopen vaak uit de hand. Zo communiceer je zakelijk over geld met je ex, met voorbeeldberichten.",
    zoekwoord: "alimentatie communicatie ex",
    cluster: "dossier",
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["ouderschapsplan-met-narcistische-ex", "biff-methode", "communicatiedossier-opbouwen"],
    intro:
      "Geld is een van de grootste bronnen van ruzie na een scheiding. Een rekening van de tandarts, een te late betaling, een schoolreis. Met een paar vaste principes houd je het zakelijk.",
    inhoud: [
      { h2: "Hoe wordt kinderalimentatie bepaald?" },
      {
        p: "In Nederland wordt kinderalimentatie meestal berekend volgens de zogenoemde Trema-normen. Daarbij kijken ze naar de kosten van de kinderen en de draagkracht van beide ouders. Jullie kunnen ook samen afspraken maken, vaak vastgelegd in het [ouderschapsplan](/blog/ouderschapsplan-met-narcistische-ex). Laat de berekening altijd door een advocaat of mediator doen of controleren.",
      },
      { h2: "Principes voor berichten over geld" },
      {
        ul: [
          "**Altijd schriftelijk.** Nooit mondeling of via de kinderen.",
          "**Bedragen en data noemen.** Wat, hoeveel, wanneer.",
          "**Onderbouwing meesturen.** Een bon of factuur voorkomt discussie.",
          "**Geen verwijten.** Ook niet als hij al drie keer te laat betaalde.",
        ],
      },
      { h2: "Voorbeeld: extra kosten" },
      {
        chat: {
          hij: "Waarom zou ik meebetalen aan die bril? Jij kiest altijd de duurste.",
          jij: "De bril van Sem kostte €120, de factuur zit in de bijlage. Volgens onze afspraak delen we zorgkosten. Wil je €60 voor 15 juni overmaken?",
        },
      },
      { h2: "Voorbeeld: betaling te laat" },
      {
        chat: {
          hij: "Ik betaal wel als ik zin heb.",
          fout: "Jij laat je eigen kinderen gewoon zitten. Echt schandalig.",
          jij: "De alimentatie van mei is nog niet ontvangen. Wil je die voor vrijdag overmaken?",
        },
      },
      {
        p: "Betaalt hij structureel niet? In Nederland kun je dan hulp vragen bij het innen van kinderalimentatie, bijvoorbeeld via het LBIO. Bespreek met je advocaat wat in jouw situatie de beste stap is.",
      },
      {
        p: "Leg alle betalingen en afspraken vast in je [communicatiedossier](/blog/communicatiedossier-opbouwen). En gebruik [de BIFF-methode](/blog/biff-methode) voor elk bericht over geld.",
      },
      {
        p: "De categorie **Geld en alimentatie** in [ClearReply](/) bevat kant-en-klare berichten voor kosten, achterstanden en verzoeken om onderbouwing.",
      },
      { tip: "Dit artikel is geen juridisch of financieel advies. Laat bedragen en afspraken controleren door een professional." },
    ],
  },

  {
    slug: "ouderschapsapp-of-whatsapp",
    titel: "Ouderschapsapp of WhatsApp: waar communiceer je met je ex?",
    metaTitel: "Ouderschapsapp of WhatsApp met je ex?",
    beschrijving:
      "Communiceer je met je ex via WhatsApp, mail of een ouderschapsapp? Voor- en nadelen op een rij, en hoe je kiest wat rust geeft en een goed dossier oplevert.",
    zoekwoord: "ouderschapsapp",
    cluster: "dossier",
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["communicatiedossier-opbouwen", "co-ouderschap-met-een-narcist", "parallel-ouderschap"],
    intro:
      "Hij appt om elf uur 's avonds. En om zes uur 's ochtends. WhatsApp is snel en makkelijk. Juist daarom is het met een lastige ex vaak niet de beste keuze. Welk kanaal geeft rust?",
    inhoud: [
      { h2: "WhatsApp: snel, maar te dichtbij" },
      {
        ul: [
          "**Voordeel:** jullie gebruiken het allebei al, en je kunt chats exporteren.",
          "**Nadeel:** het voelt direct. Je ziet wanneer hij online is en of je bericht gelezen is.",
          "**Nadeel:** het nodigt uit tot snelle, emotionele reacties.",
        ],
      },
      { h2: "Mail: trager, en dat is goed" },
      {
        ul: [
          "**Voordeel:** minder verwachting van een direct antwoord.",
          "**Voordeel:** makkelijk te archiveren en te ordenen.",
          "**Nadeel:** voor snelle praktische dingen soms omslachtig.",
        ],
      },
      { h2: "Een ouderschapsapp" },
      {
        p: "Er bestaan apps die speciaal zijn gemaakt voor gescheiden ouders, met een gedeelde agenda, een kostenoverzicht en berichten. Voordeel: alles op één plek, en de communicatie blijft zakelijk en overzichtelijk. Nadeel: je ex moet meedoen, en dat gaat niet altijd vanzelf.",
      },
      { h2: "Wat het kanaal ook is: vaste afspraken" },
      {
        ol: [
          "Spreek één kanaal af voor alles wat met de kinderen te maken heeft.",
          "Spreek af binnen welke tijd je reageert, bijvoorbeeld binnen 24 uur.",
          "Spreek af dat noodgevallen telefonisch gaan, en de rest schriftelijk.",
          "Zet meldingen uit buiten bepaalde uren. Jouw avond is van jou.",
        ],
      },
      {
        chat: {
          label: "Een kanaal voorstellen",
          hij: "Ik app je gewoon wanneer ik wil.",
          jij: "Ik stel voor dat we alles over de kinderen via mail bespreken. Ik reageer binnen 24 uur. Bij een noodgeval kun je me bellen.",
        },
      },
      {
        p: "Welk kanaal je ook kiest: bewaar alles. Lees [hoe je een communicatiedossier opbouwt](/blog/communicatiedossier-opbouwen) en [hoe je co-ouderschap met een narcist werkbaar houdt](/blog/co-ouderschap-met-een-narcist).",
      },
      {
        p: "De berichten in [ClearReply](/) werken in elk kanaal: WhatsApp, mail of app. Kopiëren, aanpassen, versturen.",
      },
    ],
  },
];

export const rust: Artikel[] = [
  {
    slug: "rustig-blijven-bij-berichten-van-je-ex",
    titel: "Rustig blijven als je ex een bericht stuurt: 6 technieken",
    metaTitel: "Rustig blijven bij berichten van je ex",
    beschrijving:
      "Je telefoon trilt en je maag trekt samen. Zes praktische technieken om rustig te blijven als je ex een bericht stuurt, en niet in de valkuil te stappen.",
    zoekwoord: "rustig blijven berichten ex",
    cluster: "rust",
    pijler: true,
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["niet-reageren-op-provocaties", "grey-rock-methode", "kinderen-buiten-het-conflict-houden"],
    intro:
      "22:41. Je telefoon trilt. Je ziet zijn naam. Je hart slaat over. Je leest het bericht één keer, twee keer, tien keer. Herkenbaar? Deze zes technieken helpen je om rustig te blijven, en om niet te reageren vanuit paniek.",
    inhoud: [
      { h2: "1. De uurregel" },
      {
        p: "Reageer nooit binnen een uur. Tenzij het echt een noodgeval is. Je eerste reactie is je emotionele reactie. Na een uur ben je vaak al een stuk rustiger, en zie je wat er echt beantwoord moet worden.",
      },
      { h2: "2. Lees het bericht als een buitenstaander" },
      {
        p: "Stel je voor dat het bericht aan een vriendin is gericht. Wat zou je haar adviseren? Vaak zie je dan meteen: er staat maar één echte vraag in. De rest is ruis.",
      },
      { h2: "3. Schrijf je boze antwoord, maar verstuur het niet" },
      {
        p: "Typ alles wat je wilt zeggen in je notities-app. Laat het eruit. Verwijder het daarna. Pas dan schrijf je het echte antwoord, kort en zakelijk.",
      },
      { h2: "4. Zet grenzen aan je telefoon" },
      {
        ul: [
          "Zet zijn chat op stil, zodat je zelf kiest wanneer je kijkt.",
          "Lees zijn berichten niet vlak voor het slapen.",
          "Spreek een vast moment per dag af om te reageren.",
        ],
      },
      { h2: "5. Adem, voordat je typt" },
      {
        p: "Het klinkt simpel, maar het werkt. Adem vier tellen in, houd vier tellen vast, adem zes tellen uit. Doe dat een paar keer. Je zenuwstelsel komt tot rust, en je denkt helderder.",
      },
      { h2: "6. Gebruik een kant-en-klaar antwoord" },
      {
        p: "De meeste stress zit in het bedenken van wat je moet sturen. Hoe zeg je het zonder te escaleren? Een kant-en-klaar antwoord haalt die druk weg. Je kiest het juiste bericht, past het aan en verstuurt het. Daarvoor is [ClearReply](/) gemaakt.",
      },
      {
        chat: {
          hij: "Waarom neem je niet op? Typisch weer.",
          jij: "Ik reageer op berichten over de kinderen binnen 24 uur. Is er iets wat ik moet weten?",
        },
      },
      { h2: "Zorg ook voor jezelf" },
      {
        p: "Blijf je last houden van stress, slecht slapen of piekeren? Praat erover met je huisarts. Je hoeft dit niet alleen te dragen. Lees ook [wanneer je beter niet reageert](/blog/niet-reageren-op-provocaties) en [de grey rock-methode](/blog/grey-rock-methode).",
      },
      { tip: "Voel je je onveilig of word je bedreigd? Bel Veilig Thuis (0800-2000) of bij direct gevaar 112." },
    ],
  },

  {
    slug: "niet-reageren-op-provocaties",
    titel: "Niet reageren op provocaties: wanneer zwijg je, wanneer antwoord je?",
    metaTitel: "Niet reageren op provocaties van je ex",
    beschrijving:
      "Moet je reageren op elk bericht van je ex? Nee. Zo maak je onderscheid tussen provocaties die je negeert en vragen die je wél beantwoordt, met voorbeelden.",
    zoekwoord: "niet reageren op ex",
    cluster: "rust",
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["grey-rock-methode", "rustig-blijven-bij-berichten-van-je-ex", "reageren-op-verwijten-van-je-ex"],
    intro:
      "Je hoeft niet op alles te reageren. Dat is misschien het meest bevrijdende inzicht als je een lastige ex hebt. Maar wanneer zwijg je, en wanneer moet je wel antwoorden? Een simpele vuistregel helpt.",
    inhoud: [
      { h2: "De vuistregel" },
      {
        p: "**Gaat het over de kinderen of een praktische afspraak? Dan antwoord je.** Kort en zakelijk. Gaat het over jou, het verleden, je nieuwe leven of wie er gelijk heeft? Dan antwoord je niet.",
      },
      { h2: "Wel reageren" },
      {
        ul: [
          "Vragen over ophalen, brengen en tijden.",
          "Informatie over school, zorg of gezondheid.",
          "Verzoeken over kosten, met onderbouwing.",
          "Wijzigingen in afspraken.",
        ],
      },
      { h2: "Niet reageren" },
      {
        ul: [
          "Beledigingen en verwijten.",
          "Oude ruzies en \"wie had er gelijk\".",
          "Vragen over je privéleven.",
          "Berichten die alleen bedoeld zijn om je te raken.",
        ],
      },
      { h2: "Het gemengde bericht" },
      {
        p: "Vaak zit er in één bericht zowel een provocatie als een vraag. Dan beantwoord je alleen de vraag.",
      },
      {
        chat: {
          hij: "Je nieuwe vriend zal het wel leuk vinden dat je nooit tijd hebt voor de kinderen. Hoe laat moet ik ze zaterdag ophalen?",
          fout: "Mijn privéleven gaat jou niets aan. En ik heb altijd tijd voor de kinderen, in tegenstelling tot jou.",
          jij: "Zaterdag om 10:00.",
        },
      },
      { h2: "\"Maar dan denkt hij dat hij gelijk heeft\"" },
      {
        p: "Dat mag hij denken. Jouw doel is niet om hem te overtuigen. Jouw doel is rust, voor jou en de kinderen. Elke keer dat je niet hapt, verliest de provocatie een stukje kracht. Dat is de kern van [de grey rock-methode](/blog/grey-rock-methode).",
      },
      {
        p: "Lukt het je niet om niet te reageren? Lees [zes technieken om rustig te blijven](/blog/rustig-blijven-bij-berichten-van-je-ex) en [wat je antwoordt op verwijten](/blog/reageren-op-verwijten-van-je-ex).",
      },
      {
        p: "Voor de berichten die je wél moet beantwoorden, heeft [ClearReply](/) 150+ kant-en-klare antwoorden. Kort, zakelijk en zonder haakjes.",
      },
    ],
  },

  {
    slug: "schuldgevoel-en-manipulatie-herkennen",
    titel: "Schuldgevoel en manipulatie door je ex herkennen",
    metaTitel: "Schuldgevoel en manipulatie door je ex",
    beschrijving:
      "Voel je je na elk gesprek met je ex schuldig? Herken veelvoorkomende vormen van manipulatie en schuldgevoel aanpraten, en lees hoe je rustig je grens bewaakt.",
    zoekwoord: "manipulatie ex herkennen",
    cluster: "rust",
    gepubliceerd: datum,
    bijgewerkt: datum,
    gerelateerd: ["gaslighting-herkennen-in-berichten", "reageren-op-verwijten-van-je-ex", "rustig-blijven-bij-berichten-van-je-ex"],
    intro:
      "Na elk gesprek voel je je schuldig. Alsof jij de kinderen tekortdoet. Alsof jij alles verkeerd doet. Dat gevoel is vaak geen toeval. Het is een manier om je te sturen. Herken je de patronen, dan verliezen ze hun kracht.",
    inhoud: [
      { h2: "Veelvoorkomende vormen" },
      {
        ul: [
          "**De kinderen als drukmiddel:** \"Als je dit niet doet, zie je wat je de kinderen aandoet.\"",
          "**Slachtofferrol:** \"Na alles wat ik voor jou heb gedaan...\"",
          "**Omdraaien:** jouw zorg wordt jouw schuld.",
          "**Zwart-wit denken:** \"Je bent óf voor de kinderen, óf voor jezelf.\"",
          "**Liefdesbombardement:** ineens heel lief zijn, om daarna iets te vragen.",
        ],
      },
      { h2: "Waarom het werkt" },
      {
        p: "Omdat je een goede ouder wilt zijn. Hij weet waar je gevoelig voor bent. Juist je zorg om de kinderen wordt tegen je gebruikt. Dat inzicht alleen al geeft lucht.",
      },
      { h2: "Hoe reageer je?" },
      {
        p: "Erken het gevoel niet in je antwoord en ga niet in op de beschuldiging. Benoem de praktische afspraak en blijf daarbij.",
      },
      {
        chat: {
          hij: "Na alles wat ik voor dit gezin heb gedaan, gun je me niet eens een extra weekend. Wat zegt dat over jou als moeder?",
          fout: "Dat is niet eerlijk! Ik doe zo mijn best, ik werk me kapot voor de kinderen.",
          jij: "Volgens de afspraak zijn de kinderen dit weekend bij mij. Wil je een ander weekend ruilen, stel dan een datum voor.",
        },
      },
      { h2: "Grenzen zonder schuld" },
      {
        p: "Een grens stellen is niet egoïstisch. Het is goed voor jou, en dus ook voor de kinderen. Een rustige, voorspelbare moeder is meer waard dan een moeder die steeds toegeeft en uitgeput raakt.",
      },
      {
        p: "Manipulatie gaat vaak samen met gaslighting. Lees ook [hoe je gaslighting herkent in berichten](/blog/gaslighting-herkennen-in-berichten) en [wat je antwoordt op verwijten](/blog/reageren-op-verwijten-van-je-ex).",
      },
      {
        p: "De berichten in [ClearReply](/) helpen je om je grens te houden, zonder schuldgevoel en zonder escalatie.",
      },
      { tip: "Raak je hierdoor overspoeld, of word je bedreigd? Praat met je huisarts, of bel Veilig Thuis (0800-2000)." },
    ],
  },
];
