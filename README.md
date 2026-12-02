# DocuSeal React Native Example

This example app shows a convenient way to embed [DocuSeal](https://www.docuseal.com) into React Native apps. Sign documents directly in your mobile app.

The `<docuseal-form>` web component is rendered inside `react-native-webview`, and its `load`, `completed` and `declined` events are passed to React Native. The whole integration is in [components/SignForm.tsx](components/SignForm.tsx).

The app is built with Expo, but the integration does not depend on it: `components/SignForm.tsx` works the same way in a React Native CLI project with `react-native-webview` installed.

## Installation

```bash
yarn install
```

Run in Expo Go, the iOS simulator or the Android emulator:

```bash
yarn start
yarn ios
yarn android
```

## Configuration

Set the signing form URL in `components/Home.tsx`. For EU Cloud and On-Premises load `form.js` from the matching host and add the `data-host` attribute in `components/SignForm.tsx`:

| Environment | Signing form URL | Script | `data-host` |
|---|---|---|---|
| Global | `https://docuseal.com/d/{slug}` | `https://cdn.docuseal.com/js/form.js` | not needed |
| EU | `https://docuseal.eu/d/{slug}` | `https://cdn.docuseal.eu/js/form.js` | `cdn.docuseal.eu` |
| On-Premises | `https://docuseal.yourdomain.com/d/{slug}` | `https://docuseal.yourdomain.com/js/form.js` | `docuseal.yourdomain.com` |

See the [documentation](https://www.docuseal.com/docs/embedded/form) for all `<docuseal-form>` attributes and events.

# License

MIT
