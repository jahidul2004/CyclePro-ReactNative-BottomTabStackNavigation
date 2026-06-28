import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';

const SettingsScreen = () => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationServices, setLocationServices] = useState(true);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.headerSection}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>
          Manage your app preferences and configurations
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconWrapper, { backgroundColor: '#EEF2F6' }]}
              >
                <Text style={styles.settingIcon}>🔔</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDesc}>
                  Get alerts for rides and updates
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#CBD5E1', true: '#C7D2FE' }}
              thumbColor={pushNotifications ? '#6366F1' : '#F1F5F9'}
              onValueChange={setPushNotifications}
              value={pushNotifications}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconWrapper, { backgroundColor: '#F1F5F9' }]}
              >
                <Text style={styles.settingIcon}>🌙</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDesc}>
                  Toggle dark theme interface
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#CBD5E1', true: '#C7D2FE' }}
              thumbColor={darkMode ? '#6366F1' : '#F1F5F9'}
              onValueChange={setDarkMode}
              value={darkMode}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy & Security</Text>

        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconWrapper, { backgroundColor: '#E0F2FE' }]}
              >
                <Text style={styles.settingIcon}>📍</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Location Services</Text>
                <Text style={styles.settingDesc}>
                  Track route coordinates accurately
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#CBD5E1', true: '#C7D2FE' }}
              thumbColor={locationServices ? '#6366F1' : '#F1F5F9'}
              onValueChange={setLocationServices}
              value={locationServices}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>

        <View style={styles.card}>
          <TouchableOpacity style={styles.actionItem} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconWrapper, { backgroundColor: '#F0FDF4' }]}
              >
                <Text style={styles.settingIcon}>❓</Text>
              </View>
              <Text style={styles.actionLabel}>Help & Feedback</Text>
            </View>
            <Text style={styles.arrowIcon}>➔</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.actionItem} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconWrapper, { backgroundColor: '#FEF2F2' }]}
              >
                <Text style={styles.settingIcon}>📜</Text>
              </View>
              <Text style={styles.actionLabel}>Terms & Privacy Policy</Text>
            </View>
            <Text style={styles.arrowIcon}>➔</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  headerSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 18,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  settingDesc: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
    fontWeight: '500',
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  arrowIcon: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  footer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 40,
  },
  versionText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
});

export default SettingsScreen;
