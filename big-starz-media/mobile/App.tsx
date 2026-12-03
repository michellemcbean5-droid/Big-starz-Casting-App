// BIG STARZ MEDIA — full app scaffold (Expo / React Native)
// Design language from Michelle's references: neon night-city, purple/pink/cyan/gold,
// "DREAM PERFORM SHINE REPEAT", "YOUR MOMENT IS NOW".
// Tabs: Feed / Create / Live / Earn / Profile (per reference screenshots).
//
// Setup:  npx create-expo-app@latest big-starz --template blank-typescript
//         cd big-starz && npm install expo-linear-gradient @expo/vector-icons
//         replace App.tsx with this file; copy src/ from the repo.

import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, StyleSheet, ScrollView,
  TouchableOpacity, FlatList, Modal, StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SLOGANS, TABS, type Tab } from "./src/theme";
import {
  evaluateGeneration, computePayout, affiliateCommission,
  canAccessEarningsDashboard, rankFeed, type Artist, type FeedItem, type Tier,
} from "./src/logic";

// ---------------------------------------------------------------- mock data
const ARTISTS: Artist[] = [
  { id: "a1", name: "MC Nova", genre: "Hip-Hop", pricePerUse: 25, enrolled: true, scopeExclusions: ["political", "explicit"] },
  { id: "a2", name: "Luxe Ray", genre: "R&B", pricePerUse: 40, enrolled: true, scopeExclusions: ["explicit"] },
  { id: "a3", name: "Trap Soprano", genre: "Trap Soul", pricePerUse: 30, enrolled: true, scopeExclusions: ["political", "explicit", "violence"] },
];

const FEED: (FeedItem & { title: string; artist: string })[] = [
  { id: "f1", title: "Neon Rooftop Freestyle", artist: "MC Nova", likes: 128400, comments: 2100, ageHours: 2, elite: true },
  { id: "f2", title: "Midnight Studio Session", artist: "Luxe Ray", likes: 45100, comments: 890, ageHours: 5, elite: false },
  { id: "f3", title: "Golden Hour Visualizer", artist: "Trap Soprano", likes: 98700, comments: 1500, ageHours: 26, elite: false },
];

const PARTNERS = [
  { id: "p1", name: "LuxeMode Paris", tag: "LUXURY", tier: "luxury" as const, desc: "Exclusive French couture house. Earn on every sale you drive." },
  { id: "p2", name: "IceBox Jewels", tag: "PREMIUM", tier: "premium" as const, desc: "Iconic diamond jewelry worn by the culture." },
  { id: "p3", name: "StreetKings Threads", tag: "STANDARD", tier: "standard" as const, desc: "Premium streetwear for the next generation." },
];

const CATEGORIES = ["music-video", "visualizer", "promo", "short-vertical"];

export default function App() {
  const [tab, setTab] = useState<Tab>("Feed");
  const [tier] = useState<Tier>("starz-pro");
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("music-video");
  const [artistId, setArtistId] = useState<string | null>(null);
  const [licensedFor, setLicensedFor] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  const artist = ARTISTS.find((a) => a.id === artistId) ?? null;

  function onGenerate() {
    if (!artist) { setStatus("Pick a featured artist first."); return; }
    const decision = evaluateGeneration({
      prompt, category, artist, userLicensed: licensedFor.includes(artist.id),
    });
    if (!decision.allowed) {
      const messages = {
        "no-license": artist.name + "'s likeness needs a paid license. Opening Starz Market...",
        "artist-not-enrolled": artist.name + " isn't enrolled yet.",
        "scope-excluded": artist.name + ' excludes "' + category + '" content. Respect the scope, star.',
        "empty-prompt": "Describe your vision first.",
      } as const;
      setStatus(messages[decision.reason]);
      if (decision.reason === "no-license") setTab("Earn");
      return;
    }
    setStatus("Generating with " + artist.name + " — $" + decision.royalty + " license fee ($" + decision.artistPayout + " to the artist). Backend wiring next.");
  }

  function buyLicense(a: Artist) {
    setLicensedFor((prev) => (prev.includes(a.id) ? prev : [...prev, a.id]));
    setTab("Create");
    setStatus(a.name + " likeness licensed! Royalty recorded on the license ledger.");
  }

  return (
    <LinearGradient colors={["#0a0a12", "#1a1030", "#0a0a12"]} style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <Header tab={tab} />
        {tab === "Feed" && <FeedScreen />}
        {tab === "Create" && (
          <CreateScreen prompt={prompt} setPrompt={setPrompt} category={category}
            setCategory={setCategory} artistId={artistId} setArtistId={setArtistId}
            licensedFor={licensedFor} onGenerate={onGenerate} status={status} />
        )}
        {tab === "Live" && <LiveScreen />}
        {tab === "Earn" && <EarnScreen tier={tier} onBuyLicense={buyLicense} />}
        {tab === "Profile" && <ProfileScreen tier={tier} />}
        <TabBar tab={tab} onChange={setTab} />
      </SafeAreaView>
    </LinearGradient>
  );
}

