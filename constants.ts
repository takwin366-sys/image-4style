
import { Style } from './types';
import type { StyleOption } from './types';

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: Style.Cartoon,
    name: '카툰',
    prompt: 'Turn this image into a classic 2D cartoon style. Make it vibrant and colorful.',
  },
  {
    id: Style.Caricature,
    name: '캐리커처',
    prompt: 'Redraw this image as a funny caricature, exaggerating the main features in a playful way.',
  },
  {
    id: Style.Ghibli,
    name: '지브리풍',
    prompt: 'Transform this photo into the beautiful, hand-drawn art style of a Studio Ghibli anime film. Focus on soft lighting and a nostalgic atmosphere.',
  },
  {
    id: Style.Pixar,
    name: '픽사 스타일',
    prompt: 'Recreate this image in the style of a 3D animated Pixar movie character. Make it expressive and full of personality.',
  },
];
