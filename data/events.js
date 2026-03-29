// Historische Ereignisdaten für das Zeitstrahl-Strategiespiel 1945-1949.
// Jedes Objekt enthält die Pflichtfelder der Aufgabenstellung und erweitert
// diese um Spieloptionen, Rückmeldungen und Auswirkungen auf die Spielwerte.
window.GAME_EVENTS = [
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
