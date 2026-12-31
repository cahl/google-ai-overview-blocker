# Google AI Overview Blocker

A small Firefox extension that automatically appends Google's `-ai` search exclusion to searches on supported Google Search domains.

It aims to reduce the appearance of AI Overviews. It does not remove page content or guarantee that Google will hide every AI-generated feature.

## How it works

- Watches only top-level HTTP(S) navigations to explicitly permitted Google domains.
- Modifies only `/search` URLs with a non-empty `q` parameter.
- Appends `-ai` unless it is already present.
- Leaves other websites and non-search Google pages unchanged.

## Installation

### Temporary development installation

1. Download and extract the ZIP from a GitHub Release.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Choose **Load Temporary Add-on…**.
4. Select the extracted `manifest.json`.

Temporary add-ons are removed when Firefox closes. Permanent distribution will use Mozilla Add-ons signing.

## Permissions and privacy

The extension requests only `webRequest`, `webRequestBlocking`, and host access to the explicit Google domains listed in `manifest.json`. It does **not** request access to all websites. Its request listener is restricted to those Google host patterns and top-level navigations; a hostname allowlist in the code adds another check.

There is no analytics, telemetry, advertising, account access, or external service. Search URLs are processed locally by Firefox.

## Supported Google domains

The permitted domain list is explicit in `manifest.json`. New or uncommon Google domains may not be covered yet. Please open an issue with the missing domain; the permission list and code allowlist must be updated together.

## Development

Requires Node.js 20 or newer.

```sh
npm test
```

## License

MIT. See [LICENSE](LICENSE).
