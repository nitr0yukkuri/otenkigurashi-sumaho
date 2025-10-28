// components/CharacterDisplay.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// 作成した CharacterFace コンポーネントをインポート
import CharacterFace from './CharacterFace';
// アニメーション用 (吹き出しのアニメーションを実装する場合)
// import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';

// Propsの型定義
type CharacterDisplayProps = {
    petName: string;
    mood: "happy" | "neutral" | "sad";
    message: string | null;
    onCharacterClick: () => void;
};

export default function CharacterDisplay({
    petName,
    mood,
    message,
    onCharacterClick
}: CharacterDisplayProps) {
    return (
        <View style={styles.container}>
            {/* 吹き出し (アニメーションは後で追加) */}
            {message && (
                // <Animated.View entering={FadeInUp} exiting={FadeOutUp} style={styles.messageBubble}>
                <View style={styles.messageBubble}>
                    <Text style={styles.messageText}>{message}</Text>
                    <View style={styles.messageArrow} />
                </View>
                // </Animated.View>
            )}

            {/* キャラクターの顔 (円形の背景含む) */}
            <View style={styles.faceContainer}>
                <View style={styles.faceBackground}>
                    {/* ここでインポートした CharacterFace を使う */}
                    <CharacterFace mood={mood} onClick={onCharacterClick} />
                </View>
            </View>

            {/* ペットの名前 */}
            <View style={styles.nameContainer}>
                <Text style={styles.nameText}>{petName}</Text>
            </View>
        </View>
    );
}

// スタイル定義
const styles = StyleSheet.create({
    container: {
        flex: 1, // 親要素のスペースを最大限使う
        alignItems: 'center', // 横方向中央寄せ
        justifyContent: 'center', // 縦方向中央寄せ
        paddingBottom: 20, // 下部の余白
        position: 'relative', // 吹き出しの位置基準
    },
    messageBubble: {
        position: 'absolute', // キャラクターの上に配置
        top: '15%', // 位置調整 (Next.jsのtop-8相当、適宜調整)
        backgroundColor: 'rgba(255, 255, 255, 0.8)', // bg-white/80
        borderRadius: 12, // rounded-xl
        paddingHorizontal: 12, // px-3
        paddingVertical: 4, // py-1
        shadowColor: '#000', // shadow-md
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3, // Android 用の影
        zIndex: 10,
    },
    messageText: {
        color: '#334155', // text-slate-700
        fontSize: 15,
        fontWeight: '500', // font-medium
    },
    messageArrow: { // 吹き出しの下向き三角
        position: 'absolute',
        bottom: -8,
        left: '50%',
        marginLeft: -8, // 三角の半分の幅をマイナス指定
        width: 0,
        height: 0,
        borderLeftWidth: 8,
        borderRightWidth: 8,
        borderTopWidth: 8,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: 'rgba(255, 255, 255, 0.8)',
    },
    faceContainer: {
        width: 160, // w-40 (40 * 4 = 160)
        height: 160, // h-40
        borderRadius: 80, // rounded-full
        backgroundColor: 'white', // bg-white
        padding: 8, // p-2
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16, // 名前との間隔 (gap-y-4)
    },
    faceBackground: {
        width: '100%',
        height: '100%',
        borderRadius: 999, // rounded-full (内側の円)
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden', // SVGがはみ出ないように
    },
    nameContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)', // bg-white/30
        borderRadius: 8, // rounded-lg
        paddingHorizontal: 16, // px-4
        paddingVertical: 4, // py-1
    },
    nameText: {
        fontSize: 30, // text-4xl 相当
        lineHeight: 36, // line-height調整
        fontWeight: 'bold', // font-bold
        color: '#5D4037', // Next.js版の文字色
    },
});