// ---------------------------------------------------------------- header
function Header({ tab }: { tab: Tab }) {
  const titles: Record<Tab, string> = {
    Feed: "BIG STARZ", Create: "CREATE", Live: "LIVE", Earn: "EARN WITH BIG STARZ", Profile: "BIG STARZ",
  };
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>{titles[tab]}</Text>
      {tab === "Feed" && <Text style={styles.tagline}>{SLOGANS.primary} ✨ {SLOGANS.moment}</Text>}
    </View>
  );
}

// ---------------------------------------------------------------- Feed
function FeedScreen() {
  const ranked = rankFeed(FEED);
  return (
    <FlatList
      data={ranked} keyExtractor={(i) => i.id} contentContainerStyle={styles.body}
      renderItem={({ item }) => (
        <View style={styles.videoCard}>
          <LinearGradient colors={["#6A0DAD", "#FF1493"]} style={styles.thumb}>
            <Ionicons name="play" size={40} color={COLORS.white} />
          </LinearGradient>
          <View style={styles.videoMeta}>
            <Text style={styles.videoTitle}>{item.title}</Text>
            <Text style={styles.videoArtist}>ft. {item.artist} {item.elite && <Text style={styles.eliteTag}>⭐ ELITE</Text>}</Text>
            <Text style={styles.videoStats}>♥ {(item.likes / 1000).toFixed(1)}K · 💬 {(item.comments / 1000).toFixed(1)}K</Text>
          </View>
        </View>
      )}
    />
  );
}

