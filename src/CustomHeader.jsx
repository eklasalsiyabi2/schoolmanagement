import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function CustomHeader({ navigation, rightComponent }) {
  const canGoBack = navigation && navigation.canGoBack && navigation.canGoBack();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {canGoBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Image source={require('./backicons.png')} style={styles.icon} />
          </TouchableOpacity>
        ) : <View style={{ width: 40 }} />}
      </View>

      <View style={styles.right}>
        {rightComponent ? rightComponent : <View style={{ width: 40 }} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  iconButton: {
    padding: 6,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
