import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

const WIDTH = 82;
const HEIGHT = 74.545;

type Piece = {
  source: ImageSource;
  /** Bounding box in the artwork as fractions: [top, right, bottom, left]. */
  inset: [number, number, number, number];
  /** Intrinsic size of the SVG. */
  size: [number, number];
  rotate?: string;
};

// Geometry from the "Blue wallet illustration" layer in Figma. Each SVG is centred
// in its bounding box and rotated, as in the design.
const PIECES: Piece[] = [
  {
    source: require('@/assets/images/dashboard/ground-shadow.svg'),
    inset: [0.805, 0.1091, 0.045, 0.1909],
    size: [57.4, 11.1818],
  },
  {
    source: require('@/assets/images/dashboard/back-leather.svg'),
    inset: [0.2669, 0.1299, 0.075, 0.1523],
    size: [51.8517, 39.1364],
    rotate: '-12deg',
  },
  {
    source: require('@/assets/images/dashboard/pale-card.svg'),
    inset: [0.1215, 0.2829, 0.3821, 0.2094],
    size: [34.6635, 23.4818],
    rotate: '-28deg',
  },
  {
    source: require('@/assets/images/dashboard/front-leather.svg'),
    inset: [0.299, 0.147, 0.0976, 0.1711],
    size: [49.6349, 35.4357],
    rotate: '-12deg',
  },
  {
    source: require('@/assets/images/dashboard/front-clasp.svg'),
    inset: [0.4528, 0.1642, 0.3634, 0.6687],
    size: [11.5547, 11.5546],
    rotate: '-12deg',
  },
];

function pieceStyle({ inset: [t, r, b, l], size: [w, h], rotate }: Piece) {
  const boxLeft = l * WIDTH;
  const boxTop = t * HEIGHT;
  const boxWidth = WIDTH * (1 - l - r);
  const boxHeight = HEIGHT * (1 - t - b);
  return {
    position: 'absolute' as const,
    left: boxLeft + (boxWidth - w) / 2,
    top: boxTop + (boxHeight - h) / 2,
    width: w,
    height: h,
    transform: rotate ? [{ rotate }] : undefined,
  };
}

export function WalletIllustration() {
  return (
    <View style={styles.root} pointerEvents="none">
      {PIECES.map((piece, i) => (
        <Image key={i} source={piece.source} contentFit="fill" style={pieceStyle(piece)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: WIDTH,
    height: HEIGHT,
    overflow: 'hidden',
  },
});
