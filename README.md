# Google AI Overview Blocker

A lightweight Firefox extension that automatically appends `-ai` to Google Search queries.

The goal is to reduce the appearance of Google's AI Overviews by applying Google's `-ai` search operator automatically, without changing the query you type or requiring a manual suffix.

## How it works

When you navigate to a Google Search results page, the extension:

1. Checks that the request is a top-level search navigation on a Google search domain.
2. Reads the `q` search parameter.
3. Appends `-ai` unless the query already ends with it.
4. Leaves all other requests and sites untouched.

The extension does not block or remove page content. It modifies the search query sent to Google.

## Installation

The extension is currently distributed as an unsigned development build for testing.

1. Download the latest ZIP from the project's releases.
2. Extract the archive.
3. In Firefox, open `about:debugging#/runtime/this-firefox`.
4. Select **Load Temporary Add-on…** and choose the extension's `manifest.json`.

A temporary add-on is removed when Firefox restarts. A permanently installed build will be provided through Mozilla Add-ons once the project is ready for publication.

## Privacy

The extension has no analytics, telemetry, advertising, or external services. It only inspects Google search-navigation URLs so it can apply the query suffix.

## Compatibility

Firefox. The extension is designed to work across Google's country-code search domains as well as `google.com`.

## Development

The source code and issue tracker are available in this repository. Contributions and bug reports are welcome.

## License

MIT. See [LICENSE](LICENSE).
