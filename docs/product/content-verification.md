# Content verification matrix

Feature content should record a stable ID, provenance, verification date, owner approval, effective window when relevant and explicit enabled/disabled status. Publication requires all applicable evidence and an active window. Clearly labeled development fixtures exercise valid and invalid states through the same eligibility checks. See HB-PROD-04 and HB-CONV-02–06.

| Content | Evidence required from owner | Prototype behavior while unresolved |
| --- | --- | --- |
| Signature and menu media | Correct dish and variant mapping, image origin, usage rights, accurate portrayal and owner approval | Label stock as editorial. Show a deliberate placeholder if the match is uncertain. Avoid bestseller or portion claims. |
| Recipe, spice, allergens and dietary labels | Reviewed ingredients and preparation, cross-contact scope per product/variant, current approval | Keep editorial claims as draft. Withhold unverified spice/dietary badges and avoid assurances for allergies. |
| Kitchen story, sourcing, preparation and hygiene | Actual location/process images with usage permissions, owner-approved story and support for each claim | Use factual brand and preview context only. Omit unverified imagery and operational claims. |
| Packaging | Genuine packaging photos and support for each material, heat or spill claim | Omit unverified photos and claims. Do not infer sustainability. |
| Hours, pickup address, fees/minimum, capacity, scheduling and service zones | Owner confirmation, date, service terms and current coverage | Show planned zones only with explicit pending confirmation. Keep FAQ answers consistent. |
| Contact, Wolt and social links | Confirmed business-owned destinations and permission for relevant media | Omit empty links and label unresolved practical details where needed. |
| Launch offer | Approved terms, dates, eligibility, display copy and CTA wording | Disabled by default. Display only after approval. No redemption or checkout calculation exists in the pre-launch page. |
| Reviews, rating and social proof | Genuine attributable source, permission, date and verifiable aggregate basis if used | Disabled by default. No synthetic public quotes, ratings or social counts. |

Requested owner inputs for later phases: actual product and kitchen imagery, photography permissions, packaging evidence, brand story, recipe and allergen review, confirmed service details and any optional offer or review evidence. Unknowns use the matrix fallbacks, so they do not prevent an internal prototype review.

## Waitlist prototype

The form may validate a syntactically valid email address in the browser. Until an authorized service is configured, its adapter must not save or transmit the address. It must not claim a signup was recorded or accepted. The email input is cleared after the prototype response.
