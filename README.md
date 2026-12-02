This React Native application showcases a seamless integration of the DocuSeal document signing form into any React Native application.

DocuSeal has no native mobile SDK, so the `<docuseal-form>` web component is rendered inside `react-native-webview`. Its `load`, `completed` and `declined` events are passed to React Native with `window.ReactNativeWebView.postMessage`. The whole integration is in `components/SignForm.tsx`.

## Getting Started

Install dependencies:

```bash
yarn install
```

Run in the iOS simulator or the Android emulator:

```bash
yarn ios
yarn android
```

## Configuration

Set the signing form URL and the signer email in `components/Home.tsx`. The script URL and `data-host` in `components/SignForm.tsx` depend on the environment:

| Environment | Signing form URL | Script | `data-host` |
|---|---|---|---|
| Global | `https://docuseal.com/d/{slug}` | `https://cdn.docuseal.com/js/form.js` | not needed |
| EU | `https://docuseal.eu/d/{slug}` | `https://cdn.docuseal.eu/js/form.js` | `cdn.docuseal.eu` |
| On-Premises | `https://docuseal.yourdomain.com/d/{slug}` | `https://docuseal.yourdomain.com/js/form.js` | `docuseal.yourdomain.com` |

See the [documentation](https://www.docuseal.com/docs) for all `<docuseal-form>` attributes and events.
