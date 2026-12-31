# Pre-launch visitor journeys

| Visitor path | Expected behavior | Requirements |
|---|---|---|
| First visit → Join the Waitlist or Explore Menu | The first goes to the prototype form; the second opens the full menu. Both work with native scrolling and without WebGL. | HB-PROD-03, HB-CONV-01 |
| Signature → matching catalog entry | Resolve the product and price from the canonical catalog, select the matching menu entry and show its options. No Add to Bag control is exposed. | HB-CONV-02, HB-MENU-03 |
| Menu filter → product preview | Keep category selection and product preview understandable by keyboard, touch and responsive layout. Show a deliberate placeholder if the product lacks an eligible photo. | HB-MENU-01–04 |
| Mobile dock → waitlist | The persistent CTA reaches the waitlist section. It yields while a form or theme control is focused and does not cover FAQ focus. | HB-CONV-07 |
| FAQ → service context | Native disclosures cover opening, planned delivery/pickup, allergen uncertainty and the current no-order website scope. Unknown details remain pending. | HB-CONV-04–06 |
| Waitlist form submit | Native email validation runs locally. The default adapter saves and sends nothing, clears the field and explicitly says signup was not recorded. | HB-CONV-08 |
| Reload with a saved legacy cart | The pre-launch page leaves the saved bag record unchanged. Cart migrations remain covered by unit tests for future activation. | HB-CART-03 |

## Local verification only

P2 records user journeys as automated observations. It installs no analytics, sends no production events, stores no email address and measures no conversion rate or uplift.
