import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../App';

// EU Cloud: load https://cdn.docuseal.eu/js/form.js and add data-host="cdn.docuseal.eu".
// On-Premises: load https://your-host/js/form.js and add data-host="your-host".
export default function SignForm({ navigation, route }: StackScreenProps<RootStackParamList, 'SignForm'>) {
	const { src, email } = route.params;
	const [loading, setLoading] = useState(true);

	const html = `
		<!DOCTYPE html>
		<html>
			<head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<script src="https://cdn.docuseal.com/js/form.js"></script>
			</head>
			<body style="margin: 0">
				<docuseal-form
					id="docusealForm"
					style="height: 100vh"
					data-src="${src}"
					data-email="${email}"
					data-with-decline="true"
				></docuseal-form>
				<script>
					['load', 'completed', 'declined'].forEach((type) => {
						window.docusealForm.addEventListener(type, (e) => {
							window.ReactNativeWebView.postMessage(JSON.stringify({ type, detail: e.detail }))
						})
					})
				</script>
			</body>
		</html>
	`;

	return (
		<View style={{ flex: 1 }}>
			<WebView
				source={{ html }}
				onMessage={(event) => {
					const { type, detail } = JSON.parse(event.nativeEvent.data);

					console.log(type, detail);

					if (type === 'load') setLoading(false);
					if (type === 'completed') navigation.popTo('Home', { status: 'Document signed' });
					if (type === 'declined') navigation.popTo('Home', { status: 'Signing declined' });
				}}
			/>
			{loading && <ActivityIndicator size="large" style={StyleSheet.absoluteFill} />}
		</View>
	);
}
