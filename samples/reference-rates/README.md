# Euro reference rates

A side bar tab with the euro reference rates the European Central Bank published last.

- Extension point: panel (side)
- Permissions: `network` data-api.ecb.europa.eu ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Calls the one host its manifest lists. The sandbox sends `Origin: null`, so a service you call has to allow any origin (CORS).

**Try it:** Open the **Euro rates** tab in the side bar.
