// Historische Ereignisdaten für das Zeitstrahl-Strategiespiel 1945-1949.
// Jedes Objekt enthält die Pflichtfelder der Aufgabenstellung und erweitert
// diese um Spieloptionen, Rückmeldungen und Auswirkungen auf die Spielwerte.
const BASE_EVENTS = [
  {
    id: "yalta",
    title: "Konferenz von Jalta",
    date: "4.-11. Februar 1945",
    phase: "Kriegsende und Neuordnung",
    category: "Diplomatie",
    context:
      "Roosevelt, Churchill und Stalin beraten auf der Krim über die Nachkriegsordnung. Die Anti-Hitler-Koalition besteht noch, aber unterschiedliche Interessen in Polen, Deutschland und Osteuropa treten bereits deutlich hervor.",
    question:
      "Welche Linie erscheint dir für die Neuordnung Europas am sinnvollsten, wenn ein erneuter Grosskrieg verhindert werden soll?",
    historicalNote:
      "In Jalta wurden Grundlinien der Nachkriegsordnung vereinbart: Besatzungszonen in Deutschland, Grundzüge für Polen und die Zusage freier Wahlen in befreiten Staaten. Zugleich blieben viele Formulierungen bewusst vage. Gerade diese Unklarheiten trugen später zu Konflikten bei.",
    options: [
      {
        label:
          "Auf verbindliche Zusammenarbeit setzen: gemeinsame Verwaltung Deutschlands, abgestimmte Reparationspolitik und freie Wahlen in Europa einfordern.",
        feedback:
          "Diese Entscheidung stärkt die Idee einer kooperativen Nachkriegsordnung. Sie vermindert kurzfristig Spannungen, verlangt aber von allen Siegermächten, auf Maximalforderungen zu verzichten.",
        effects: {
          trust: 8,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 6,
          germanySupply: 2,
          tension: -6
        },
        teacherHint:
          "Kommt den offiziellen Vereinbarungen von Jalta am nächsten, auch wenn ihre Umsetzung später scheiterte."
      },
      {
        label:
          "Sphären klar abgrenzen: Jede Grossmacht soll in ihrem Einflussraum weitgehend frei handeln können.",
        feedback:
          "Klare Einflusszonen wirken zunächst ordnend, fördern aber Misstrauen und schwächen die Aussicht auf ein gemeinsames Europa.",
        effects: {
          trust: -4,
          influenceUSA: 2,
          influenceUSSR: 2,
          europeStability: -1,
          germanySupply: 0,
          tension: 5
        },
        teacherHint:
          "Greift eine reale Tendenz auf, verschärft aber die Logik der Blockbildung früher und offener."
      },
      {
        label:
          "Deutschland dauerhaft zerschlagen und wirtschaftlich stark schwächen, damit von dort nie wieder Gefahr ausgeht.",
        feedback:
          "Ein hartes Vorgehen erscheint nach dem Krieg nachvollziehbar, würde aber Wiederaufbau, Versorgung und langfristige Stabilität erheblich belasten.",
        effects: {
          trust: -2,
          influenceUSA: 0,
          influenceUSSR: 1,
          europeStability: -5,
          germanySupply: -8,
          tension: 4
        },
        teacherHint:
          "Entspricht eher straforientierten Debatten als dem späteren Kurs des wirtschaftlichen Wiederaufbaus."
      },
      {
        label:
          "Grundsatzfragen vertagen, um die Allianz bis zum Kriegsende nicht zu belasten.",
        feedback:
          "Kurzfristig hält diese Lösung die Koalition zusammen. Langfristig wachsen jedoch ungelöste Konflikte weiter und brechen später umso heftiger auf.",
        effects: {
          trust: 1,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: -2,
          germanySupply: 0,
          tension: 2
        },
        teacherHint:
          "Teilweise historisch plausibel, weil viele Fragen offenblieben; genau diese Offenheit erwies sich später als Problem."
      }
    ]
  },
  {
    id: "germany-surrender",
    title: "Kapitulation Deutschlands",
    date: "8. Mai 1945",
    phase: "Kriegsende und Neuordnung",
    category: "Besatzungspolitik",
    context:
      "Mit der bedingungslosen Kapitulation endet der Krieg in Europa. Deutschland ist militärisch besiegt, wirtschaftlich zerstört und politisch führungslos. Nun beginnt die konkrete Besatzungs- und Verwaltungspolitik der Siegermächte.",
    question:
      "Wie sollte Deutschland unmittelbar nach der Kapitulation am ehesten verwaltet werden?",
    historicalNote:
      "Deutschland wurde in vier Besatzungszonen aufgeteilt; Berlin erhielt einen Viermächte-Status. Die Alliierten wollten entmilitarisieren, entnazifizieren, demokratisieren und dezentralisieren. In der Praxis wuchsen die Unterschiede zwischen den Zonen jedoch rasch.",
    options: [
      {
        label:
          "Eine gemeinsame Viermächte-Verwaltung mit enger Abstimmung aufbauen, selbst wenn Entscheidungen dadurch langsamer fallen.",
        feedback:
          "Das stärkt zunächst die gemeinsame Verantwortung für Deutschland. Die Zusammenarbeit kostet Zeit, kann aber Versorgung und politische Steuerung besser aufeinander abstimmen.",
        effects: {
          trust: 7,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: 5,
          germanySupply: 5,
          tension: -4
        },
        teacherHint:
          "Orientiert sich am Modell des Alliierten Kontrollrats und am Viermächte-Status."
      },
      {
        label:
          "Vor allem aus der eigenen Besatzungszone Reparationen ziehen und dort die eigenen Sicherheitsinteressen durchsetzen.",
        feedback:
          "Diese Strategie nutzt die Besatzungsmacht direkt, schwächt aber die gesamtdeutsche Koordination und vergrössert Spannungen zwischen den Alliierten.",
        effects: {
          trust: -5,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: -3,
          germanySupply: -5,
          tension: 5
        },
        teacherHint:
          "Spiegelt reale Konflikte über Reparationen und unterschiedliche Prioritäten der Besatzungsmächte."
      },
      {
        label:
          "Deutschland möglichst schnell in die Selbstverwaltung entlassen, um Verantwortung zu verlagern.",
        feedback:
          "Die Idee wirkt modern, ist 1945 aber riskant: Staatliche Strukturen sind zusammengebrochen, und eine demokratische Neuordnung braucht Zeit und Kontrolle.",
        effects: {
          trust: 0,
          influenceUSA: -1,
          influenceUSSR: -1,
          europeStability: -6,
          germanySupply: -2,
          tension: 3
        },
        teacherHint:
          "Historisch nicht realistisch für 1945, weil die Alliierten eine direkte Besatzung als notwendig ansahen."
      }
    ]
  },
  {
    id: "united-nations",
    title: "Gründung der UNO",
    date: "26. Juni 1945 / 24. Oktober 1945",
    phase: "Kriegsende und Neuordnung",
    category: "Internationale Ordnung",
    context:
      "Mit der Charta der Vereinten Nationen entsteht eine neue internationale Organisation. Sie soll kollektive Sicherheit schaffen, Konflikte diplomatisch bearbeiten und eine Wiederholung globaler Kriegskatastrophen verhindern.",
    question:
      "Welche Grundidee der neuen UNO sollte politisch am stärksten gefördert werden?",
    historicalNote:
      "Die UNO verband zwei Ziele: universelle Zusammenarbeit und die besondere Verantwortung der Grossmächte im Sicherheitsrat. Gerade diese Doppelstruktur machte sie wichtig, aber auch konfliktanfällig, sobald die Beziehungen zwischen Ost und West schlechter wurden.",
    options: [
      {
        label:
          "Kollektive Sicherheit stärken: Grossmächte sollen trotz Rivalitäten in einer gemeinsamen Friedensordnung zusammenarbeiten.",
        feedback:
          "Das fördert Vertrauen und stabilisiert die Nachkriegsordnung. Gleichzeitig bleibt es schwierig, wenn Grossmächte dieselben Regeln unterschiedlich auslegen.",
        effects: {
          trust: 6,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 5,
          germanySupply: 1,
          tension: -3
        },
        teacherHint:
          "Entspricht dem zentralen Anspruch der UNO nach 1945."
      },
      {
        label:
          "Die UNO vor allem als Forum nutzen, um die eigene politische Seite international zu legitimieren.",
        feedback:
          "Das verschafft kurzfristig Einfluss, schwächt aber die UNO als neutralen Handlungsrahmen und verstärkt Misstrauen.",
        effects: {
          trust: -3,
          influenceUSA: 2,
          influenceUSSR: 2,
          europeStability: -1,
          germanySupply: 0,
          tension: 3
        },
        teacherHint:
          "Historisch beobachtbar, aber dem ursprünglichen Integrationsanspruch der UNO entgegengesetzt."
      },
      {
        label:
          "Auf machtpolitische Absprachen ausserhalb der UNO setzen, weil internationale Organisationen zu langsam und zu schwach sind.",
        feedback:
          "Das kann schnelle Entscheidungen erleichtern, untergräbt aber langfristig die Idee einer regelbasierten Nachkriegsordnung.",
        effects: {
          trust: -5,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: -4,
          germanySupply: 0,
          tension: 4
        },
        teacherHint:
          "Greift eine reale Skepsis auf, führt aber weg von der institutionellen Antwort auf die Kriegserfahrung."
      }
    ]
  },
  {
    id: "potsdam",
    title: "Potsdamer Konferenz",
    date: "17. Juli-2. August 1945",
    phase: "Kriegsende und Neuordnung",
    category: "Deutschlandpolitik",
    context:
      "In Potsdam treffen Truman, Stalin und Attlee zusammen. Der Krieg gegen Deutschland ist vorbei, doch Misstrauen über Reparationen, Grenzen und politische Ordnung wächst. Die personelle Zusammensetzung der Konferenz hat sich gegenüber Jalta bereits verändert.",
    question:
      "Welche Strategie sollte gegenüber Deutschland und Osteuropa nun Priorität haben?",
    historicalNote:
      "In Potsdam wurden die sogenannten vier D bekräftigt: Demilitarisierung, Denazifizierung, Demokratisierung und Dezentralisierung. Gleichzeitig traten Differenzen über Reparationen, Polen und den politischen Kurs in Osteuropa deutlich hervor.",
    options: [
      {
        label:
          "Die Viermächte-Beschlüsse konkretisieren und Reparationen so koordinieren, dass Deutschland nicht wirtschaftlich kollabiert.",
        feedback:
          "Diese Linie versucht Sicherheit und Wiederaufbau zu verbinden. Sie ist politisch anspruchsvoll, kann aber Versorgung und Stabilität verbessern.",
        effects: {
          trust: 5,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 5,
          germanySupply: 6,
          tension: -2
        },
        teacherHint:
          "Kommt einem kooperativen Verständnis der Potsdamer Beschlüsse am nächsten."
      },
      {
        label:
          "Reparationen aus der eigenen Zone konsequent maximieren, auch wenn dadurch die gesamtdeutsche Wirtschaft auseinanderdriftet.",
        feedback:
          "Diese Politik sichert kurzfristige Vorteile, vertieft aber die Teilung Deutschlands und belastet die Zusammenarbeit der Siegermächte.",
        effects: {
          trust: -5,
          influenceUSA: 0,
          influenceUSSR: 2,
          europeStability: -4,
          germanySupply: -6,
          tension: 5
        },
        teacherHint:
          "Greift reale Spannungen auf, besonders im Streit über Reparationsleistungen."
      },
      {
        label:
          "Den Wiederaufbau der westlichen Zonen beschleunigen und politische Differenzen mit Moskau dabei in Kauf nehmen.",
        feedback:
          "Das erhöht Handlungsfähigkeit im Westen, fördert aber die Abkehr von gesamtdeutschen Lösungen und beschleunigt die Blockbildung.",
        effects: {
          trust: -4,
          influenceUSA: 4,
          influenceUSSR: -1,
          europeStability: 1,
          germanySupply: 4,
          tension: 5
        },
        teacherHint:
          "Historisch näher an Entwicklungen der Folgejahre als an einem gemeinsamen Viermächte-Kurs."
      }
    ]
  },
  {
    id: "atomic-bombs",
    title: "Hiroshima und Nagasaki",
    date: "6. und 9. August 1945",
    phase: "Kriegsende und Neuordnung",
    category: "Nuklearpolitik",
    context:
      "Die USA setzen Atombomben gegen Japan ein. Neben dem Kriegsende in Asien verändert dies die Weltpolitik grundlegend: Zum ersten Mal wird sichtbar, welches Zerstörungspotenzial nukleare Waffen besitzen.",
    question:
      "Wie sollte auf das neue atomare Machtmittel politisch reagiert werden?",
    historicalNote:
      "Die Atombombenabwürfe markierten eine neue Phase internationaler Machtpolitik. Die USA verfügten zunächst über ein Nuklearmonopol, doch die Sowjetunion begann rasch, ein eigenes Atomprogramm mit höchster Priorität voranzutreiben.",
    options: [
      {
        label:
          "Internationale Kontrolle und transparente Abrüstungsregeln fordern, bevor ein nukleares Wettrüsten entsteht.",
        feedback:
          "Diese Entscheidung senkt langfristig Eskalationsrisiken und stärkt Vertrauen. Sie verlangt jedoch ungewöhnlich viel gegenseitige Offenheit.",
        effects: {
          trust: 6,
          influenceUSA: -1,
          influenceUSSR: -1,
          europeStability: 3,
          germanySupply: 0,
          tension: -6
        },
        teacherHint:
          "Entspricht dem Versuch, die Atomfrage international zu regeln, war historisch aber politisch schwer durchsetzbar."
      },
      {
        label:
          "Das Atommonopol als Druckmittel verstehen und daraus politische Stärke im entstehenden Nachkriegssystem ableiten.",
        feedback:
          "Kurzfristig wächst der eigene Einfluss. Zugleich steigen Misstrauen und Sicherheitsängste der Gegenseite deutlich an.",
        effects: {
          trust: -6,
          influenceUSA: 5,
          influenceUSSR: -2,
          europeStability: -2,
          germanySupply: 0,
          tension: 7
        },
        teacherHint:
          "Historisch plausibel als Wahrnehmung vieler Zeitgenossen, verstärkt aber die Logik der Konfrontation."
      },
      {
        label:
          "Sofort ein eigenes Nuklearprogramm beschleunigen, um strategisch nicht abhängig zu werden.",
        feedback:
          "Sicherheit wird hier über Abschreckung gedacht. Das macht die neue Technologie schnell zum Zentrum einer langfristigen Rivalität.",
        effects: {
          trust: -5,
          influenceUSA: -1,
          influenceUSSR: 4,
          europeStability: -3,
          germanySupply: 0,
          tension: 8
        },
        teacherHint:
          "Kommt der sowjetischen Reaktion auf das amerikanische Nuklearmonopol näher."
      }
    ]
  },
  {
    id: "nuremberg",
    title: "Nürnberger Prozesse",
    date: "20. November 1945-1. Oktober 1946",
    phase: "Kriegsende und Neuordnung",
    category: "Recht und Aufarbeitung",
    context:
      "Führende Vertreter des NS-Regimes werden vor ein internationales Militärgericht gestellt. Die Prozesse sollen Schuld klären, Verbrechen dokumentieren und ein Signal für die Zukunft setzen.",
    question:
      "Welches Ziel sollte bei dieser Form der Aufarbeitung politisch im Vordergrund stehen?",
    historicalNote:
      "Die Nürnberger Prozesse schufen wichtige Präzedenzfälle für das Völkerrecht: Individuelle Verantwortung, Verbrechen gegen die Menschlichkeit und die strafrechtliche Verfolgung staatlicher Führungspersonen. Zugleich wurde diskutiert, wie unabhängig oder politisch diese Justiz tatsächlich war.",
    options: [
      {
        label:
          "Rechtsstaatliche Verfahren stärken, damit individuelle Schuld bewiesen und kollektive Rache vermieden wird.",
        feedback:
          "Diese Linie fördert Legitimität und schafft einen wichtigen rechtlichen Massstab für die Nachkriegsordnung.",
        effects: {
          trust: 4,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 4,
          germanySupply: 0,
          tension: -1
        },
        teacherHint:
          "Das trifft den historischen Kern der Nürnberger Prozesse am besten."
      },
      {
        label:
          "Vor allem Härte demonstrieren, um jede Nachsicht gegenüber der besiegten Seite auszuschliessen.",
        feedback:
          "Ein deutliches Signal gegen NS-Verbrechen kann abschreckend wirken, birgt aber die Gefahr, als Siegerjustiz wahrgenommen zu werden.",
        effects: {
          trust: -1,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: 1,
          germanySupply: -2,
          tension: 2
        },
        teacherHint:
          "Greift ein zeitgenössisches Bedürfnis nach Härte auf, verschiebt den Fokus aber von Rechtsstaatlichkeit zu Vergeltung."
      },
      {
        label:
          "Die Prozesse möglichst klein halten, um die politische Integration Deutschlands nicht zu erschweren.",
        feedback:
          "Das könnte kurzfristig entlastend wirken, würde aber die Aufarbeitung nationalsozialistischer Verbrechen deutlich abschwächen.",
        effects: {
          trust: -3,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: -2,
          germanySupply: 2,
          tension: 1
        },
        teacherHint:
          "Historisch wenig passend, weil die Alliierten gerade ein sichtbares Signal der rechtlichen Ahndung setzen wollten."
      }
    ]
  },
  {
    id: "iron-curtain",
    title: "Churchills Rede vom 'Eisernen Vorhang'",
    date: "5. März 1946",
    phase: "Zerfall der Allianz",
    category: "Ideologie und Öffentlichkeit",
    context:
      "Churchill warnt in Fulton vor einem 'Eisernen Vorhang', der sich quer durch Europa gesenkt habe. Die Rede wird zu einem Schlüsseltext der frühen Ost-West-Konfrontation und prägt die Wahrnehmung sowjetischer Politik im Westen.",
    question:
      "Wie sollte politisch auf diese öffentliche Zuspitzung reagiert werden?",
    historicalNote:
      "Churchills Rede war kein offizieller Regierungsbeschluss, beeinflusste aber die öffentliche Debatte stark. Sie machte deutlich, dass viele westliche Politiker die Entwicklungen in Osteuropa nun nicht mehr als vorübergehende Kriegsfolge, sondern als strukturelles Machtproblem sahen.",
    options: [
      {
        label:
          "Die Warnung ernst nehmen, aber gleichzeitig den diplomatischen Kontakt offenhalten, um eine endgültige Spaltung zu vermeiden.",
        feedback:
          "Diese Reaktion verbindet Wachsamkeit mit Gesprächsbereitschaft. Sie stärkt die Analyse der Lage, ohne die Konfrontation unnötig zu beschleunigen.",
        effects: {
          trust: 1,
          influenceUSA: 1,
          influenceUSSR: 0,
          europeStability: 2,
          germanySupply: 0,
          tension: 1
        },
        teacherHint:
          "Sachlich differenziert und dem schulischen Deutungsziel besonders angemessen."
      },
      {
        label:
          "Die Rede zum Signal für eine geschlossene westliche Front machen und ideologische Abgrenzung offensiv betreiben.",
        feedback:
          "Das schafft Klarheit im Westen, macht jedoch aus Rivalität schneller offene Blockpolitik.",
        effects: {
          trust: -4,
          influenceUSA: 4,
          influenceUSSR: -1,
          europeStability: 0,
          germanySupply: 0,
          tension: 5
        },
        teacherHint:
          "Kommt der späteren westlichen Eindämmungspolitik näher."
      },
      {
        label:
          "Die Rede als Provokation zurückweisen und im eigenen Einflussraum die politische Kontrolle weiter verschärfen.",
        feedback:
          "Eine harte Reaktion signalisiert Entschlossenheit, bestätigt aber zugleich die Befürchtungen der Gegenseite und verstärkt deren Abwehrhaltung.",
        effects: {
          trust: -6,
          influenceUSA: -1,
          influenceUSSR: 4,
          europeStability: -2,
          germanySupply: 0,
          tension: 6
        },
        teacherHint:
          "Historisch plausibel als sowjetische Gegenreaktion, verstärkt aber die Spaltung deutlich."
      }
    ]
  },
  {
    id: "truman-doctrine",
    title: "Truman-Doktrin",
    date: "12. März 1947",
    phase: "Zerfall der Allianz",
    category: "Sicherheitspolitik",
    context:
      "US-Präsident Truman erklärt, die Vereinigten Staaten müssten freie Völker unterstützen, die unter Druck autoritärer Bewegungen oder äusseren Zwängen stehen. Anlass sind vor allem Griechenland und die Türkei.",
    question:
      "Welche Reaktion auf die Lage in Griechenland und der Türkei erscheint dir am ehesten tragfähig?",
    historicalNote:
      "Die Truman-Doktrin gilt als Beginn der amerikanischen Containment-Politik. Sie deutete regionale Krisen als Teil eines globalen Systemkonflikts und verschob die US-Aussenpolitik dauerhaft in Richtung aktiver Eindämmung sowjetischen Einflusses.",
    options: [
      {
        label:
          "Finanzielle und politische Hilfe leisten, um eine Ausbreitung kommunistischer Bewegungen einzudämmen.",
        feedback:
          "Diese Entscheidung stärkt den westlichen Einfluss deutlich. Gleichzeitig wird der Konflikt stärker als Systemgegensatz definiert.",
        effects: {
          trust: -3,
          influenceUSA: 6,
          influenceUSSR: -1,
          europeStability: 2,
          germanySupply: 1,
          tension: 4
        },
        teacherHint:
          "Das entspricht der historischen Stoßrichtung der Truman-Doktrin."
      },
      {
        label:
          "Eine breitere UNO-Lösung anstreben, damit die Krise nicht sofort als Ost-West-Showdown behandelt wird.",
        feedback:
          "Diese Linie stärkt internationale Verfahren und senkt Eskalationsdruck, könnte aber aus Sicht einiger Akteure zu langsam wirken.",
        effects: {
          trust: 4,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 3,
          germanySupply: 0,
          tension: -2
        },
        teacherHint:
          "Kontrafaktisch, aber didaktisch hilfreich, um Alternativen zur Blocklogik sichtbar zu machen."
      },
      {
        label:
          "Die amerikanische Hilfe als Eingriff in fremde Einflussräume deuten und mit konsequenter eigener Machtsicherung antworten.",
        feedback:
          "So wird Sicherheit primär als Nullsummenspiel verstanden. Das vertieft die Blockbildung und verschärft Misstrauen.",
        effects: {
          trust: -6,
          influenceUSA: -1,
          influenceUSSR: 5,
          europeStability: -2,
          germanySupply: 0,
          tension: 6
        },
        teacherHint:
          "Erfasst die sowjetische Lesart der Truman-Doktrin als hegemoniales Signal."
      }
    ]
  },
  {
    id: "marshall-plan",
    title: "Marshallplan",
    date: "5. Juni 1947",
    phase: "Zerfall der Allianz",
    category: "Wirtschaftspolitik",
    context:
      "Aussenminister George C. Marshall kündigt ein umfangreiches Hilfsprogramm für den Wiederaufbau Europas an. Die wirtschaftliche Stabilisierung soll Hunger, soziale Krisen und politische Radikalisierung eindämmen.",
    question:
      "Wie sollte auf dieses amerikanische Hilfsangebot reagiert werden?",
    historicalNote:
      "Der Marshallplan unterstützte den Wiederaufbau Westeuropas wirtschaftlich erheblich. Die Sowjetunion lehnte eine Teilnahme ab und zwang auch die Staaten ihres Einflussbereichs zum Verzicht. Dadurch wurde wirtschaftliche Hilfe zu einem Motor der politischen Blockbildung.",
    options: [
      {
        label:
          "Das Hilfsprogramm als offenes europäisches Wiederaufbauprojekt gestalten und Kooperation über Blockgrenzen hinweg anbieten.",
        feedback:
          "Diese Entscheidung verbessert Versorgung und Stabilität. Sie funktioniert aber nur, wenn beide Seiten Transparenz und Mitwirkung akzeptieren.",
        effects: {
          trust: 4,
          influenceUSA: 4,
          influenceUSSR: 1,
          europeStability: 7,
          germanySupply: 6,
          tension: -1
        },
        teacherHint:
          "Nimmt die offizielle westliche Darstellung ernst, blendet aber das reale Misstrauen gegenüber amerikanischem Einfluss nicht aus."
      },
      {
        label:
          "Den Marshallplan bewusst als Instrument westlicher Integration nutzen, auch wenn damit eine politische Teilung Europas wahrscheinlicher wird.",
        feedback:
          "Die westliche Handlungsfähigkeit steigt stark. Gleichzeitig wird wirtschaftliche Hilfe Teil einer klaren Blockstrategie.",
        effects: {
          trust: -4,
          influenceUSA: 7,
          influenceUSSR: -2,
          europeStability: 4,
          germanySupply: 7,
          tension: 5
        },
        teacherHint:
          "Liegt nahe an der tatsächlichen Wirkung des Marshallplans im Westen."
      },
      {
        label:
          "Das Angebot als Versuch wirtschaftlicher Abhängigkeit zurückweisen und stattdessen den eigenen Einflussraum abschotten.",
        feedback:
          "So bleibt politische Kontrolle gewahrt, doch wirtschaftliche Erholung und gesamteuropäische Kooperation werden erheblich erschwert.",
        effects: {
          trust: -6,
          influenceUSA: -2,
          influenceUSSR: 6,
          europeStability: -4,
          germanySupply: -3,
          tension: 6
        },
        teacherHint:
          "Kommt der sowjetischen Ablehnung des Marshallplans und der folgenden Blockbildung am nächsten."
      },
      {
        label:
          "Hilfen nur in kleinem Umfang annehmen und vor allem auf nationale Selbsthilfe setzen.",
        feedback:
          "Diese Option wahrt Eigenständigkeit, löst aber viele strukturelle Wiederaufbauprobleme nur langsam.",
        effects: {
          trust: 0,
          influenceUSA: 1,
          influenceUSSR: 0,
          europeStability: 1,
          germanySupply: 2,
          tension: 1
        },
        teacherHint:
          "Als Kompromiss denkbar, historisch aber nicht prägend für die Entwicklung der Jahre 1947 bis 1949."
      }
    ]
  },
  {
    id: "currency-reform",
    title: "Währungsreform in den Westzonen",
    date: "20. Juni 1948",
    phase: "Zuspitzung des Konflikts",
    category: "Deutschlandpolitik",
    context:
      "In den westlichen Besatzungszonen wird die D-Mark eingeführt. Die Reform soll Schwarzmarkt, Mangelwirtschaft und wirtschaftliche Lähmung überwinden. Die Sowjetunion sieht darin einen Schritt zur Abspaltung Westdeutschlands.",
    question:
      "Wie sollte auf die Währungsfrage in Deutschland reagiert werden?",
    historicalNote:
      "Die westliche Währungsreform war ein wesentlicher Schritt zur wirtschaftlichen Stabilisierung der Westzonen. Weil sie ohne gemeinsame Viermächte-Lösung erfolgte, verschärfte sie den Konflikt mit der Sowjetunion und trug direkt zur Berlin-Krise bei.",
    options: [
      {
        label:
          "Auf einer gemeinsamen Viermächte-Währung bestehen, auch wenn sich die Reform dadurch verzögert.",
        feedback:
          "Das könnte den Gesamtstaat eher zusammenhalten, verlängert aber Versorgungsprobleme und wirtschaftliche Unsicherheit.",
        effects: {
          trust: 5,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: 2,
          germanySupply: -2,
          tension: -2
        },
        teacherHint:
          "Eine plausible Alternative, die den Konflikt möglicherweise entschärft hätte."
      },
      {
        label:
          "Die westliche Währungsreform trotz fehlender Einigung durchführen, um Wirtschaft und Versorgung rasch zu stabilisieren.",
        feedback:
          "Versorgung und wirtschaftliche Erholung verbessern sich deutlich. Gleichzeitig steigt die Wahrscheinlichkeit einer offenen Berlin-Krise.",
        effects: {
          trust: -5,
          influenceUSA: 5,
          influenceUSSR: -1,
          europeStability: 2,
          germanySupply: 8,
          tension: 6
        },
        teacherHint:
          "Das entspricht der historischen Entwicklung in den Westzonen."
      },
      {
        label:
          "Die Reform blockieren und stattdessen die wirtschaftliche Kontrolle in der eigenen Zone verschärfen.",
        feedback:
          "Kurzfristig wächst die Kontrolle, doch Mangelwirtschaft und politische Gegensätze nehmen weiter zu.",
        effects: {
          trust: -6,
          influenceUSA: -1,
          influenceUSSR: 4,
          europeStability: -3,
          germanySupply: -5,
          tension: 7
        },
        teacherHint:
          "Liegt nahe an der sowjetischen Reaktion auf die westliche Reform und bereitet die Berlin-Blockade vor."
      }
    ]
  },
  {
    id: "berlin-blockade",
    title: "Berlin-Blockade",
    date: "24. Juni 1948-12. Mai 1949",
    phase: "Zuspitzung des Konflikts",
    category: "Berlin-Krise",
    context:
      "Die Sowjetunion sperrt die Land- und Wasserwege nach West-Berlin. Die westlichen Sektoren der Stadt sind plötzlich nur noch über Luftkorridore erreichbar. Die Krise wird zu einer harten Probe für alle Beteiligten.",
    question:
      "Wie sollte in dieser Zuspitzung am ehesten gehandelt werden?",
    historicalNote:
      "Mit der Blockade wollte die Sowjetunion Druck auf die Westmächte ausüben, um deren Kurs in Deutschland zu verändern. Die Krise machte Berlin zum Symbolort des Kalten Krieges und zeigte, wie schnell aus Deutschlandpolitik ein globaler Prestigekonflikt werden konnte.",
    options: [
      {
        label:
          "Auf zähe Verhandlungen setzen und zugleich die Versorgung West-Berlins aufrechterhalten, ohne militärisch zu eskalieren.",
        feedback:
          "Diese Strategie verbindet Festigkeit und Vorsicht. Sie ist mühsam, senkt aber das Risiko eines direkten Krieges.",
        effects: {
          trust: 1,
          influenceUSA: 3,
          influenceUSSR: 0,
          europeStability: 3,
          germanySupply: 3,
          tension: -1
        },
        teacherHint:
          "Kommt der historischen Kombination aus Standhaftigkeit und Verhandlungen am nächsten."
      },
      {
        label:
          "Mit maximalem Druck reagieren und notfalls einen militärischen Durchbruch der Blockade erwägen.",
        feedback:
          "Das signalisiert Entschlossenheit, erhöht aber die Gefahr einer direkten Konfrontation der Grossmächte drastisch.",
        effects: {
          trust: -7,
          influenceUSA: 4,
          influenceUSSR: -2,
          europeStability: -6,
          germanySupply: 2,
          tension: 10
        },
        teacherHint:
          "Bewusst kontrafaktisch: Ein militärischer Durchbruch hätte die Krise vermutlich massiv eskaliert."
      },
      {
        label:
          "West-Berlin teilweise preisgeben, um eine grössere Eskalation zu vermeiden.",
        feedback:
          "Diese Option senkt kurzfristig das Kriegsrisiko, wirkt aber politisch wie ein Nachgeben und schwächt Vertrauen in Schutzversprechen.",
        effects: {
          trust: -4,
          influenceUSA: -5,
          influenceUSSR: 3,
          europeStability: -3,
          germanySupply: -4,
          tension: -2
        },
        teacherHint:
          "Historisch unwahrscheinlich, weil die Westmächte Berlin auch als Prestige- und Glaubwürdigkeitsfrage betrachteten."
      }
    ]
  },
  {
    id: "airlift",
    title: "Luftbrücke nach Berlin",
    date: "ab 26. Juni 1948",
    phase: "Zuspitzung des Konflikts",
    category: "Versorgungspolitik",
    context:
      "Die Westmächte organisieren eine gewaltige Luftbrücke, um West-Berlin mit Lebensmitteln, Kohle und wichtigen Gütern zu versorgen. Die Aktion ist teuer, technisch anspruchsvoll und politisch hochsymbolisch.",
    question:
      "Wie sollte mit der Versorgung West-Berlins weiter verfahren werden?",
    historicalNote:
      "Die Luftbrücke wurde zu einem logistischen und politischen Erfolg der Westmächte. Sie zeigte, dass die Blockade ohne direkten Krieg unterlaufen werden konnte. Zugleich verfestigte sie die Bindung West-Berlins an den Westen.",
    options: [
      {
        label:
          "Die Luftbrücke konsequent fortführen und zeigen, dass Versorgung auch ohne militärische Eskalation gesichert werden kann.",
        feedback:
          "Diese Entscheidung stärkt Versorgung, Glaubwürdigkeit und Stabilität, erhöht aber auch die symbolische Konkurrenz zwischen Ost und West.",
        effects: {
          trust: 1,
          influenceUSA: 5,
          influenceUSSR: -1,
          europeStability: 5,
          germanySupply: 9,
          tension: 1
        },
        teacherHint:
          "Das ist die historisch naheliegendste Option."
      },
      {
        label:
          "Die Luftbrücke nur begrenzt aufrechterhalten und aus Kostengründen rasch auf einen politischen Kompromiss drängen.",
        feedback:
          "Der Kompromissdruck steigt, doch die Bevölkerung Berlins gerät stärker unter Unsicherheit und Versorgungssorgen.",
        effects: {
          trust: 0,
          influenceUSA: 1,
          influenceUSSR: 1,
          europeStability: 0,
          germanySupply: -3,
          tension: -1
        },
        teacherHint:
          "Plausible Alternative, historisch aber nicht der tatsächliche Kurs der Westmächte."
      },
      {
        label:
          "Die Luftbrücke propagandistisch ausschlachten, aber logistisches Risiko und Versorgungslücken in Kauf nehmen.",
        feedback:
          "Politische Symbolik alleine reicht in einer Versorgungskrise nicht aus. Wenn der Alltag der Bevölkerung leidet, sinkt die Stabilität schnell.",
        effects: {
          trust: -2,
          influenceUSA: 2,
          influenceUSSR: 0,
          europeStability: -4,
          germanySupply: -6,
          tension: 3
        },
        teacherHint:
          "Didaktisch nützlich, um den materiellen Kern der Luftbrücke sichtbar zu machen: Ohne reale Logistik hätte sie nicht funktioniert."
      }
    ]
  },
  {
    id: "frg-gdr",
    title: "Gründung von BRD und DDR",
    date: "23. Mai 1949 / 7. Oktober 1949",
    phase: "Zuspitzung des Konflikts",
    category: "Staatsgründung",
    context:
      "Mit dem Grundgesetz für die Bundesrepublik Deutschland und der späteren Gründung der DDR entstehen zwei deutsche Staaten. Die politische Spaltung Deutschlands wird institutionell verankert.",
    question:
      "Welche politische Linie erscheint dir am Ende des betrachteten Zeitraums am tragfähigsten?",
    historicalNote:
      "Die Bundesrepublik Deutschland wurde am 23. Mai 1949 gegründet, die Deutsche Demokratische Republik am 7. Oktober 1949. Damit war die deutsche Teilung zwar noch nicht endgültig anerkannt, aber praktisch fest etabliert. Sie wurde zu einem Kernsymbol des Kalten Krieges in Europa.",
    options: [
      {
        label:
          "Getrennte Staatsgründungen akzeptieren, aber die spätere Wiedervereinigung als politisches Ziel offenhalten.",
        feedback:
          "Diese Lösung anerkennt die Realität der Blockbildung, ohne die nationale Frage vollständig abzuschliessen.",
        effects: {
          trust: 0,
          influenceUSA: 3,
          influenceUSSR: 3,
          europeStability: 3,
          germanySupply: 2,
          tension: 2
        },
        teacherHint:
          "Kommt der historischen Entwicklung und der politischen Rhetorik beider deutscher Staaten am nächsten."
      },
      {
        label:
          "Vor jeder Staatsgründung auf einer gesamteuropäisch abgestimmten Lösung für ganz Deutschland bestehen.",
        feedback:
          "Das wäre kooperativ und prinzipiell attraktiv, trifft 1949 jedoch auf ein bereits stark verhärtetes Ost-West-Verhältnis.",
        effects: {
          trust: 5,
          influenceUSA: 0,
          influenceUSSR: 0,
          europeStability: 1,
          germanySupply: 0,
          tension: -2
        },
        teacherHint:
          "Didaktisch wichtige Alternative: Sie macht sichtbar, dass Teilung kein zwangsläufiger Automatismus war, aber politisch immer unwahrscheinlicher wurde."
      },
      {
        label:
          "Die institutionelle Spaltung offensiv vertiefen und den eigenen Block politisch, wirtschaftlich und militärisch eng zusammenschliessen.",
        feedback:
          "Diese Strategie schafft klare Fronten und Handlungsfähigkeit im eigenen Lager, macht die Teilung Europas aber dauerhaft tiefer.",
        effects: {
          trust: -6,
          influenceUSA: 4,
          influenceUSSR: 4,
          europeStability: -2,
          germanySupply: 1,
          tension: 7
        },
        teacherHint:
          "Beschreibt die Logik der sich verhärtenden Blockbildung besonders deutlich."
      }
    ]
  }
];

