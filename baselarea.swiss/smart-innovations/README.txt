Smart Innovations site (Basel Area theme layout)
================================================

Open: index.html in this folder.

Logos (your uploads, copied here):
  assets/brand/logo-updated.png   — square / mark (narrow header, favicon, mobile menu, footer)
  assets/brand/logo-updated-1.png — horizontal wordmark (desktop header)

Source files in project root: logo-updated.png, logo-updated-1.png — re-copy into assets/brand/ after edits.

Brand colours in custom.css are sampled from those logos (teal #0c848c, forest #1c543c, navy #043454, mint accents). Header uses a soft canvas (#f7faf9) so transparent PNGs blend with the bar.

This build loads the offline Adaptable theme from the parent mirror:
  ../wp-content/themes/adaptable/assets/dist/app.css?...
  ../wp-content/themes/adaptable/assets/dist/index.js?...
  ../wp-includes/js/jquery/jquery.min.js?...

Tip: If styles/scripts fail when double-clicking files in the browser (because of ? in filenames), serve the baselarea.swiss folder with any static server, for example:

  cd "/path/to/SmartInnovations/baselarea.swiss"
  python3 -m http.server 8080

Then open http://localhost:8080/smart-innovations/

Stock photos on the home page use Unsplash and require network. PDF extracts remain under assets/brand/ for reference.
