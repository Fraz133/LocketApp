import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Linking,
  Platform,
} from 'react-native';
import Svg, { Path, G, Circle, LinearGradient, Stop, Defs } from 'react-native-svg';

// ─── Individual Icon definitions ────────────────────────────────────────────
const IconInstagram = ({ fill }) => (
  <Svg fill={fill} width="26" height="26" viewBox="0,0,256,256">
    <G transform="scale(8,8)">
      <Path d="M11.46875,5c-3.55078,0 -6.46875,2.91406 -6.46875,6.46875v9.0625c0,3.55078 2.91406,6.46875 6.46875,6.46875h9.0625c3.55078,0 6.46875,-2.91406 6.46875,-6.46875v-9.0625c0,-3.55078 -2.91406,-6.46875 -6.46875,-6.46875zM11.46875,7h9.0625c2.47266,0 4.46875,1.99609 4.46875,4.46875v9.0625c0,2.47266 -1.99609,4.46875 -4.46875,4.46875h-9.0625c-2.47266,0 -4.46875,-1.99609 -4.46875,-4.46875v-9.0625c0,-2.47266 1.99609,-4.46875 4.46875,-4.46875zM21.90625,9.1875c-0.50391,0 -0.90625,0.40234 -0.90625,0.90625c0,0.50391 0.40234,0.90625 0.90625,0.90625c0.50391,0 0.90625,-0.40234 0.90625,-0.90625c0,-0.50391 -0.40234,-0.90625 -0.90625,-0.90625zM16,10c-3.30078,0 -6,2.69922 -6,6c0,3.30078 2.69922,6 6,6c3.30078,0 6,-2.69922 6,-6c0,-3.30078 -2.69922,-6 -6,-6zM16,12c2.22266,0 4,1.77734 4,4c0,2.22266 -1.77734,4 -4,4c-2.22266,0 -4,-1.77734 -4,-4c0,-2.22266 1.77734,-4 4,-4z" />
    </G>
  </Svg>
);

const IconTwitter = ({ fill }) => (
  <Svg fill={fill} width="26" height="26" viewBox="0 0 48 48">
    <Path d="M42,12.429c-1.323,0.586-2.746,0.977-4.247,1.162c1.526-0.906,2.7-2.351,3.251-4.058c-1.428,0.837-3.01,1.452-4.693,1.776C34.967,9.884,33.05,9,30.926,9c-4.08,0-7.387,3.278-7.387,7.32c0,0.572,0.067,1.129,0.193,1.67c-6.138-0.308-11.582-3.226-15.224-7.654c-0.64,1.082-1,2.349-1,3.686c0,2.541,1.301,4.778,3.285,6.096c-1.211-0.037-2.351-0.374-3.349-0.914c0,0.022,0,0.055,0,0.086c0,3.551,2.547,6.508,5.923,7.181c-0.617,0.169-1.269,0.263-1.941,0.263c-0.477,0-0.942-0.054-1.392-0.135c0.94,2.902,3.667,5.023,6.898,5.086c-2.528,1.96-5.712,3.134-9.174,3.134c-0.598,0-1.183-0.034-1.761-0.104C9.268,36.786,13.152,38,17.321,38c13.585,0,21.017-11.156,21.017-20.834c0-0.317-0.01-0.633-0.025-0.945C39.763,15.197,41.013,13.905,42,12.429" />
  </Svg>
);

const IconGitHub = ({ fill }) => (
  <Svg fill={fill} width="26" height="26" viewBox="0 0 30 30">
    <Path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z" />
  </Svg>
);

const IconDiscord = ({ fill }) => (
  <Svg fill={fill} width="26" height="26" viewBox="0 0 48 48">
    <Path d="M40,12c0,0-4.585-3.588-10-4l-0.488,0.976C34.408,10.174,36.654,11.891,39,14c-4.045-2.065-8.039-4-15-4s-10.955,1.935-15,4c2.346-2.109,5.018-4.015,9.488-5.024L18,8c-5.681,0.537-10,4-10,4s-5.121,7.425-6,22c5.162,5.953,13,6,13,6l1.639-2.185C13.857,36.848,10.715,35.121,8,32c3.238,2.45,8.125,5,16,5s12.762-2.55,16-5c-2.715,3.121-5.857,4.848-8.639,5.815L33,40c0,0,7.838-0.047,13-6C45.121,19.425,40,12,40,12z M17.5,30c-1.933,0-3.5-1.791-3.5-4c0-2.209,1.567-4,3.5-4s3.5,1.791,3.5,4C21,28.209,19.433,30,17.5,30z M30.5,30c-1.933,0-3.5-1.791-3.5-4c0-2.209,1.567-4,3.5-4s3.5,1.791,3.5,4C34,28.209,32.433,30,30.5,30z" />
  </Svg>
);

