import { Image, type ImageSource } from 'expo-image';
import { View } from 'react-native';

/** The artwork's natural size; every geometry value below is at this size. */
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

function pieceStyle({ inset: [t, r, b, l], size: [w, h], rotate }: Piece, scale: number) {
  const boxLeft = l * WIDTH;
  const boxTop = t * HEIGHT;
  const boxWidth = WIDTH * (1 - l - r);
  const boxHeight = HEIGHT * (1 - t - b);
  return {
    position: 'absolute' as const,
    left: (boxLeft + (boxWidth - w) / 2) * scale,
    top: (boxTop + (boxHeight - h) / 2) * scale,
    width: w * scale,
    height: h * scale,
    transform: rotate ? [{ rotate }] : undefined,
  };
}

/** Height of the illustration when drawn `width` wide (it keeps its proportions). */
export const walletHeightFor = (width: number) => (width / WIDTH) * HEIGHT;

type Props = {
  /** Drawn width in px; the SVGs are vector, so any size stays sharp. Defaults to 82. */
  width?: number;
};

export function WalletIllustration({ width = WIDTH }: Props) {
  const scale = width / WIDTH;
  return (
    <View
      style={{ width, height: walletHeightFor(width), overflow: 'hidden' }}
      pointerEvents="none">
      {PIECES.map((piece, i) => (
        <Image key={i} source={piece.source} contentFit="fill" style={pieceStyle(piece, scale)} />
      ))}
    </View>
  );
}
