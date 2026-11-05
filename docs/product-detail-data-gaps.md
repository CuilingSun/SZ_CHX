# Product detail data to confirm

Internal notes for the U-Cups and TC Oil Seals pilot pages. Do not publish the values below as CHX-wide specifications without matching them to an offered part number and supplier document.

## Source material reviewed

- `src/product_pdfs/UN.pdf`: an SCS-branded UN hydraulic seal reference with a profile and installation drawing, PU information for its illustrated UN profile, and `d`, `D`, `t/h`, `H` size-table columns. It also contains supplier-specific operating figures. Those figures are not applied to the entire U-Cups category on the website.
- `src/product_pdfs/骨架油封.pdf`: TC and other oil-seal cross-sections plus TC size codes. The reviewed pages do not establish one compound, temperature range, or permissible shaft speed for all TC entries.
- Existing product photos and the previous text in `src/pug/product-u-cups.pug` and `src/pug/product-tc-oil-seals.pug`.

## U-Cups

- Confirm which UN or other U-Cup profiles CHX currently supplies and whether the SCS reference applies to each offered item.
- Provide a part-number-to-material list, including any available compounds, hardness and support elements.
- Provide approved pressure, temperature and speed limits for each profile/material combination.
- Confirm groove dimensions, tolerances and installation guidance for quoted sizes.
- Confirm stocked sizes, order quantity and lead time if these should appear on the site.

## TC Oil Seals

- Confirm the TC variants offered, including primary/dust lip, spring and metal-case construction by part number.
- Provide available elastomer, case and spring materials by part number.
- Provide approved temperature and shaft-speed limits for each material and size.
- Confirm shaft/housing fit tolerances and any installation guidance that can be published.
- Confirm stocked `inner diameter × outer diameter × width` combinations, order quantity and lead time if these should appear on the site.

## Inquiry handoff

The contact form in `src/pug/includes/sections/contact.pug` is currently commented out. The pilot pages pass the product name in the Contact URL. A future RFQ form should read the `product` query parameter and carry it into the inquiry.
