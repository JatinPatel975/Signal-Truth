First save this whole message as SignalTruth_Build_Prompt.md. Then make a plan and build only step 1 (zones and map). Stop and tell me how to test it.

PROJECT: SignalTruth, a complete working campus connectivity heatmap website (not a mockup). Students voluntarily submit network readings for a campus zone; the site shows where connectivity is stronger or weaker.

STACK: HTML, CSS, vanilla JavaScript, no build step. Firebase Firestore + Anonymous Auth (free plan). Clickable labelled SVG campus map. Host on GitHub Pages with relative paths. Firebase config and zone list in config.js.

ZONES: Library, Canteen, Lab Block, Academic Block, Hostel.

PAGES: Home, Heatmap, Submit Reading, Zone Details, Report Issue, About (method, privacy, limitations).

FORM: zone, download Mbps (0-2000), latency ms (1-5000), network type (Wi-Fi/Mobile data/Unknown), consent checkbox, server timestamp, 5 minute cooldown. No GPS, name, email or phone.

DATA: firestore.rules must validate types and ranges, allow create and read only. Per zone show median, min-max, sample count, last updated. Reliability = % of readings with download >= 5 Mbps and latency <= 150 ms; show "Not enough data" below 5 readings. Mark unusual readings. Filters: metric, time range (24h/7d/30d/all), network type. Live updates.

HONESTY: no fake live data, helpful empty states. Sample data only with ?sample=1, with a visible SAMPLE DATA banner, never saved to the database.

DESIGN: mobile first, dark navy and blue, accessible, do not rely on colour alone, loading and error states, escape user text.

ORDER: 1 zones and map, 2 form, 3 storage, 4 aggregation, 5 heatmap and details, 6 filters, 7 issue reports, 8 polish and README with Firebase and deployment steps. Build one step at a time. No TODOs or placeholder features.
