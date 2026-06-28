import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import React from 'react';

const RouteDetailsScreen = ({ route }: any) => {
  const { routeData } = route.params;

  return (
    <ScrollView
      style={styles.container}
      bounces={false}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: routeData?.routeImage }}
          style={styles.routeImage}
        />
        <View style={styles.difficultyTag}>
          <Text style={styles.difficultyText}>⚡ {routeData?.difficulty}</Text>
        </View>
      </View>

      <View style={styles.contentWrapper}>
        <Text style={styles.routeName}>{routeData?.name}</Text>
        <Text style={styles.shortDescription}>
          {routeData?.shortDescription}
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>📍</Text>
            <View>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>{routeData?.distance}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statIcon}>⏱️</Text>
            <View>
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{routeData?.estimatedTime}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🗺️ Key Checkpoints</Text>
          <View style={styles.pointsContainer}>
            {routeData?.keyPoints?.map((point: string, index: number) => (
              <View key={index} style={styles.pointBadge}>
                <Text style={styles.pointText}>{point}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🛣️ Road Condition</Text>
          <Text style={styles.infoText}>{routeData?.roadCondition}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🕒 Best Time to Ride</Text>
          <Text style={styles.infoText}>{routeData?.bestTime}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🚦 Traffic Volume</Text>
          <Text style={styles.infoText}>{routeData?.trafficLevel}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Full Description</Text>
          <Text style={styles.longDescription}>
            {routeData?.longDescription}
          </Text>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Pro Tips for Cyclists</Text>
          <Text style={styles.tipsText}>{routeData?.cyclistTips}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    width: '100%',
    height: 280,
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  routeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  difficultyTag: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    elevation: 4,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  contentWrapper: {
    padding: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -30,
    backgroundColor: '#FFFFFF',
    paddingBottom: 40,
  },
  routeName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 32,
  },
  shortDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIcon: {
    fontSize: 22,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  pointsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pointBadge: {
    backgroundColor: '#EEF2F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  pointText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  longDescription: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
  },
  tipsCard: {
    backgroundColor: '#EFF6FF',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginTop: 8,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 6,
  },
  tipsText: {
    fontSize: 14,
    color: '#1E3A8A',
    lineHeight: 22,
  },
});

export default RouteDetailsScreen;
