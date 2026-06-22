/**
 * -------------------------------------------------------
 * 
 * STATUS AUF DEM MICRO:BIT-DISPLAY
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * FARBEN DER ÄUSSEREN BLÜTENBLÄTTER
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * FARBEN DER MITTE DER GROSSEN BLUMEN
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * FARBEN DER KLEINEN BLUMEN
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * PRÜFEN, OB DIE GEMEINSAME FARBE ERREICHT WURDE
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * PRÜFEN, OB DIE RÜCKKEHRFARBEN ERREICHT WURDEN
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * ERSTEN MODUS ANZEIGEN
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * STARTWERTE DER 28 KLEINEN BLUMEN
 * 
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * STARTWERTE DER NEUN GROSSEN BLUMEN
 * 
 * -------------------------------------------------------
 */
/**
 * HILFSVARIABLEN FÜR DIE FARBAUSWAHL
 */
/**
 * Aktuelle Farbe der sechs äußeren LEDs
 */
/**
 * Zeitpunkt des letzten Zustandswechsels
 */
/**
 * Zielfarbe der sechs äußeren LEDs
 */
/**
 * Gemeinsame Farbe
 */
/**
 * -------------------------------------------------------
 * 
 * ALLGEMEINE HILFSFUNKTIONEN
 * 
 * -------------------------------------------------------
 */
/**
 * Aktuelle Farbe der Blumenmitte
 */
/**
 * Zielfarbe der Blumenmitte
 */
/**
 * -------------------------------------------------------
 * 
 * GROSSE BLUMEN AKTUALISIEREN
 * 
 * -------------------------------------------------------
 */
/**
 * Individuelle Helligkeitsbewegung
 */
/**
 * Geschwindigkeit der Farbänderung
 */
/**
 * -------------------------------------------------------
 * 
 * GEMEINSAME FARBE STARTEN
 * 
 * -------------------------------------------------------
 */
/**
 * Aktuelle Farben
 */
/**
 * -------------------------------------------------------
 * 
 * KLEINE BLUMEN AKTUALISIEREN
 * 
 * -------------------------------------------------------
 */
/**
 * Individuelle Zielfarben
 */
/**
 * Individuelle Helligkeitsbewegung
 */
/**
 * -------------------------------------------------------
 * 
 * FORTLAUFENDE ANIMATION
 * 
 * -------------------------------------------------------
 */
/**
 * Geschwindigkeit des individuellen Farbwechsels
 */
/**
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 * 
 * EINSTELLUNGEN
 * 
 * -------------------------------------------------------
 */
/**
 * Farben, zu denen nach der gemeinsamen Farbe
 */
/**
 * Modus 2: gemeinsame Farbe halten
 */
/**
 * -------------------------------------------------------
 * 
 * PROGRAMMSTART
 * 
 * -------------------------------------------------------
 */
/**
 * zurückgekehrt werden soll
 */
/**
 * -------------------------------------------------------
 */
/**
 * Modus 0: normale individuelle Animation
 */
/**
 * -------------------------------------------------------
 */
/**
 * Modus 3: zu den vorherigen Farben zurückfaden
 */
/**
 * KLEINE BLUMEN
 */
/**
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 */
/**
 * GEMEINSAME FARBE DER KLEINEN BLUMEN
 */
/**
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 */
/**
 * -------------------------------------------------------
 */
/**
 * Modus 1: zur gemeinsamen Farbe faden
 */
/**
 * GROSSE BLUMEN
 */
