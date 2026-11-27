# Product session policy

At each fresh MCP initialization, the server sends the complete skill from `skills/forme-product-images/SKILL.md` in the standard `instructions` field. No guide tool or resource read is needed. The build generates `src/shared/product-session-skill.ts` from that source so the Node and Cloudflare servers deliver identical instructions.

The policy requires clients to ground all product claims in FORME tool results. Missing details must be retrieved or stated as unavailable. Product images must never be displayed, generated, embedded or attached in agent responses. Instead, clients present a normal clickable text link using the exact URL returned for that product, such as `[View Arc Task Lamp photo](returned-image-url)`.

Discovery and wishlist summaries include `image`; inspection includes `images`. Cart and order lines include `image`. These are absolute URLs to the same files used by the storefront. Product results contain JSON text and structured data only. They contain no image blocks, resource links, encoded image bytes, hash manifests or image-mode flags.

The website continues displaying ordinary product photos from `public/images/`, hosted as Cloudflare Static Assets. Previous hashing, download verification, MCP photo resources and on-demand display-guide mechanisms have been removed. Existing order photos are normalized to catalog URLs when returned, so retired photo paths do not break order history.

A client must establish a fresh MCP connection to receive updated initialization instructions. Hosts control whether they pass server instructions to the model and how links are rendered; the server sends the policy but cannot forcibly activate a host-specific skill mechanism.
