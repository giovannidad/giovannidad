#!/usr/bin/env python3
"""Aggiorna la sezione "Ultimi articoli" del README con il feed RSS di Substack.

Usa solo la libreria standard. Se il feed non è leggibile, esce con errore
e lascia il README com'è.
"""
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path

FEED = "https://giovannidad.substack.com/feed"
BASE = "https://giovannidad.substack.com/"
QUANTI = 5
README = Path(__file__).resolve().parent.parent / "README.md"
INIZIO, FINE = "<!-- ARTICOLI:INIZIO -->", "<!-- ARTICOLI:FINE -->"
MESI = ("gennaio febbraio marzo aprile maggio giugno luglio agosto "
        "settembre ottobre novembre dicembre").split()


def leggi_feed():
    richiesta = urllib.request.Request(FEED, headers={
        "User-Agent": "Mozilla/5.0 (compatible; README-feed; +https://github.com/giovannidad)",
        "Accept": "application/rss+xml, application/xml;q=0.9, */*;q=0.8"})
    with urllib.request.urlopen(richiesta, timeout=30) as r:
        return r.read()


def righe(xml):
    articoli = []
    for item in ET.fromstring(xml).iter("item"):
        titolo = " ".join((item.findtext("title") or "").split())
        link = (item.findtext("link") or "").strip().split("?")[0]
        data = item.findtext("pubDate")
        if titolo and data and re.fullmatch(re.escape(BASE) + r"[\w./-]+", link):
            articoli.append((parsedate_to_datetime(data), titolo, link))
    articoli.sort(reverse=True)
    risultato = []
    for d, titolo, link in articoli[:QUANTI]:
        titolo = re.sub(r"([\\`*_\[\]<>])", r"\\\1", titolo)
        risultato.append(f"- [{titolo}]({link}), {d.day} {MESI[d.month - 1]} {d.year}")
    return risultato


def main():
    elenco = righe(leggi_feed())
    if not elenco:
        sys.exit("Nessun articolo nel feed: README non modificato.")
    testo = README.read_text(encoding="utf-8")
    if testo.count(INIZIO) != 1 or testo.count(FINE) != 1:
        sys.exit("Segnaposto degli articoli mancanti nel README.")
    prima, resto = testo.split(INIZIO)
    _, dopo = resto.split(FINE)
    README.write_text(prima + INIZIO + "\n" + "\n".join(elenco) + "\n" + FINE + dopo, encoding="utf-8")


if __name__ == "__main__":
    main()
