import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function Home() {
  const webviewRef = useRef<any>(null);
  const [hasError, setHasError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (Platform.OS === 'android') {
      StatusBar.setTranslucent(false);
      StatusBar.setBackgroundColor('#f5f5ea');
    }

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (webviewRef.current) {
          webviewRef.current.goBack();
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, []);

  const reloadWebView = () => {
    setHasError(false);
    setLoading(true);
    webviewRef.current?.reload();
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5ea' }}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <View style={{ flex: 1 }}>
            {hasError ? (
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 18, marginBottom: 10 }}>
                  Network Problem 😕
                </Text>
                <TouchableOpacity
                  onPress={reloadWebView}
                  style={{
                    backgroundColor: '#007bff',
                    padding: 10,
                    borderRadius: 8,
                  }}
                >
                  <Text style={{ color: '#fff' }}>Retry</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <WebView
                  ref={webviewRef}
                  source={{ uri: 'https://onlinerentagreement.lawatease.com?source=app&app_version=1' }}
                  javaScriptEnabled
                  domStorageEnabled
                  onError={() => setHasError(true)}
                  onHttpError={() => setHasError(true)}
                  onLoadStart={() => setLoading(true)}
                  onLoadProgress={({ nativeEvent }) => {
                    if (nativeEvent.progress > 0.1) {
                      setLoading(false);
                    }
                  }}
                />

                {loading && (
                  <View
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    <ActivityIndicator size="large" color="#007bff" />
                    <Text>Loading...</Text>
                  </View>
                )}
              </>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}