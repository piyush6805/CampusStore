import { StatusBar } from 'expo-status-bar';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  SafeAreaView,
} from 'react-native';

const colors = {
  ink: '#172B25',
  muted: '#61716A',
  forest: '#194B3C',
  leaf: '#C8E5B2',
  paper: '#F6F5EF',
  white: '#FFFFFF',
  line: '#E5E8E0',
  accent: '#F1C96B',
};

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <View style={styles.topRow}>
            <View style={styles.brandLockup}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>C</Text>
              </View>
              <Text style={styles.brandName}>CampusStore</Text>
            </View>
            <View style={styles.openBadge}>
              <View style={styles.openDot} />
              <Text style={styles.openText}>CAMPUS PICKS</Text>
            </View>
          </View>

          <Text style={styles.eyebrow}>A LITTLE HELP FOR THE BIG DAYS</Text>
          <Text style={styles.headline}>Ready for your{ '\n' }next class?</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationPin}>⌖</Text>
            <Text style={styles.locationText}>Your campus, all in one place</Text>
          </View>
          <View style={styles.heroOrb} />
          <View style={styles.heroAccent} />
        </View>

        <View style={styles.searchCard}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Find notebooks, snacks, and more"
            placeholderTextColor="#829089"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTopline}>
            <Text style={styles.sectionEyebrow}>YOUR EVERYDAY SHORTCUT</Text>
            <Text style={styles.sectionNumber}>01 / 04</Text>
          </View>
          <Text style={styles.sectionTitle}>Shop by category</Text>
          <Text style={styles.sectionDescription}>
            The little things that make campus life run smoothly.
          </Text>

          <View style={styles.categoryPreview}>
            <View style={styles.previewDot} />
            <Text style={styles.previewText}>Stationery</Text>
            <Text style={styles.previewDivider}>·</Text>
            <Text style={styles.previewText}>Snacks</Text>
            <Text style={styles.previewDivider}>·</Text>
            <Text style={styles.previewText}>Study gear</Text>
          </View>

          <View style={styles.noteCard}>
            <View style={styles.noteIconWrap}>
              <Text style={styles.noteIcon}>✳</Text>
            </View>
            <View style={styles.noteCopy}>
              <Text style={styles.noteTitle}>Made for campus days</Text>
              <Text style={styles.noteDescription}>
                Useful essentials, picked with student life in mind.
              </Text>
            </View>
            <Text style={styles.noteArrow}>↗</Text>
          </View>
        </View>

        <Text style={styles.footer}>GOOD DAYS START WITH THE RIGHT THINGS.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 28,
  },
  hero: {
    minHeight: 268,
    overflow: 'hidden',
    backgroundColor: colors.forest,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.leaf,
  },
  brandMarkText: {
    color: colors.forest,
    fontSize: 18,
    fontWeight: '800',
  },
  brandName: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  openBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  openDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  openText: {
    color: '#E5EDDF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  eyebrow: {
    marginTop: 36,
    color: colors.leaf,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  headline: {
    marginTop: 8,
    color: colors.white,
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 41,
    letterSpacing: -1.2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
  },
  locationPin: {
    color: colors.accent,
    fontSize: 18,
    lineHeight: 20,
  },
  locationText: {
    color: '#D6E2D8',
    fontSize: 13,
  },
  heroOrb: {
    position: 'absolute',
    right: -45,
    bottom: -96,
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: 'rgba(200,229,178,0.17)',
  },
  heroAccent: {
    position: 'absolute',
    right: 39,
    bottom: -60,
    width: 126,
    height: 126,
    borderRadius: 63,
    backgroundColor: 'rgba(200,229,178,0.08)',
  },
  searchCard: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 20,
    marginTop: -22,
    paddingHorizontal: 17,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#182B23',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  searchIcon: {
    color: colors.forest,
    fontSize: 25,
    lineHeight: 28,
  },
  searchInput: {
    flex: 1,
    minHeight: 54,
    color: colors.ink,
    fontSize: 13,
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  sectionTopline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionEyebrow: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  sectionNumber: {
    color: '#8B9790',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.7,
  },
  sectionTitle: {
    marginTop: 7,
    color: colors.ink,
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: -0.7,
  },
  sectionDescription: {
    maxWidth: 290,
    marginTop: 6,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  categoryPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: '#EDEFE7',
  },
  previewDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#6D9C68',
  },
  previewText: {
    color: '#46564D',
    fontSize: 11,
    fontWeight: '600',
  },
  previewDivider: {
    color: '#9BA79E',
    fontSize: 14,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    padding: 14,
    borderRadius: 15,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
  },
  noteIconWrap: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#F6F0DD',
  },
  noteIcon: {
    color: '#A37C26',
    fontSize: 20,
  },
  noteCopy: {
    flex: 1,
  },
  noteTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  noteDescription: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  noteArrow: {
    color: colors.forest,
    fontSize: 17,
    fontWeight: '600',
  },
  footer: {
    marginHorizontal: 24,
    marginTop: 26,
    color: '#8B9790',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.1,
    textAlign: 'center',
  },
});
