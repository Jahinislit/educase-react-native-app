import React from 'react';
import {View, Text, Button, StyleSheet, ActivityIndicator} from 'react-native';

export const LoadingView = () => (
  <View style={styles.center}>
    <ActivityIndicator size="large" />
  </View>
);

export const ErrorView = ({message, onRetry}: any) => (
  <View style={styles.center}>
    <Text style={styles.text}>{message}</Text>
    <Button title="Retry" onPress={onRetry} />
  </View>
);

export const EmptyView = ({message}: any) => (
  <View style={styles.center}>
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginBottom: 10,
  },
});