// Passt einen Farbkanal an die gewünschte Helligkeit an.
function dimmeFarbwert (farbwert: number, helligkeit: number) {
    return Math.round(farbwert * helligkeit / 255)
}
function aktualisiereKleineBlumen () {
    for (let kleineBlume4 = 0; kleineBlume4 <= 27; kleineBlume4++) {
        // Die individuelle Helligkeitsanimation läuft
        // in allen vier Zuständen weiter.
        // Die individuelle Helligkeitsanimation läuft
        // in allen vier Zuständen weiter.
        kleinHelligkeit[kleineBlume4] = kleinHelligkeit[kleineBlume4] + kleinRichtung[kleineBlume4] * kleinTempo[kleineBlume4]
        // Maximale Helligkeit erreicht
        if (kleinHelligkeit[kleineBlume4] >= maximaleHelligkeit) {
            kleinHelligkeit[kleineBlume4] = maximaleHelligkeit
            kleinRichtung[kleineBlume4] = -1
        }
        // Minimale Helligkeit erreicht
        if (kleinHelligkeit[kleineBlume4] <= minimaleHelligkeit) {
            kleinHelligkeit[kleineBlume4] = minimaleHelligkeit
            kleinRichtung[kleineBlume4] = 1
            // Neues zufälliges Tempo
            // Neues zufälliges Tempo
            kleinTempo[kleineBlume4] = randint(2, 7)
            // Nur im normalen Modus eine neue
            // individuelle Farbe auswählen
            if (kleinModus == 0) {
                waehleKleineFarbe(randint(0, 6))
                kleinZielRot[kleineBlume4] = farbeRot
                kleinZielGruen[kleineBlume4] = farbeGruen
                kleinZielBlau[kleineBlume4] = farbeBlau
                kleinFarbTempo[kleineBlume4] = randint(3, 8)
            }
        }
        // Modus 0: individuelle Farben
        if (kleinModus == 0) {
            kleinRot[kleineBlume4] = naehereAn(kleinRot[kleineBlume4], kleinZielRot[kleineBlume4], kleinFarbTempo[kleineBlume4])
            kleinGruen[kleineBlume4] = naehereAn(kleinGruen[kleineBlume4], kleinZielGruen[kleineBlume4], kleinFarbTempo[kleineBlume4])
            kleinBlau[kleineBlume4] = naehereAn(kleinBlau[kleineBlume4], kleinZielBlau[kleineBlume4], kleinFarbTempo[kleineBlume4])
        }
        // Modus 1: zur gemeinsamen Farbe faden
        if (kleinModus == 1) {
            kleinRot[kleineBlume4] = naehereAn(kleinRot[kleineBlume4], gemeinsamRot, gemeinsamesFadeTempo)
            kleinGruen[kleineBlume4] = naehereAn(kleinGruen[kleineBlume4], gemeinsamGruen, gemeinsamesFadeTempo)
            kleinBlau[kleineBlume4] = naehereAn(kleinBlau[kleineBlume4], gemeinsamBlau, gemeinsamesFadeTempo)
        }
        // Modus 2: gemeinsame Farbe halten
        if (kleinModus == 2) {
            kleinRot[kleineBlume4] = gemeinsamRot
            kleinGruen[kleineBlume4] = gemeinsamGruen
            kleinBlau[kleineBlume4] = gemeinsamBlau
        }
        // Modus 3: zu den gespeicherten Farben zurückfaden
        if (kleinModus == 3) {
            kleinRot[kleineBlume4] = naehereAn(kleinRot[kleineBlume4], kleinRueckRot[kleineBlume4], gemeinsamesFadeTempo)
            kleinGruen[kleineBlume4] = naehereAn(kleinGruen[kleineBlume4], kleinRueckGruen[kleineBlume4], gemeinsamesFadeTempo)
            kleinBlau[kleineBlume4] = naehereAn(kleinBlau[kleineBlume4], kleinRueckBlau[kleineBlume4], gemeinsamesFadeTempo)
        }
        // Kleine Blume anzeigen
        setzePixelGedimmt(63 + kleineBlume4, kleinRot[kleineBlume4], kleinGruen[kleineBlume4], kleinBlau[kleineBlume4], kleinHelligkeit[kleineBlume4])
    }
    // ---------------------------------------------------
    // ZUSTANDSWECHSEL
    // ---------------------------------------------------
    // Nach zwei Minuten normaler Animation
    // zur gemeinsamen Farbe wechseln
    if (kleinModus == 0) {
        if (input.runningTime() - kleinModusStart >= normaleAnimationsDauer) {
            starteGemeinsameFarbe()
        }
    }
    // Gemeinsame Farbe wurde erreicht
    if (kleinModus == 1) {
        if (gemeinsameFarbeErreicht()) {
            kleinModus = 2
            kleinModusStart = input.runningTime()
            zeigeModusAufDisplay()
        }
    }
    // Gemeinsame Farbe zwei Minuten halten
    if (kleinModus == 2) {
        if (input.runningTime() - kleinModusStart >= gemeinsameFarbeDauer) {
            kleinModus = 3
            kleinModusStart = input.runningTime()
            zeigeModusAufDisplay()
        }
    }
    // Rückkehrfarben wurden erreicht
    if (kleinModus == 3) {
        if (rueckkehrFarbenErreicht()) {
            kleinModus = 0
            kleinModusStart = input.runningTime()
            zeigeModusAufDisplay()
        }
    }
}
// Setzt ein einzelnes Pixel mit eigener Helligkeit.
function setzePixelGedimmt (pixel: number, rot: number, gruen: number, blau: number, helligkeit: number) {
    strip.setPixelColor(pixel, neopixel.rgb(dimmeFarbwert(rot, helligkeit), dimmeFarbwert(gruen, helligkeit), dimmeFarbwert(blau, helligkeit)))
}
function waehleAussenFarbe (auswahl: number) {
    // Orange
    if (auswahl == 0) {
        farbeRot = 255
        farbeGruen = 55
        farbeBlau = 0
    }
    // Pink
    if (auswahl == 1) {
        farbeRot = 255
        farbeGruen = 0
        farbeBlau = 110
    }
    // Violett
    if (auswahl == 2) {
        farbeRot = 140
        farbeGruen = 0
        farbeBlau = 255
    }
    // Blau
    if (auswahl == 3) {
        farbeRot = 0
        farbeGruen = 80
        farbeBlau = 255
    }
    // Türkis
    if (auswahl == 4) {
        farbeRot = 0
        farbeGruen = 220
        farbeBlau = 180
    }
    // Gelbgrün
    if (auswahl == 5) {
        farbeRot = 190
        farbeGruen = 240
        farbeBlau = 0
    }
    // Rot
    if (auswahl == 6) {
        farbeRot = 255
        farbeGruen = 0
        farbeBlau = 25
    }
}
function aktualisiereGrosseBlumen () {
    for (let blume = 0; blume <= 8; blume++) {
        // Eigene Helligkeitsbewegung jeder großen Blume
        // Eigene Helligkeitsbewegung jeder großen Blume
        grossHelligkeit[blume] = grossHelligkeit[blume] + grossRichtung[blume] * grossTempo[blume]
        // Maximale Helligkeit erreicht
        if (grossHelligkeit[blume] >= maximaleHelligkeit) {
            grossHelligkeit[blume] = maximaleHelligkeit
            grossRichtung[blume] = -1
        }
        // Minimale Helligkeit erreicht
        if (grossHelligkeit[blume] <= minimaleHelligkeit) {
            grossHelligkeit[blume] = minimaleHelligkeit
            grossRichtung[blume] = 1
            // Neue Außenfarbe auswählen
            waehleAussenFarbe(randint(0, 6))
            grossZielRot[blume] = farbeRot
            grossZielGruen[blume] = farbeGruen
            grossZielBlau[blume] = farbeBlau
            // Neue Farbe für die Mitte auswählen
            waehleMitteFarbe(randint(0, 6))
            mitteZielRot[blume] = farbeRot
            mitteZielGruen[blume] = farbeGruen
            mitteZielBlau[blume] = farbeBlau
            // Neues zufälliges Tempo
            // Neues zufälliges Tempo
            grossTempo[blume] = randint(2, 6)
            grossFarbTempo[blume] = randint(3, 7)
        }
        // Außenfarbe langsam verändern
        // Außenfarbe langsam verändern
        grossRot[blume] = naehereAn(grossRot[blume], grossZielRot[blume], grossFarbTempo[blume])
        grossGruen[blume] = naehereAn(grossGruen[blume], grossZielGruen[blume], grossFarbTempo[blume])
        grossBlau[blume] = naehereAn(grossBlau[blume], grossZielBlau[blume], grossFarbTempo[blume])
        // Farbe der Mitte langsam verändern
        // Farbe der Mitte langsam verändern
        mitteRot[blume] = naehereAn(mitteRot[blume], mitteZielRot[blume], grossFarbTempo[blume])
        mitteGruen[blume] = naehereAn(mitteGruen[blume], mitteZielGruen[blume], grossFarbTempo[blume])
        mitteBlau[blume] = naehereAn(mitteBlau[blume], mitteZielBlau[blume], grossFarbTempo[blume])
        startPixel = blume * 7
        // Sechs äußere LEDs
        for (let blatt = 0; blatt <= 5; blatt++) {
            setzePixelGedimmt(startPixel + blatt, grossRot[blume], grossGruen[blume], grossBlau[blume], grossHelligkeit[blume])
        }
        // Siebte LED ist die Mitte
        setzePixelGedimmt(startPixel + 6, mitteRot[blume], mitteGruen[blume], mitteBlau[blume], grossHelligkeit[blume])
    }
}
function zeigeModusAufDisplay () {
    // Normale individuelle Animation
    if (kleinModus == 0) {
        basic.showIcon(IconNames.Heart)
    }
    // Zur gemeinsamen Farbe faden
    if (kleinModus == 1) {
        basic.showIcon(IconNames.Target)
    }
    // Gemeinsame Farbe halten
    if (kleinModus == 2) {
        basic.showIcon(IconNames.Square)
    }
    // Zu den vorherigen Farben zurückfaden
    if (kleinModus == 3) {
        basic.showIcon(IconNames.SmallDiamond)
    }
}
function waehleMitteFarbe (auswahl: number) {
    // Warmweiß
    if (auswahl == 0) {
        farbeRot = 255
        farbeGruen = 190
        farbeBlau = 90
    }
    // Gelb
    if (auswahl == 1) {
        farbeRot = 255
        farbeGruen = 240
        farbeBlau = 30
    }
    // Rosa
    if (auswahl == 2) {
        farbeRot = 255
        farbeGruen = 60
        farbeBlau = 180
    }
    // Helltürkis
    if (auswahl == 3) {
        farbeRot = 40
        farbeGruen = 255
        farbeBlau = 220
    }
    // Hellblau
    if (auswahl == 4) {
        farbeRot = 80
        farbeGruen = 180
        farbeBlau = 255
    }
    // Hellgrün
    if (auswahl == 5) {
        farbeRot = 140
        farbeGruen = 255
        farbeBlau = 50
    }
    // Weiß
    if (auswahl == 6) {
        farbeRot = 255
        farbeGruen = 255
        farbeBlau = 255
    }
}
function waehleKleineFarbe (auswahl: number) {
    // Grün
    if (auswahl == 0) {
        farbeRot = 0
        farbeGruen = 255
        farbeBlau = 70
    }
    // Türkis
    if (auswahl == 1) {
        farbeRot = 0
        farbeGruen = 220
        farbeBlau = 220
    }
    // Blau
    if (auswahl == 2) {
        farbeRot = 0
        farbeGruen = 100
        farbeBlau = 255
    }
    // Gelbgrün
    if (auswahl == 3) {
        farbeRot = 170
        farbeGruen = 255
        farbeBlau = 0
    }
    // Orange
    if (auswahl == 4) {
        farbeRot = 255
        farbeGruen = 180
        farbeBlau = 0
    }
    // Pink
    if (auswahl == 5) {
        farbeRot = 255
        farbeGruen = 0
        farbeBlau = 150
    }
    // Violett
    if (auswahl == 6) {
        farbeRot = 140
        farbeGruen = 0
        farbeBlau = 255
    }
}
function rueckkehrFarbenErreicht () {
    fertig2 = true
    for (let kleineBlume3 = 0; kleineBlume3 <= 27; kleineBlume3++) {
        if (kleinRot[kleineBlume3] != kleinRueckRot[kleineBlume3]) {
            fertig2 = false
        }
        if (kleinGruen[kleineBlume3] != kleinRueckGruen[kleineBlume3]) {
            fertig2 = false
        }
        if (kleinBlau[kleineBlume3] != kleinRueckBlau[kleineBlume3]) {
            fertig2 = false
        }
    }
    return fertig2
}
function gemeinsameFarbeErreicht () {
    fertig = true
    for (let kleineBlume2 = 0; kleineBlume2 <= 27; kleineBlume2++) {
        if (kleinRot[kleineBlume2] != gemeinsamRot) {
            fertig = false
        }
        if (kleinGruen[kleineBlume2] != gemeinsamGruen) {
            fertig = false
        }
        if (kleinBlau[kleineBlume2] != gemeinsamBlau) {
            fertig = false
        }
    }
    return fertig
}
// Bewegt einen Wert langsam in Richtung Zielwert.
function naehereAn (wert: number, ziel: number, schritt: number) {
    if (wert < ziel) {
        wert = wert + schritt
        if (wert > ziel) {
            wert = ziel
        }
    } else if (wert > ziel) {
        wert = wert - schritt
        if (wert < ziel) {
            wert = ziel
        }
    }
    return wert
}
function starteGemeinsameFarbe () {
    // Zufällige gemeinsame Farbe auswählen
    waehleKleineFarbe(randint(0, 6))
    gemeinsamRot = farbeRot
    gemeinsamGruen = farbeGruen
    gemeinsamBlau = farbeBlau
    // Aktuelle Farbe jeder kleinen Blume speichern
    for (let kleineBlume = 0; kleineBlume <= 27; kleineBlume++) {
        kleinRueckRot[kleineBlume] = kleinRot[kleineBlume]
        kleinRueckGruen[kleineBlume] = kleinGruen[kleineBlume]
        kleinRueckBlau[kleineBlume] = kleinBlau[kleineBlume]
    }
    // Zur gemeinsamen Farbe wechseln
    kleinModus = 1
    kleinModusStart = input.runningTime()
    zeigeModusAufDisplay()
}
let wert = 0
let fertig = false
let fertig2 = false
let startPixel = 0
let gemeinsamBlau = 0
let gemeinsamGruen = 0
let gemeinsamRot = 0
let kleinModusStart = 0
let kleinModus = 0
let kleinRueckBlau: number[] = []
let kleinRueckGruen: number[] = []
let kleinRueckRot: number[] = []
let kleinFarbTempo: number[] = []
let kleinTempo: number[] = []
let kleinRichtung: number[] = []
let kleinHelligkeit: number[] = []
let kleinZielBlau: number[] = []
let kleinZielGruen: number[] = []
let kleinZielRot: number[] = []
let kleinBlau: number[] = []
let kleinGruen: number[] = []
let kleinRot: number[] = []
let startKlein = 0
let grossFarbTempo: number[] = []
let grossTempo: number[] = []
let grossRichtung: number[] = []
let grossHelligkeit: number[] = []
let mitteZielBlau: number[] = []
let mitteZielGruen: number[] = []
let mitteZielRot: number[] = []
let mitteBlau: number[] = []
let mitteGruen: number[] = []
let mitteRot: number[] = []
let startMitte = 0
let grossZielBlau: number[] = []
let grossZielGruen: number[] = []
let grossZielRot: number[] = []
let farbeBlau = 0
let grossBlau: number[] = []
let farbeGruen = 0
let grossGruen: number[] = []
let farbeRot = 0
let grossRot: number[] = []
let startAussen = 0
let strip: neopixel.Strip = null
let gemeinsamesFadeTempo = 0
let gemeinsameFarbeDauer = 0
let normaleAnimationsDauer = 0
let maximaleHelligkeit = 0
let minimaleHelligkeit = 0
// Kleinste Helligkeit der Blumen.
// Ein Wert größer als 0 verhindert vollständiges Ausschalten.
minimaleHelligkeit = 50
// Größte Helligkeit.
maximaleHelligkeit = 255
// Zeit zwischen zwei Animationsschritten.
// Kleinere Zahl = schnellere Animation.
let animationsPause = 40
// Dauer der normalen Animation:
// 120000 Millisekunden = 2 Minuten.
normaleAnimationsDauer = 120000
// Dauer der gemeinsamen Farbe:
// 120000 Millisekunden = 2 Minuten.
gemeinsameFarbeDauer = 120000
// Geschwindigkeit des Übergangs zur gemeinsamen Farbe.
// 1 = sehr langsam, 2 = langsam, 4 = schneller.
gemeinsamesFadeTempo = 2
// Helligkeitswerte überprüfen
if (minimaleHelligkeit < 1) {
    minimaleHelligkeit = 1
}
if (maximaleHelligkeit > 255) {
    maximaleHelligkeit = 255
}
if (maximaleHelligkeit <= minimaleHelligkeit) {
    if (minimaleHelligkeit < 255) {
        maximaleHelligkeit = minimaleHelligkeit + 1
    } else {
        minimaleHelligkeit = 254
        maximaleHelligkeit = 255
    }
}
// NeoPixel-Streifen mit 91 LEDs an Pin P0
strip = neopixel.create(DigitalPin.P0, 91, NeoPixelMode.RGB)
// Globale Helligkeit bleibt auf Maximum.
// Die individuelle Helligkeit wird über RGB berechnet.
strip.setBrightness(255)
for (let blume2 = 0; blume2 <= 8; blume2++) {
    // Aktuelle Außenfarbe
    startAussen = randint(0, 6)
    waehleAussenFarbe(startAussen)
    grossRot.push(farbeRot)
    grossGruen.push(farbeGruen)
    grossBlau.push(farbeBlau)
    // Andere Zielfarbe auswählen
    waehleAussenFarbe((startAussen + randint(1, 6)) % 7)
    grossZielRot.push(farbeRot)
    grossZielGruen.push(farbeGruen)
    grossZielBlau.push(farbeBlau)
    // Aktuelle Farbe der Mitte
    startMitte = randint(0, 6)
    waehleMitteFarbe(startMitte)
    mitteRot.push(farbeRot)
    mitteGruen.push(farbeGruen)
    mitteBlau.push(farbeBlau)
    // Andere Zielfarbe für die Mitte
    waehleMitteFarbe((startMitte + randint(1, 6)) % 7)
    mitteZielRot.push(farbeRot)
    mitteZielGruen.push(farbeGruen)
    mitteZielBlau.push(farbeBlau)
    // Zufällige Starthelligkeit
    grossHelligkeit.push(randint(minimaleHelligkeit, maximaleHelligkeit))
    // Zufällige Startrichtung
    if (randint(0, 1) == 0) {
        grossRichtung.push(-1)
    } else {
        grossRichtung.push(1)
    }
    grossTempo.push(randint(2, 6))
    grossFarbTempo.push(randint(3, 7))
}
for (let kleineBlume5 = 0; kleineBlume5 <= 27; kleineBlume5++) {
    // Aktuelle Farbe
    startKlein = randint(0, 6)
    waehleKleineFarbe(startKlein)
    kleinRot.push(farbeRot)
    kleinGruen.push(farbeGruen)
    kleinBlau.push(farbeBlau)
    // Andere Zielfarbe auswählen
    waehleKleineFarbe((startKlein + randint(1, 6)) % 7)
    kleinZielRot.push(farbeRot)
    kleinZielGruen.push(farbeGruen)
    kleinZielBlau.push(farbeBlau)
    // Zufällige Starthelligkeit
    kleinHelligkeit.push(randint(minimaleHelligkeit, maximaleHelligkeit))
    // Zufällige Startrichtung
    if (randint(0, 1) == 0) {
        kleinRichtung.push(-1)
    } else {
        kleinRichtung.push(1)
    }
    kleinTempo.push(randint(2, 7))
    kleinFarbTempo.push(randint(3, 8))
    // Speicherplätze für die Rückkehrfarben
    kleinRueckRot.push(0)
    kleinRueckGruen.push(0)
    kleinRueckBlau.push(0)
}
kleinModus = 0
kleinModusStart = input.runningTime()
zeigeModusAufDisplay()
basic.forever(function () {
    aktualisiereGrosseBlumen()
    aktualisiereKleineBlumen()
    // Alle 91 LEDs gemeinsam aktualisieren
    strip.show()
    basic.pause(animationsPause)
})
