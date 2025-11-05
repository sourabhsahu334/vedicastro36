import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Simple theme (white + #10b981)
const colors = {
  white: '#ffffff',
  primary: '#10b981',
  primaryLight: '#d1fae5',
  secondary: '#0ea371',
  textPrimary: '#0f172a',
  textSecondary: '#475569',
  divider: '#E5E7EB',
};

const HEADER_TOP_PADDING = Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 5 : 10;

/**
 * Props:
 * - user?: { name?: string; mobile?: string }
 * - title?: string
 * - onPressNotifications?: () => void
 * - onPressEmergency?: () => void
 * - storageKey?: string   // default: 'user'
 */
const AppHeader = ({ user, title, onPressNotifications, onPressEmergency, storageKey = 'user' }) => {
  const [storedUser, setStoredUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from AsyncStorage (JSON with { name, mobile } ideally)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (mounted && raw) {
          try {
            const parsed = JSON.parse(raw);
            setStoredUser(parsed);
          } catch {
            // If someone stored plain string (mobile) — handle gracefully
            setStoredUser({ name: 'User', mobile: raw });
          }
        }
      } catch (e) {
        // ignore read errors gracefully
      } finally {
        mounted && setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [storageKey]);

  const effectiveUser = useMemo(() => user || storedUser || {}, [user, storedUser]);
  const initial = (effectiveUser?.name || 'U').slice(0, 1).toUpperCase();

  return (
    <View style={styles.header}>
      <View style={styles.leftCol}>
        <View style={styles.topRow}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName} numberOfLines={1}>
              {effectiveUser?.name || 'User'}
            </Text>
            {/* Show Mobile instead of House */}
            {loading ? (
              <View style={{ height: 16, justifyContent: 'center' }}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : effectiveUser?.mobile ? (
              <Text style={styles.userMeta} numberOfLines={1}>
                Mobile: {effectiveUser.mobile}
              </Text>
            ) : null}
          </View>
        </View>

        {title ? <Text style={styles.title} numberOfLines={1}>{title}</Text> : null}
      </View>

      <View style={styles.rightRow}>
        {typeof onPressNotifications === 'function' && (
          <TouchableOpacity style={styles.iconBtn} onPress={onPressNotifications} activeOpacity={0.8}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        )}
        {typeof onPressEmergency === 'function' && (
          <TouchableOpacity style={[styles.iconBtn, styles.emergencyBtn]} onPress={onPressEmergency} activeOpacity={0.85}>
            <Text style={styles.emergencyIcon}>SOS</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.white,
    paddingTop: HEADER_TOP_PADDING,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 8,
    zIndex: 10,
  },
  leftCol: { flex: 1, paddingRight: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  rightRow: { flexDirection: 'row', alignItems: 'center' },

  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.secondary,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: { color: colors.white, fontWeight: '900' },

  userName: { color: colors.textPrimary, fontWeight: '800', fontSize: 16 },
  userMeta: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },

  title: { marginTop: 4, color: colors.textPrimary, fontWeight: '700' },

  iconBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    marginLeft: 8,
  },
  emergencyBtn: { backgroundColor: colors.primary },
  emergencyIcon: { fontSize: 14, color: colors.white, fontWeight: '900' },
  bellIcon: { fontSize: 18, color: colors.primary },
});

export default AppHeader;
