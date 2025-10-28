// app/(tabs)/index.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, StatusBar, TouchableOpacity, Platform } from 'react-native'; // Platform を追加
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

// components/CharacterDisplay をインポート
import CharacterDisplay from '../../components/CharacterDisplay';

// 仮のコンポーネント (WeatherDisplay と ConfirmationModal はまだ仮)
const WeatherDisplay = () => (
  <View style={styles.weatherContainer}>
    <Text style={styles.placeholderText}>Weather Display Placeholder</Text>
    {/* 天気アイコン、時刻、気温などを表示する実装をここに追加 */}
  </View>
);
const Footer = ({ onWalkClick }: { onWalkClick: () => void }) => (
  <View style={styles.footer}>
    <TouchableOpacity style={styles.footerButton} onPress={() => console.log("Navigate to Weather")}>
      <Ionicons name="cloud-outline" size={28} color="#5D4037" />
      <Text style={styles.footerButtonText}>天気予報</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={onWalkClick} style={styles.footerButton}>
      <MaterialCommunityIcons name="walk" size={28} color="#5D4037" />
      <Text style={styles.footerButtonText}>おさんぽ</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.footerButton} onPress={() => console.log("Navigate to Collection")}>
      <Ionicons name="book-outline" size={28} color="#5D4037" />
      <Text style={styles.footerButtonText}>ずかん</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.footerButton} onPress={() => console.log("Navigate to Achievements")}>
      <Feather name="award" size={28} color="#5D4037" />
      <Text style={styles.footerButtonText}>実績</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.footerButton} onPress={() => console.log("Navigate to Settings")}>
      <Ionicons name="settings-outline" size={28} color="#5D4037" />
      <Text style={styles.footerButtonText}>設定</Text>
    </TouchableOpacity>
  </View>
);
const ConfirmationModal = ({ isOpen, onClose, onConfirm }: { isOpen: boolean; onClose: () => void; onConfirm: () => void }) => {
  if (!isOpen) return null;
  return (
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <Text style={styles.modalText}>おさんぽにでかけますか？</Text>
        <View style={styles.modalButtons}>
          <TouchableOpacity onPress={onClose} style={styles.modalButton}>
            <Text>いいえ</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onConfirm} style={[styles.modalButton, styles.modalConfirmButton]}>
            <Text style={styles.modalConfirmButtonText}>はい</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onClose} style={styles.modalCloseButton}>
          <Ionicons name="close" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};


// --- 天気タイプと背景色の定義 ---
type WeatherType = "sunny" | "clear" | "rainy" | "cloudy" | "snowy" | "thunderstorm" | "windy" | "night" | null;

const backgroundColors: Record<Exclude<WeatherType, null>, [string, string]> = {
  sunny: ['#fde68a', '#a7ddf4'],
  clear: ['#60a5fa', '#93c5fd'],
  cloudy: ['#e5e7eb', '#9ca3af'],
  rainy: ['#bfdbfe', '#60a5fa'],
  snowy: ['#e0f2fe', '#a7d8e8'],
  thunderstorm: ['#facc15', '#4b5563'],
  windy: ['#6ee7b7', '#a7f3d0'],
  night: ['#111827', '#374151'],
};
// --- ここまで ---

export default function HomeScreen() {
  // --- State定義 ---
  const [weather, setWeather] = useState<WeatherType>('sunny');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [petName, setPetName] = useState("てんちゃん");
  const [message, setMessage] = useState<string | null>(null);
  // --- ここまで ---

  const currentBackgroundColors = backgroundColors[weather ?? 'sunny'];

  const handleWalkClick = () => setIsModalOpen(true);

  const handleConfirmWalk = () => {
    setIsModalOpen(false);
    console.log('Go to walk screen with weather:', weather);
    // TODO: ルーターでの画面遷移処理
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleCharacterClick = () => {
    const messages = ["こんにちは！", "元気だよ！", "いい天気だね！"];
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
    setTimeout(() => setMessage(null), 2000);
  };

  // TODO: useEffect で天気情報を取得するロジックを追加

  return (
    <LinearGradient colors={currentBackgroundColors} style={styles.gradientContainer}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle={weather === 'night' ? 'light-content' : 'dark-content'} />

        <WeatherDisplay />

        <CharacterDisplay
          petName={petName}
          mood={weather === 'rainy' || weather === 'thunderstorm' ? 'sad' : 'happy'}
          message={message}
          onCharacterClick={handleCharacterClick}
        />

        <Footer onWalkClick={handleWalkClick} />

        <ConfirmationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onConfirm={handleConfirmWalk}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

// --- スタイル定義 ---
const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    // AndroidでのStatusBar下のスペース確保（必要に応じて）
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    justifyContent: 'space-between',
  },
  weatherContainer: {
    minHeight: 150,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 30, // 上部のスペース（ノッチなどを避ける）
  },
  characterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  footer: {
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  footerButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  footerButtonText: {
    fontSize: 10,
    marginTop: 4,
    color: '#5D4037',
    fontWeight: '500',
  },
  placeholderText: {
    color: '#5D4037',
    fontSize: 16,
  },
  modalOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)', justifyContent: 'center',
    alignItems: 'center', padding: 16, zIndex: 50,
  },
  modalContent: {
    backgroundColor: 'white', borderRadius: 16, padding: 24, paddingTop: 40,
    width: '100%', maxWidth: 320, alignItems: 'center', position: 'relative',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5,
  },
  modalText: {
    fontSize: 20, fontWeight: 'bold', lineHeight: 28,
    color: '#334155', textAlign: 'center', marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row', justifyContent: 'center', gap: 12,
    width: '100%', marginTop: 10,
  },
  modalButton: {
    paddingVertical: 12, paddingHorizontal: 24,
    borderRadius: 999, backgroundColor: '#E5E7EB',
    minWidth: 100, alignItems: 'center',
  },
  modalConfirmButton: {
    backgroundColor: '#111827',
  },
  modalConfirmButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalCloseButton: {
    position: 'absolute', top: 8, right: 8, height: 32, width: 32,
    borderRadius: 16, backgroundColor: '#374151',
    justifyContent: 'center', alignItems: 'center',
  },
});