const IconTelegram = ({ fill, fillWhite }) => (
  <Svg width="26" height="26" viewBox="0 0 48 48">
    <Path fill={fill} d="M24 4A20 20 0 1 0 24 44A20 20 0 1 0 24 4Z" />
    <Path fill={fillWhite || '#fff'} d="M33.95,15l-3.746,19.126c0,0-0.161,0.874-1.245,0.874c-0.576,0-0.873-0.274-0.873-0.274l-8.114-6.733 l-3.97-2.001l-5.095-1.355c0,0-0.907-0.262-0.907-1.012c0-0.625,0.933-0.923,0.933-0.923l21.316-8.468 c-0.001-0.001,0.651-0.235,1.126-0.234C33.667,14,34,14.125,34,14.5C34,14.75,33.95,15,33.95,15z" />
  </Svg>
);

const IconReddit = ({ bgFill }) => (
  <Svg width="26" height="26" viewBox="0 0 256 256">
    <G transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
      <Circle fill={bgFill || '#FF4500'} cx="45" cy="45" r="45" />
      <Path fill="white" d="M 75.011 45 c -0.134 -3.624 -3.177 -6.454 -6.812 -6.331 c -1.611 0.056 -3.143 0.716 -4.306 1.823 c -5.123 -3.49 -11.141 -5.403 -17.327 -5.537 l 2.919 -14.038 l 9.631 2.025 c 0.268 2.472 2.483 4.262 4.955 3.993 c 2.472 -0.268 4.262 -2.483 3.993 -4.955 s -2.483 -4.262 -4.955 -3.993 c -1.421 0.145 -2.696 0.973 -3.4 2.204 L 48.68 17.987 c -0.749 -0.168 -1.499 0.302 -1.667 1.063 c 0 0.011 0 0.011 0 0.022 l -3.322 15.615 c -6.264 0.101 -12.36 2.025 -17.55 5.537 c -2.64 -2.483 -6.801 -2.36 -9.284 0.291 c -2.483 2.64 -2.36 6.801 0.291 9.284 c 0.515 0.481 1.107 0.895 1.767 1.186 c -0.045 0.66 -0.045 1.32 0 1.98 c 0 10.078 11.745 18.277 26.23 18.277 c 14.485 0 26.23 -8.188 26.23 -18.277 c 0.045 -0.66 0.045 -1.32 0 -1.98 C 73.635 49.855 75.056 47.528 75.011 45 z M 30.011 49.508 c 0 -2.483 2.025 -4.508 4.508 -4.508 c 2.483 0 4.508 2.025 4.508 4.508 s -2.025 4.508 -4.508 4.508 C 32.025 53.993 30.011 51.991 30.011 49.508 z M 56.152 62.058 v -0.179 c -3.199 2.405 -7.114 3.635 -11.119 3.468 c -4.005 0.168 -7.919 -1.063 -11.119 -3.468 c -0.425 -0.515 -0.347 -1.286 0.168 -1.711 c 0.447 -0.369 1.085 -0.369 1.544 0 c 2.707 1.98 6.007 2.987 9.362 2.83 c 3.356 0.179 6.667 -0.783 9.407 -2.74 c 0.492 -0.481 1.297 -0.47 1.779 0.022 C 56.655 60.772 56.644 61.577 56.152 62.058 z M 55.537 54.34 c -0.078 0 -0.145 0 -0.224 0 l 0.034 -0.168 c -2.483 0 -4.508 -2.025 -4.508 -4.508 s 2.025 -4.508 4.508 -4.508 s 4.508 2.025 4.508 4.508 C 59.955 52.148 58.02 54.239 55.537 54.34 z" />
    </G>
  </Svg>
);

