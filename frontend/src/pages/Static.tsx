export function About() {
  return (<article className="prose max-w-3xl space-y-3"><h1 className="font-cinzel text-2xl text-maroon">About</h1>
    <p>Positions are computed with the Swiss Ephemeris using the sidereal zodiac and Lahiri (Chitra Paksha) ayanamsa. Local birth time is converted to UTC using historical timezone data. The Vedic day starts at local sunrise.</p>
    <p>Nakshatra, Gana, Nadi, Yoni, numerology and naming content are traditional cultural information, not scientifically proven predictions. Name meanings and Sanskrit texts show a verification status; items marked “unverified” should be checked with a scholar or priest before ceremonial use.</p>
    <p>Not implemented in this version: East Indian chart layout, Adhika/Kshaya masa, and verified deity artwork. See docs/LIMITATIONS.md.</p></article>);
}
export function Privacy() {
  return (<article className="max-w-3xl space-y-3"><h1 className="font-cinzel text-2xl text-maroon">Privacy</h1>
    <p>No account is needed. By default your birth details are used only to compute your report and are not stored. If you tick “Save a link to this report”, the calculated report is stored in our database and you receive a private delete key; use it on the report page to delete the data at any time.</p>
    <p>Place search sends your typed place name to OpenStreetMap Nominatim through our server. We do not use analytics or advertising trackers. Favorite names are kept only in your own browser.</p></article>);
}
