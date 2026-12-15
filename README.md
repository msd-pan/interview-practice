# Shipment selection · Nuxt practice

A small Nuxt 3 and TypeScript exercise in passing selected IDs from a Vue form to a Nitro handler. The shipment list is fictional. It resets when you reload the page.

## Try the flow

Run `npm ci` followed by `npm run dev` and open the Nuxt development URL (configured port 6547). Select two shipments, click **出库**, and check that those rows disappear. Reload to restore the four example rows.

1. The [page](pages/index.vue) keeps selected IDs separate from the displayed shipments.
2. The [API client](api/shipments.ts) reads the list and sends the selected IDs.
3. The [GET handler](server/api/shipments/shipments.get.ts) returns fixture data. The [POST handler](server/api/shipments/shipments.post.ts) validates the selection and acknowledges the distinct IDs. It does not write to a database.

The storage routes include notes and empty files. The list, merchandise and task pages are separate practice drafts. The external handler is outside this mock flow.

With Node.js 24 you can run the fixture tests independently using `node --test tests/shipments.test.mjs`.
