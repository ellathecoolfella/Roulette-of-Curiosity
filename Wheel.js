import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { Animated, Easing, View, StyleSheet, Dimensions } from "react-native";
import Svg, { G, Path, Circle } from "react-native-svg";

// Generic colored wheel used purely for the spin animation/suspense.
// The actual question is chosen separately (see WheelScreen) and revealed
// after the wheel stops -- with 40-70+ questions per category, fitting each
// question's text onto a wheel segment isn't readable, so the wheel here is
// a fixed set of colored segments rather than one segment per question.

const SEGMENT_COLORS = [
  "#F94144",
  "#F3722C",
  "#F8961E",
  "#F9C74F",
  "#90BE6D",
  "#43AA8B",
  "#577590",
  "#277DA1",
];

const SEGMENT_COUNT = SEGMENT_COLORS.length;
const { width } = Dimensions.get("window");
const WHEEL_SIZE = Math.min(width - 64, 320);
const RADIUS = WHEEL_SIZE / 2;

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function describeSlice(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

const Wheel = forwardRef(function Wheel({ accentColor = "#277DA1" }, ref) {
  const spinValue = useRef(new Animated.Value(0)).current;
  const currentRotation = useRef(0);

  useImperativeHandle(ref, () => ({
    spin: (onDone) => {
      // 4-6 full rotations plus a random offset, eased out so it looks like
      // it's decelerating into a stop -- the exact resting position doesn't
      // determine the question, it's just for the "roulette" feel.
      const fullSpins = 4 + Math.floor(Math.random() * 3); // 4-6
      const randomOffset = Math.floor(Math.random() * 360);
      const target = currentRotation.current + fullSpins * 360 + randomOffset;
      currentRotation.current = target;

      Animated.timing(spinValue, {
        toValue: target,
        duration: 3000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished && onDone) onDone();
      });
    },
  }));

  const rotate = spinValue.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  const angleStep = 360 / SEGMENT_COUNT;

  return (
    <View style={styles.container}>
      <View style={styles.pointer} />
      <Animated.View style={{ transform: [{ rotate }] }}>
        <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
          <G>
            {SEGMENT_COLORS.map((color, i) => (
              <Path
                key={i}
                d={describeSlice(
                  RADIUS,
                  RADIUS,
                  RADIUS - 4,
                  i * angleStep,
                  (i + 1) * angleStep
                )}
                fill={color}
                stroke="#1B1B2F"
                strokeWidth={2}
              />
            ))}
            <Circle cx={RADIUS} cy={RADIUS} r={28} fill="#1B1B2F" />
          </G>
        </Svg>
      </Animated.View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 24,
  },
  pointer: {
    position: "absolute",
    top: -6,
    zIndex: 10,
    width: 0,
    height: 0,
    borderLeftWidth: 14,
    borderRightWidth: 14,
    borderTopWidth: 22,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#FFFFFF",
    transform: [{ rotate: "180deg" }],
  },
});

export default Wheel;