// ─── Social icon card config ─────────────────────────────────────────────────
const SOCIALS = [
  { id: 'instagram',  label: 'Instagram',  color: '#cc39a4', Icon: ({ hovered }) => <IconInstagram fill={hovered ? 'white' : '#cc39a4'} />, url: 'https://instagram.com' },
  { id: 'twitter',    label: 'Twitter/X',  color: '#03a9f4', Icon: ({ hovered }) => <IconTwitter fill={hovered ? 'white' : '#03a9f4'} />, url: 'https://twitter.com' },
  { id: 'github',     label: 'GitHub',     color: '#181818', Icon: ({ hovered }) => <IconGitHub fill={hovered ? 'white' : '#181818'} />, url: 'https://github.com' },
  { id: 'discord',    label: 'Discord',    color: '#8c9eff', Icon: ({ hovered }) => <IconDiscord fill={hovered ? 'white' : '#8c9eff'} />, url: 'https://discord.com' },
  { id: 'telegram',   label: 'Telegram',   color: '#29b6f6', Icon: ({ hovered }) => <IconTelegram fill={hovered ? 'white' : '#29b6f6'} fillWhite={hovered ? '#29b6f6' : '#fff'} />, url: 'https://telegram.org' },
  { id: 'reddit',     label: 'Reddit',     color: '#FF4500', Icon: ({ hovered }) => <IconReddit bgFill={hovered ? '#FF4500' : '#FF4500'} />, url: 'https://reddit.com' },
];

// ─── Single Card ─────────────────────────────────────────────────────────────
function SocialCard({ social, rotated }) {
  const [hovered, setHovered] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleHoverIn = () => {
    setHovered(true);
    Animated.spring(scaleAnim, { toValue: 1.12, useNativeDriver: true, friction: 5 }).start();
  };
  const handleHoverOut = () => {
    setHovered(false);
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, friction: 5 }).start();
  };

  return (
    <Pressable
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      onPressIn={handleHoverIn}
      onPressOut={handleHoverOut}
      onPress={() => Linking.openURL(social.url)}
      style={styles.cardWrapper}
    >
      <Animated.View style={[
        styles.card,
        hovered && { backgroundColor: social.color },
        { transform: [{ scale: scaleAnim }, { rotate: rotated ? '45deg' : '0deg' }] }
      ]}>
        <social.Icon hovered={hovered} />
      </Animated.View>
      {hovered && (
        <View style={styles.tooltip}>
          <Text style={styles.tooltipText}>{social.label}</Text>
        </View>
      )}
    </Pressable>
  );
}

// ─── Main SocialGrid export ──────────────────────────────────────────────────
export default function SocialGrid() {
  const [expanded, setExpanded] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(1)).current;
  const backOpacity = useRef(new Animated.Value(1)).current;

  const handleHoverIn = () => {
    setExpanded(true);
    Animated.parallel([
      Animated.timing(rotateAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(textOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(backOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
  };

  const handleHoverOut = () => {
    setExpanded(false);
    Animated.parallel([
      Animated.timing(rotateAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
      Animated.timing(textOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(backOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  };

  const gridRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-45deg', '0deg'],
  });

  return (
    <Pressable
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      onPressIn={handleHoverIn}
      onPressOut={handleHoverOut}
      style={styles.outerWrapper}
    >
      {/* Gradient back orb (hides on hover) */}
      <Animated.View style={[styles.mainBack, { opacity: backOpacity }]} />

      {/* "HOVER FOR SOCIAL" label */}
      <Animated.Text style={[styles.hoverLabel, { opacity: textOpacity }]}>
        {'HOVER\n\nFOR\n\nSOCIAL'}
      </Animated.Text>

      {/* Rotating grid */}
      <Animated.View style={[
        styles.gridContainer,
        { transform: [{ rotate: gridRotation }] }
      ]}>
        {SOCIALS.map((social) => (
          <SocialCard key={social.id} social={social} rotated={expanded} />
        ))}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    width: 224,
    height: 224,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  mainBack: {
    position: 'absolute',
    width: 176,
    height: 176,
    borderRadius: 10,
    // Gradient simulated with a flat gradient-like color on RN
    backgroundColor: '#03a9f4',
    transform: [{ rotate: '90deg' }],
    zIndex: -2,
    // box-shadow inside approximation:
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 60,
    elevation: 3,
  },
  hoverLabel: {
    position: 'absolute',
    fontSize: 11,
    fontWeight: '900',
    color: '#181818',
    textAlign: 'center',
    letterSpacing: 5,
    zIndex: 3,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 216,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  cardWrapper: {
    position: 'relative',
    margin: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    // Glassmorphism blur is not directly supported in RN on all platforms
    // but the visual is achieved via white rgba background
  },
  tooltip: {
    position: 'absolute',
    bottom: -24,
    backgroundColor: '#181818',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    zIndex: 10,
  },
  tooltipText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
});