const EVENT_ENRICHMENTS = {
  yalta: {
    knowledgeQuestion: {
      prompt:
        "Welche Aussage beschreibt ein zentrales Problem der Beschlüsse von Jalta historisch am besten?",
      options: [
        {
          text: "Viele Vereinbarungen blieben bewusst allgemein formuliert und liessen Raum für unterschiedliche Auslegungen.",
          correct: true,
          explanation:
            "Genau darin lag ein Kernproblem: Die Siegermächte einigten sich auf Grundsätze, aber nicht auf alle konkreten Umsetzungen. Diese Unklarheit trug später zum Konflikt bei."
        },
        {
          text: "In Jalta wurde bereits verbindlich die Gründung von BRD und DDR beschlossen.",
          correct: false,
          explanation:
            "Das ist falsch. 1945 ging es noch um gemeinsame Besatzung und Nachkriegsordnung, nicht um zwei deutsche Staaten."
        },
        {
          text: "Die Konferenz beendete alle Streitfragen über Polen, Reparationen und Besatzungszonen vollständig.",
          correct: false,
          explanation:
            "Gerade diese Fragen blieben umstritten. Jalta löste Konflikte nicht endgültig, sondern verschob einige von ihnen."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Kooperation mit Moskau erscheint noch möglich, solange gemeinsame Sicherheitsinteressen betont und demokratische Verfahren in Europa zugesichert werden."
      },
      {
        label: "Moskau",
        text:
          "Die Sowjetunion denkt vor allem in Sicherheitszonen. Nach den Kriegserfahrungen soll Osteuropa einen erneuten Angriff aus dem Westen erschweren."
      },
      {
        label: "London",
        text:
          "Grossbritannien versucht, den Ausgleich zwischen Machtblöcken zu erhalten und zugleich eine zu starke sowjetische Ausdehnung zu begrenzen."
      }
    ],
    misconception: {
      claim: "War der Kalte Krieg 1945 schon unvermeidlich?",
      clarification:
        "Nein. In Jalta existierte noch eine reale, wenn auch fragile Kooperationsbasis. Der spätere Kalte Krieg entstand nicht aus einem einzigen Beschluss, sondern aus wachsenden Interessengegensätzen, Sicherheitsängsten und wechselseitigem Misstrauen."
    }
  },
  "germany-surrender": {
    knowledgeQuestion: {
      prompt:
        "Welche Leitidee prägte die alliierte Besatzungspolitik nach der Kapitulation besonders?",
      options: [
        {
          text: "Deutschland sollte entmilitarisiert, entnazifiziert und politisch neu geordnet werden.",
          correct: true,
          explanation:
            "Das gehört zum Kern der alliierten Besatzungspolitik. Sicherheit und politische Neuordnung standen 1945 klar im Vordergrund."
        },
        {
          text: "Deutschland erhielt sofort wieder volle staatliche Souveränität.",
          correct: false,
          explanation:
            "Das ist unzutreffend. Nach der Kapitulation stand Deutschland unter alliierter Besatzung und Kontrolle."
        },
        {
          text: "Die Siegermächte wollten Deutschland möglichst rasch militärisch wieder aufbauen.",
          correct: false,
          explanation:
            "Das Gegenteil war der Fall: Deutschland sollte gerade entmilitarisiert werden."
        }
      ]
    },
    perspectives: [
      {
        label: "Berlin",
        text:
          "Für viele Menschen in Deutschland steht nicht Geopolitik, sondern das tägliche Überleben im Vordergrund: Nahrung, Wohnraum, Sicherheit und Orientierung."
      },
      {
        label: "Moskau",
        text:
          "Die Kapitulation bestätigt den Anspruch auf harte Sicherheitsgarantien und Reparationsleistungen, damit von deutschem Boden keine neue Bedrohung ausgeht."
      }
    ],
    misconception: {
      claim: "War nach dem 8. Mai 1945 sofort klar, wie Deutschland politisch aussehen würde?",
      clarification:
        "Nein. Die Kapitulation beendete den Krieg, aber nicht die offenen Fragen zur politischen Zukunft Deutschlands. Gerade zwischen gemeinsamer Verwaltung und beginnender Teilung lag noch ein offener Entwicklungsraum."
    }
  },
  "united-nations": {
    knowledgeQuestion: {
      prompt:
        "Warum war der Sicherheitsrat der UNO von Anfang an zugleich Stärke und Schwäche der Organisation?",
      options: [
        {
          text: "Weil die Grossmächte eingebunden wurden, aber mit ihrem Vetorecht Entscheidungen auch blockieren konnten.",
          correct: true,
          explanation:
            "Die UNO brauchte die Grossmächte, um relevant zu sein. Genau dadurch wurde sie jedoch anfällig für Blockaden, sobald Ost und West gegeneinander arbeiteten."
        },
        {
          text: "Weil dort nur kleine Staaten abstimmen durften.",
          correct: false,
          explanation:
            "Das stimmt nicht. Gerade die Grossmächte nahmen im Sicherheitsrat eine besondere Stellung ein."
        },
        {
          text: "Weil die UNO von Anfang an ausschliesslich für Europa gedacht war.",
          correct: false,
          explanation:
            "Die Vereinten Nationen waren als globale Organisation konzipiert, nicht als rein europäisches Projekt."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die UNO soll eine regelbasierte Ordnung stützen, in der die USA internationalen Einfluss ausüben und gleichzeitig globale Stabilität sichern können."
      },
      {
        label: "Moskau",
        text:
          "Die UNO ist nützlich, solange sie sowjetische Sicherheitsinteressen nicht einschränkt und keine westliche Mehrheit gegen die UdSSR formt."
      }
    ],
    misconception: {
      claim: "Konnte die UNO den beginnenden Kalten Krieg einfach verhindern?",
      clarification:
        "Nur begrenzt. Die UNO schuf wichtige Verfahren und Normen, war aber auf Zusammenarbeit der Grossmächte angewiesen. Gerade daran fehlte es zunehmend."
    }
  },
  potsdam: {
    knowledgeQuestion: {
      prompt:
        "Welche Aussage zu Potsdam trifft historisch am ehesten zu?",
      options: [
        {
          text: "Die Konferenz bestätigte Grundsätze für Deutschland, machte aber die wachsenden Differenzen der Alliierten deutlich sichtbar.",
          correct: true,
          explanation:
            "Genau das ist zentral: Potsdam war noch Zusammenarbeit, aber schon unter deutlich verschärften Bedingungen."
        },
        {
          text: "In Potsdam wurde die NATO gegründet, um Westeuropa zu schützen.",
          correct: false,
          explanation:
            "Die NATO entstand erst 1949 und gehört in eine spätere Phase der Blockbildung."
        },
        {
          text: "Die Konferenz spielte für die Deutschlandpolitik kaum eine Rolle.",
          correct: false,
          explanation:
            "Potsdam war für die Deutschlandpolitik sehr wichtig, weil dort Grundlinien der Besatzung und Verwaltung konkretisiert wurden."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die USA sehen wirtschaftliche Handlungsfähigkeit als Voraussetzung für Stabilisierung und fürchten, dass unkoordinierte Reparationen Europa zusätzlich destabilisieren."
      },
      {
        label: "Moskau",
        text:
          "Die Sowjetführung pocht auf Sicherheitsinteressen und auf Ausgleich für die enormen Kriegsverluste durch Reparationen."
      },
      {
        label: "London",
        text:
          "Grossbritannien versucht, ein machtpolitisches Gleichgewicht zu bewahren und ein zu starkes Auseinanderdriften Deutschlands zu verhindern."
      }
    ],
    misconception: {
      claim: "War Potsdam nur eine technische Verwaltungskonferenz ohne grosse politische Bedeutung?",
      clarification:
        "Nein. Gerade in Potsdam wurde sichtbar, dass Deutschlandpolitik, Reparationen und Osteuropa bereits Teil eines tieferen Interessenkonflikts waren."
    }
  },
  "atomic-bombs": {
    knowledgeQuestion: {
      prompt:
        "Welche Folge der Atombombenabwürfe war für den frühen Kalten Krieg besonders wichtig?",
      options: [
        {
          text: "Sie machten das atomare Machtgefälle sichtbar und verstärkten den Druck auf die Sowjetunion, ein eigenes Nuklearprogramm voranzutreiben.",
          correct: true,
          explanation:
            "Der Einsatz der Atombomben veränderte die strategische Lage grundlegend. Das amerikanische Nuklearmonopol war politisch hochbedeutsam."
        },
        {
          text: "Sie führten sofort zu einem dauerhaften internationalen Atomwaffenverbot.",
          correct: false,
          explanation:
            "Ein solches Verbot kam nicht zustande. Stattdessen setzte ein nukleares Wettrüsten ein."
        },
        {
          text: "Sie hatten keinen Einfluss auf das Verhältnis zwischen den Siegermächten in Europa.",
          correct: false,
          explanation:
            "Doch, ihr politisches Signal wirkte weit über den Krieg gegen Japan hinaus."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die neue Waffe gilt als Zeichen enormer militärischer Stärke, aber auch als strategische Bürde in einer instabilen Nachkriegsordnung."
      },
      {
        label: "Moskau",
        text:
          "Das amerikanische Nuklearmonopol wird als sicherheitspolitische Herausforderung wahrgenommen, die nicht dauerhaft hingenommen werden kann."
      }
    ],
    misconception: {
      claim: "Begann der Kalte Krieg nur wegen der Atombombe?",
      clarification:
        "Nein. Die Atomfrage verschärfte den Konflikt, war aber nur ein Faktor unter mehreren. Machtinteressen, Besatzungspolitik, Wirtschaftsprogramme und Sicherheitsvorstellungen spielten ebenfalls eine zentrale Rolle."
    }
  },
  nuremberg: {
    knowledgeQuestion: {
      prompt:
        "Was machte die Nürnberger Prozesse historisch besonders bedeutsam?",
      options: [
        {
          text: "Sie stärkten die Idee, dass auch politische Führer persönlich für Kriegsverbrechen und Verbrechen gegen die Menschlichkeit verantwortlich gemacht werden können.",
          correct: true,
          explanation:
            "Genau das war neu und prägend: Staatsführung sollte nicht mehr automatisch vor strafrechtlicher Verantwortung schützen."
        },
        {
          text: "Sie führten zur sofortigen Auflösung aller Besatzungszonen in Deutschland.",
          correct: false,
          explanation:
            "Die Prozesse hatten keine solche direkte Folge für die Besatzungsordnung."
        },
        {
          text: "Sie behandelten ausschliesslich wirtschaftliche Fragen des Wiederaufbaus.",
          correct: false,
          explanation:
            "Im Zentrum standen Verbrechen des NS-Regimes und völkerrechtliche Verantwortung, nicht Wirtschaftsplanung."
        }
      ]
    },
    perspectives: [
      {
        label: "Berlin",
        text:
          "Für viele Deutsche sind die Prozesse zugleich Konfrontation mit NS-Verbrechen, politische Demütigung und Beginn einer neuen rechtlichen Orientierung."
      },
      {
        label: "London",
        text:
          "Die Verfahren sollen zeigen, dass Nachkriegsordnung nicht nur Macht, sondern auch Recht und Verantwortung umfasst."
      }
    ],
    misconception: {
      claim: "Waren die Nürnberger Prozesse nur reine Siegerjustiz und deshalb historisch unbedeutend?",
      clarification:
        "Die Kritik an Siegerjustiz existierte, aber sie greift zu kurz. Die Prozesse setzten dennoch wichtige Maßstäbe für individuelles Völkerstrafrecht und internationale Verantwortung."
    }
  },
  "iron-curtain": {
    knowledgeQuestion: {
      prompt:
        "Warum gilt Churchills Fulton-Rede als Einschnitt in der Wahrnehmung des Nachkriegseuropas?",
      options: [
        {
          text: "Weil sie die Entwicklung in Osteuropa öffentlich als grundlegendes Ost-West-Problem deutete.",
          correct: true,
          explanation:
            "Die Rede machte die Spaltung Europas zu einem weithin sichtbaren politischen Deutungsmuster."
        },
        {
          text: "Weil Churchill dort den Marshallplan verkündete.",
          correct: false,
          explanation:
            "Der Marshallplan wurde 1947 von George C. Marshall angekündigt, nicht 1946 von Churchill."
        },
        {
          text: "Weil die Rede direkt die Gründung der UNO rückgängig machte.",
          correct: false,
          explanation:
            "Die UNO blieb bestehen; Churchills Rede veränderte die politische Wahrnehmung, nicht die Existenz internationaler Organisationen."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die Rede bestätigt den Eindruck, dass sowjetischer Einfluss in Osteuropa kein Übergangsphänomen, sondern ein dauerhaftes Strukturproblem sein könnte."
      },
      {
        label: "Moskau",
        text:
          "Churchills Worte erscheinen als feindselige öffentliche Frontstellung des Westens und als Versuch, die Sowjetunion politisch einzukreisen."
      },
      {
        label: "London",
        text:
          "Die britische Perspektive schwankt zwischen Warnung vor sowjetischer Expansion und Sorge, dass zu scharfe Rhetorik die Lage zusätzlich verhärtet."
      }
    ],
    misconception: {
      claim: "Hat Churchill mit einer einzigen Rede den Kalten Krieg ausgelöst?",
      clarification:
        "Nein. Die Rede war symbolisch wichtig, aber sie schuf den Konflikt nicht allein. Sie machte bestehende Spannungen öffentlich deutlicher sichtbar."
    }
  },
  "truman-doctrine": {
    knowledgeQuestion: {
      prompt:
        "Wofür steht die Truman-Doktrin historisch besonders?",
      options: [
        {
          text: "Für die Bereitschaft der USA, regionale Krisen als Teil eines globalen Systemkonflikts zu behandeln und kommunistischen Einfluss einzudämmen.",
          correct: true,
          explanation:
            "Das ist der Kern des Containment-Gedankens: Aus regionalen Konflikten werden Prüfsteine der globalen Ordnung."
        },
        {
          text: "Für die sofortige militärische Vereinigung Westeuropas unter amerikanischem Kommando.",
          correct: false,
          explanation:
            "So weit reichte die Truman-Doktrin nicht. Sie markierte eine politische Grundlinie, nicht sofort ein fertiges Militärbündnis."
        },
        {
          text: "Für den vollständigen Rückzug der USA aus europäischen Konflikten.",
          correct: false,
          explanation:
            "Die Doktrin bedeutete vielmehr stärkere amerikanische Einmischung in europäische und angrenzende Konflikte."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Griechenland und die Türkei erscheinen als Testfall dafür, ob die USA politische und wirtschaftliche Stabilisierung aktiv absichern müssen."
      },
      {
        label: "Moskau",
        text:
          "Die Doktrin wirkt wie ein Signal, dass die USA unter dem Vorwand der Freiheit ihren Einflussraum systematisch ausweiten wollen."
      }
    ],
    misconception: {
      claim: "War die Truman-Doktrin nur eine humanitäre Hilfserklärung?",
      clarification:
        "Nein. Sie verband Hilfe mit klarer machtpolitischer Positionierung. Gerade darin lag ihre Wirkung für die frühe Blockbildung."
    }
  },
  "marshall-plan": {
    knowledgeQuestion: {
      prompt:
        "Welche historische Deutung des Marshallplans ist am treffendsten?",
      options: [
        {
          text: "Er war zugleich Wiederaufbauhilfe und ein Instrument westlicher Integration und Einflussnahme.",
          correct: true,
          explanation:
            "Diese Doppelperspektive ist historisch besonders wichtig: wirtschaftliche Hilfe und politische Bindung wirkten zusammen."
        },
        {
          text: "Er richtete sich ausschliesslich an Deutschland und hatte für Europa kaum Bedeutung.",
          correct: false,
          explanation:
            "Der Marshallplan war ein breites europäisches Hilfsprogramm und wirkte weit über Deutschland hinaus."
        },
        {
          text: "Er wurde von der Sowjetunion begeistert angenommen.",
          correct: false,
          explanation:
            "Die Sowjetunion lehnte den Marshallplan ab und zwang auch osteuropäische Staaten zum Verzicht."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Wirtschaftliche Stabilisierung erscheint als Schutz gegen soziale Not, politische Radikalisierung und sowjetischen Einfluss."
      },
      {
        label: "Moskau",
        text:
          "Der Marshallplan wird als Versuch gelesen, Europa wirtschaftlich und politisch an die USA zu binden."
      },
      {
        label: "Berlin",
        text:
          "Für viele Menschen in den Westzonen zählt vor allem, ob Hilfe den Alltag verbessert, Mangel verringert und Zukunftsperspektiven schafft."
      }
    ],
    misconception: {
      claim: "War der Marshallplan nur Hilfe oder auch Machtpolitik?",
      clarification:
        "Historisch war er beides. Der Marshallplan half beim Wiederaufbau, stärkte aber zugleich die Westintegration und damit den politischen Einfluss der USA."
    }
  },
  "currency-reform": {
    knowledgeQuestion: {
      prompt:
        "Warum war die Währungsreform von 1948 ein Wendepunkt für Deutschland?",
      options: [
        {
          text: "Weil sie wirtschaftliche Stabilisierung in den Westzonen förderte, aber zugleich den Konflikt mit der Sowjetunion verschärfte.",
          correct: true,
          explanation:
            "Die Reform war wirtschaftlich wirksam, politisch jedoch hochbrisant. Gerade diese Doppelwirkung machte sie zum Wendepunkt."
        },
        {
          text: "Weil damit sofort alle vier Besatzungszonen wieder wirtschaftlich vollständig vereinigt wurden.",
          correct: false,
          explanation:
            "Das Gegenteil war der Fall: Die Währungsfrage vertiefte die Trennung der Zonen."
        },
        {
          text: "Weil nach ihr keine Versorgungskrise mehr in Berlin möglich war.",
          correct: false,
          explanation:
            "Kurz darauf kam es gerade wegen der Konfliktverschärfung zur Berlin-Blockade."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die Reform gilt als wirtschaftlich notwendig, um Produktion, Handel und Versorgung endlich wieder funktionsfähig zu machen."
      },
      {
        label: "Moskau",
        text:
          "Sie erscheint als eigenmächtiger Schritt zur Abspaltung der Westzonen aus der gemeinsamen Deutschlandpolitik."
      },
      {
        label: "Berlin",
        text:
          "Für die Bevölkerung verbinden sich Hoffnungen auf mehr Waren und Stabilität mit der Angst vor weiterer politischer Zuspitzung."
      }
    ],
    misconception: {
      claim: "War die Währungsreform nur eine technische Geldmaßnahme?",
      clarification:
        "Nein. Sie war auch ein politisches Signal. Gerade weil Wirtschaftsordnung und Machtordnung zusammenhingen, wurde die Reform zum Krisenauslöser."
    }
  },
  "berlin-blockade": {
    knowledgeQuestion: {
      prompt:
        "Warum wurde die Berlin-Blockade zu einem Schlüsselmoment des frühen Kalten Krieges?",
      options: [
        {
          text: "Weil sie zeigte, dass Deutschlandpolitik, Versorgung und Prestigefragen der Grossmächte eng miteinander verbunden waren.",
          correct: true,
          explanation:
            "Berlin wurde zum Symbolort des Systemkonflikts, gerade weil lokale Versorgung und globale Machtpolitik zusammenfielen."
        },
        {
          text: "Weil die Blockade sofort einen direkten Krieg zwischen USA und UdSSR auslöste.",
          correct: false,
          explanation:
            "Ein direkter Krieg brach nicht aus. Die Krise blieb gefährlich, wurde aber unterhalb dieser Schwelle bewältigt."
        },
        {
          text: "Weil West-Berlin damals ausserhalb jeder alliierten Verantwortung lag.",
          correct: false,
          explanation:
            "West-Berlin stand unter Verantwortung der Westmächte und war politisch hochbedeutsam."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die Blockade ist eine Glaubwürdigkeitsfrage: Wenn West-Berlin preisgegeben wird, leidet das Vertrauen in amerikanische Schutzversprechen."
      },
      {
        label: "Moskau",
        text:
          "Berlin erscheint als Druckpunkt, um westliche Schritte in Deutschland zu korrigieren und den Einfluss der Westmächte zu begrenzen."
      },
      {
        label: "Berlin",
        text:
          "Für die Bevölkerung ist die Krise kein abstrakter Systemkonflikt, sondern unmittelbar mit Hunger, Kohlemangel und Zukunftsangst verbunden."
      }
    ],
    misconception: {
      claim: "War die Berlin-Blockade nur eine lokale Krise um Verkehrswege?",
      clarification:
        "Nein. Sie war zugleich eine symbolische Machtprobe zwischen den Blöcken. Gerade deshalb wurde Berlin zum Brennpunkt des frühen Kalten Krieges."
    }
  },
  airlift: {
    knowledgeQuestion: {
      prompt:
        "Was machte die Luftbrücke historisch besonders bedeutsam?",
      options: [
        {
          text: "Sie zeigte, dass die Westmächte West-Berlin versorgen konnten, ohne die Krise direkt militärisch eskalieren zu lassen.",
          correct: true,
          explanation:
            "Das war der entscheidende Punkt: Versorgung, Standhaftigkeit und Vermeidung eines direkten Krieges wurden miteinander verbunden."
        },
        {
          text: "Sie beendete sofort alle Gegensätze zwischen Ost und West.",
          correct: false,
          explanation:
            "Die Luftbrücke löste die Blockkonfrontation nicht auf, sondern stabilisierte nur die westliche Position in Berlin."
        },
        {
          text: "Sie wurde ausschliesslich von privaten Hilfsorganisationen getragen.",
          correct: false,
          explanation:
            "Die Luftbrücke war vor allem eine staatlich organisierte militärisch-logistische Großleistung."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die Luftbrücke verbindet humanitäre Versorgung mit politischer Glaubwürdigkeit: Standhalten ohne offenen Krieg."
      },
      {
        label: "Moskau",
        text:
          "Die westliche Aktion zeigt, dass Berlin nicht mehr nur Besatzungsfrage, sondern Bühne internationaler Symbolpolitik geworden ist."
      },
      {
        label: "Berlin",
        text:
          "Jeder Flug steht für konkrete Versorgung und für das Gefühl, nicht aufgegeben zu werden."
      }
    ],
    misconception: {
      claim: "War die Luftbrücke vor allem ein Propagandaprojekt?",
      clarification:
        "Sie hatte starke symbolische Wirkung, war aber vor allem eine reale logistische Versorgungsleistung. Ohne ihren materiellen Erfolg wäre ihre politische Bedeutung rasch verpufft."
    }
  },
  "frg-gdr": {
    knowledgeQuestion: {
      prompt:
        "Welche Aussage zur Gründung von BRD und DDR ist historisch am treffendsten?",
      options: [
        {
          text: "Die Staatsgründungen verankerten die politische Spaltung Deutschlands institutionell und machten die Blockbildung sichtbar.",
          correct: true,
          explanation:
            "Genau darin liegt ihre historische Schlüsselbedeutung: Deutschland wurde zum zentralen Schauplatz der europäischen Teilung."
        },
        {
          text: "Mit der Gründung beider Staaten endete der Konflikt um Deutschland vollständig.",
          correct: false,
          explanation:
            "Die Deutschlandfrage blieb weiter offen und prägte den Kalten Krieg über Jahrzehnte."
        },
        {
          text: "Die beiden Staaten wurden bereits in Jalta völkerrechtlich fest beschlossen.",
          correct: false,
          explanation:
            "1945 war diese Entwicklung noch nicht beschlossen. Sie entstand aus der Zuspitzung der Jahre 1947 bis 1949."
        }
      ]
    },
    perspectives: [
      {
        label: "Washington",
        text:
          "Die Bundesrepublik erscheint als westlich integrierbarer Partner in Europa und als Baustein einer stabilisierten Westordnung."
      },
      {
        label: "Moskau",
        text:
          "Die DDR sichert einen eigenen politischen Einflussraum und antwortet auf die institutionelle Verfestigung Westdeutschlands."
      },
      {
        label: "Berlin",
        text:
          "Die Teilung wird für viele Menschen zur Alltagserfahrung: politische Systeme, Lebenswege und Zukunftserwartungen driften auseinander."
      }
    ],
    misconception: {
      claim: "War mit BRD und DDR die Teilung Deutschlands sofort endgültig abgeschlossen?",
      clarification:
        "Sie wurde 1949 institutionell sehr stark verfestigt, aber politisch nicht als endgültig gelöst betrachtet. Gerade deshalb blieb die Deutschlandfrage ein Kernproblem des Kalten Krieges."
    }
  }
};

window.GAME_EVENTS = BASE_EVENTS.map((event) => ({
  ...event,
  ...EVENT_ENRICHMENTS[event.id]
}));
