// components/CharacterFace.tsx
import React from 'react';
import { TouchableWithoutFeedback } from 'react-native'; // タップイベント用に変更
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
    Easing,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

// Mood 型定義
type Mood = "happy" | "neutral" | "sad";

// Props 型定義
type CharacterFaceProps = {
    mood?: Mood;
    onClick?: () => void;
};

// SVG要素をアニメーション可能にする
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedSvg = Animated.createAnimatedComponent(Svg); // Svg全体もアニメーション可能に

export default function CharacterFace({ mood = "happy", onClick }: CharacterFaceProps) {
    // --- 口のパスを決定する関数 ---
    const getMouthPath = (currentMood: Mood): string => {
        switch (currentMood) {
            case "happy": return "M 45 75 Q 60 90 75 75";
            case "neutral": return "M 45 80 L 75 80";
            case "sad": return "M 45 85 Q 60 75 75 85";
            default: return "M 45 75 Q 60 90 75 75";
        }
    };

    // --- アニメーション用の値 ---
    // 浮遊アニメーション用
    const translateY = useSharedValue(0);
    const rotate = useSharedValue(0);
    // 瞬きアニメーション用
    const eyeScaleY = useSharedValue(1);

    // --- アニメーションスタイルの定義 ---
    // 浮遊アニメーション
    const floatingStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: translateY.value },
            { rotate: `${rotate.value}deg` },
        ],
    }));

    // 瞬きアニメーション
    const eyeStyle = useAnimatedStyle(() => ({
        transform: [{ scaleY: eyeScaleY.value }],
    }));

    // 口の形アニメーション (moodが変わった時にパスを更新)
    const mouthAnimatedProps = useAnimatedStyle(() => {
        return {
            d: getMouthPath(mood), // ここで mood を参照
        };
    }, [mood]); // mood が変更されたらスタイルを再計算

    // --- アニメーションの実行 ---
    React.useEffect(() => {
        // 浮遊アニメーション (上下 + 回転)
        translateY.value = withRepeat(
            withSequence(
                withTiming(-3, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(3, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1, // 無限ループ
            true // 逆再生あり
        );
        rotate.value = withRepeat(
            withSequence(
                withTiming(-2, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
                withTiming(2, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
                withTiming(-2, { duration: 2000, easing: Easing.inOut(Easing.ease) }) // 揺れ戻しを追加
            ),
            -1,
            true
        );

        // 瞬きアニメーション (数秒に1回、素早く閉じて開く)
        eyeScaleY.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 3800 }), // 開いている時間
                withTiming(0.1, { duration: 100 }), // 閉じる
                withTiming(1, { duration: 100 }) // 開く
            ),
            -1, // 無限ループ
            false // 逆再生なし
        );
    }, []); // 初回レンダリング時のみ実行

    return (
        <TouchableWithoutFeedback onPress={onClick}>
            <AnimatedSvg viewBox="0 0 120 120" width="100%" height="100%" style={floatingStyle}>
                {/* 体 */}
                <AnimatedCircle cx="60" cy="60" r="60" fill="white" />
                {/* ほっぺ */}
                <AnimatedCircle cx="20" cy="70" r="12" fill="#F8BBD0" />
                <AnimatedCircle cx="100" cy="70" r="12" fill="#F8BBD0" />
                {/* 目 (瞬きアニメーション適用) */}
                <AnimatedCircle cx="40" cy="55" r="5" fill="#5D4037" style={eyeStyle} />
                <AnimatedCircle cx="80" cy="55" r="5" fill="#5D4037" style={eyeStyle} />
                {/* 口 (アニメーション適用) */}
                <AnimatedPath
                    animatedProps={mouthAnimatedProps} // animatedProps を使用
                    stroke="#5D4037"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                />
            </AnimatedSvg>
        </TouchableWithoutFeedback>
    );
}