// ---------------------------------------------------------------- Create
function CreateScreen(props: {
  prompt: string; setPrompt: (s: string) => void; category: string; setCategory: (s: string) => void;
  artistId: string | null; setArtistId: (s: string) => void; licensedFor: string[];
  onGenerate: () => void; status: string | null;
}) {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <Text style={styles.label}>Your vision</Text>
      <TextInput style={styles.input}
        placeholder="neon rooftop performance, rain, cinematic slow-mo..."
        placeholderTextColor="#667" value={props.prompt} onChangeText={props.setPrompt} multiline />
      <Text style={styles.label}>Category</Text>
      <View style={styles.chipRow}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity key={c} style={[styles.chip, props.category === c && styles.chipActive]}
            onPress={() => props.setCategory(c)}>
            <Text style={[styles.chipText, props.category === c && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.label}>Featured artist (likeness licensed only ✔)</Text>
      {ARTISTS.map((a) => (
        <TouchableOpacity key={a.id} style={[styles.artistCard, props.artistId === a.id && styles.artistSel]}
          onPress={() => props.setArtistId(a.id)}>
          <View style={styles.avatar}><Ionicons name="person" size={22} color={COLORS.cyan} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.artistName}>{a.name} {props.licensedFor.includes(a.id) && <Text style={styles.verified}>✔ licensed</Text>}</Text>
            <Text style={styles.genre}>{a.genre}</Text>
          </View>
          <Text style={styles.price}>${a.pricePerUse}/use</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.cta} onPress={props.onGenerate}>
        <Text style={styles.ctaText}>⭐ GENERATE VIDEO</Text>
      </TouchableOpacity>
      {props.status && <Text style={styles.status}>{props.status}</Text>}
    </ScrollView>
  );
}

// ---------------------------------------------------------------- Live
function LiveScreen() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <Text style={styles.h2}>Live Casting Portal</Text>
      <Text style={styles.sub}>{SLOGANS.moment} — go live, perform, and let fans cast you in their videos.</Text>
      {[
        { id: "l1", who: "MC Nova", viewers: "12.4K watching" },
        { id: "l2", who: "Luxe Ray", viewers: "8.1K watching" },
        { id: "l3", who: "Trap Soprano", viewers: "5.7K watching" },
      ].map((l) => (
        <View key={l.id} style={styles.artistCard}>
          <View style={[styles.avatar, { backgroundColor: "#3d0066" }]}><Ionicons name="radio" size={22} color={COLORS.pink} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.artistName}>{l.who}</Text>
            <Text style={styles.genre}>{l.viewers}</Text>
          </View>
          <TouchableOpacity style={styles.joinBtn}><Text style={styles.joinText}>JOIN</Text></TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

// ---------------------------------------------------------------- Earn (Starz Market + affiliate)
function EarnScreen({ tier, onBuyLicense }: { tier: Tier; onBuyLicense: (a: Artist) => void }) {
  const elite = canAccessEarningsDashboard(tier);
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <Text style={styles.sub}>Partner with luxury brands. Get paid. 💰</Text>
      <LinearGradient colors={["#6A0DAD", "#FF1493"]} style={styles.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <Text style={styles.bannerTitle}>HIGH FASHION · LUXURY AFFILIATE</Text>
        <Text style={styles.bannerText}>Earn up to 30% commission per sale</Text>
      </LinearGradient>
      <View style={styles.statRow}>
        <Stat big="50+" label="Partners" />
        <Stat big="18%" label="Avg Commission" />
        <Stat big="$2.4M" label="Creator Payouts" />
      </View>
      {!elite && (
        <View style={styles.statCard}>
          <Text style={styles.statBig}>🔒</Text>
          <Text style={styles.sub}>Elite required for the earnings dashboard.</Text>
        </View>
      )}
      <Text style={styles.h2}>Likeness Marketplace</Text>
      {ARTISTS.map((a) => (
        <View key={a.id} style={styles.artistCard}>
          <View style={styles.avatar}><Ionicons name="person" size={22} color={COLORS.cyan} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.artistName}>{a.name}</Text>
            <Text style={styles.genre}>{a.genre} · likeness license</Text>
          </View>
          <TouchableOpacity style={styles.buyBtn} onPress={() => onBuyLicense(a)}>
            <Text style={styles.buyText}>${a.pricePerUse}</Text>
          </TouchableOpacity>
        </View>
      ))}
      <Text style={styles.h2}>Our Partners</Text>
      {PARTNERS.map((p) => (
        <View key={p.id} style={styles.artistCard}>
          <View style={[styles.avatar, { backgroundColor: "#3d0066" }]}><Ionicons name="diamond" size={22} color={COLORS.gold} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.artistName}>{p.name} <Text style={styles.tag}>{p.tag}</Text></Text>
            <Text style={styles.genre}>{p.desc}</Text>
            <Text style={styles.genre}>Commission example: ${affiliateCommission(100, p.tier)} per $100 sale</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statNum}>{big}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ---------------------------------------------------------------- Profile
function ProfileScreen({ tier }: { tier: Tier }) {
  const payout = computePayout(412.75);
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <View style={styles.profileRow}>
        <View style={styles.avatarBig}><Ionicons name="person" size={40} color={COLORS.cyan} /></View>
        <View>
          <Text style={styles.artistName}>Nova Star</Text>
          <Text style={styles.genre}>@novastar</Text>
          <Text style={styles.badge}>{tier === "elite" ? "⭐ ELITE" : "✔ STARZ PRO"}</Text>
        </View>
      </View>
      <View style={styles.statRow}>
        <Stat big="24.8K" label="Followers" />
        <Stat big="342" label="Following" />
        <Stat big="67" label="Videos" />
      </View>
      <LinearGradient colors={["#FF1493", "#8A2BE2"]} style={styles.banner}>
        <Text style={styles.bannerText}>✨ Upgrade to Elite — unlock earnings, unlimited gifts & more</Text>
      </LinearGradient>
      <Text style={styles.h2}>My Likeness Royalties</Text>
      <View style={styles.statCard}>
        <Text style={styles.statBig}>${payout.payout.toFixed(2)}</Text>
        <Text style={styles.sub}>from 37 licensed likeness uses this month</Text>
      </View>
      <TouchableOpacity style={styles.cta}><Text style={styles.ctaText}>Enroll / manage my likeness</Text></TouchableOpacity>
    </ScrollView>
  );
}

// ---------------------------------------------------------------- tab bar
function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  const icons: Record<Tab, keyof typeof Ionicons.glyphs> = {
    Feed: "home", Create: "add-circle", Live: "radio", Earn: "cash", Profile: "person",
  };
  return (
    <View style={styles.tabBar}>
      {TABS.map((t) => (
        <TouchableOpacity key={t} style={styles.tabItem} onPress={() => onChange(t)}>
          <Ionicons name={icons[t]} size={24} color={tab === t ? COLORS.pink : "#667"} />
          <Text style={[styles.tabLabel, tab === t && styles.tabLabelActive]}>{t}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------- styles
const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { alignItems: "center", paddingVertical: 16 },
  logo: { color: COLORS.cyan, fontSize: 26, fontWeight: "900", letterSpacing: 3,
    textShadowColor: COLORS.pink, textShadowRadius: 12 },
  tagline: { color: COLORS.gray, fontSize: 11, marginTop: 4, letterSpacing: 1 },
  body: { padding: 16, paddingBottom: 90 },
  h2: { color: COLORS.white, fontSize: 20, fontWeight: "800", marginTop: 18, marginBottom: 8 },
  sub: { color: COLORS.gray, fontSize: 13, marginBottom: 12, lineHeight: 18 },
  label: { color: COLORS.gray, fontSize: 12, marginBottom: 6, marginTop: 10, letterSpacing: 1 },
  input: { backgroundColor: "#15152a", color: COLORS.white, borderRadius: 12, padding: 14,
    minHeight: 84, borderWidth: 1, borderColor: "#2a2a4a", textAlignVertical: "top" },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: "#15152a",
    borderWidth: 1, borderColor: "#2a2a4a" },
  chipActive: { borderColor: COLORS.cyan, backgroundColor: "#0d2a2a" },
  chipText: { color: COLORS.gray, fontSize: 12 },
  chipTextActive: { color: COLORS.cyan },
  artistCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#15152a",
    borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: "#2a2a4a" },
  artistSel: { borderColor: COLORS.cyan },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#2a2a4a",
    alignItems: "center", justifyContent: "center", marginRight: 10 },
  avatarBig: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#2a2a4a",
    alignItems: "center", justifyContent: "center", marginRight: 12 },
  artistName: { color: COLORS.white, fontWeight: "800", fontSize: 15 },
  verified: { color: "#4ade80", fontSize: 11 },
  genre: { color: COLORS.gray, fontSize: 12, marginTop: 2 },
  price: { color: COLORS.gold, fontWeight: "800" },
  cta: { backgroundColor: COLORS.pink, borderRadius: 14, padding: 16, alignItems: "center", marginTop: 16 },
  ctaText: { color: "#0a0a12", fontWeight: "900", fontSize: 15, letterSpacing: 1 },
  status: { color: "#4ade80", marginTop: 12, fontSize: 12, lineHeight: 18 },
  videoCard: { backgroundColor: "#15152a", borderRadius: 14, marginBottom: 14, overflow: "hidden",
    borderWidth: 1, borderColor: "#2a2a4a" },
  thumb: { height: 170, alignItems: "center", justifyContent: "center" },
  videoMeta: { padding: 12 },
  videoTitle: { color: COLORS.white, fontWeight: "800", fontSize: 15 },
  videoArtist: { color: COLORS.cyan, fontSize: 12, marginTop: 2 },
  videoStats: { color: COLORS.gray, fontSize: 12, marginTop: 2 },
  eliteTag: { color: COLORS.gold, fontSize: 10, fontWeight: "900" },
  banner: { borderRadius: 14, padding: 18, marginBottom: 12 },
  bannerTitle: { color: COLORS.gold, fontWeight: "900", fontSize: 14, marginBottom: 4, letterSpacing: 1 },
  bannerText: { color: COLORS.white, fontSize: 13, lineHeight: 18 },
  statRow: { flexDirection: "row", gap: 10, marginBottom: 8 },
  statBox: { flex: 1, backgroundColor: "#15152a", borderRadius: 12, padding: 14,
    alignItems: "center", borderWidth: 1, borderColor: "#2a2a4a" },
  statNum: { color: COLORS.gold, fontWeight: "900", fontSize: 18 },
  statLabel: { color: COLORS.gray, fontSize: 10, marginTop: 2, textAlign: "center" },
  statCard: { backgroundColor: "#15152a", borderRadius: 16, padding: 20,
    alignItems: "center", marginBottom: 12, borderWidth: 1, borderColor: "#2a2a4a" },
  statBig: { color: "#4ade80", fontSize: 30, fontWeight: "900" },
  buyBtn: { backgroundColor: COLORS.pink, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  buyText: { color: "#0a0a12", fontWeight: "900" },
  joinBtn: { backgroundColor: COLORS.cyan, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  joinText: { color: "#0a0a12", fontWeight: "900" },
  profileRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  badge: { color: COLORS.cyan, fontSize: 11, marginTop: 3, fontWeight: "800" },
  tag: { color: COLORS.gold, fontSize: 10, fontWeight: "900" },
  tabBar: { flexDirection: "row", position: "absolute", bottom: 0, left: 0, right: 0,
    backgroundColor: "#0d0d1a", borderTopWidth: 1, borderTopColor: "#222", paddingVertical: 8 },
  tabItem: { flex: 1, alignItems: "center" },
  tabLabel: { color: "#667", fontSize: 10, marginTop: 3 },
  tabLabelActive: { color: COLORS.pink },
});
