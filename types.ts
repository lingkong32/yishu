export interface PhotoStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
}

export interface GeneratedImage {
  styleId: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  imageUrl?: string;
  errorMessage?: string;
}

export const PHOTO_STYLES: PhotoStyle[] = [
  {
    id: 'seaside',
    name: '海边迷人风',
    description: 'Charming Seaside',
    prompt: 'A charming seaside portrait, golden hour natural lighting, ocean waves in background, soft breeze, dreamy and romantic atmosphere, high quality photography.',
  },
  {
    id: 'fashion',
    name: '时尚写真',
    description: 'Fashion Editorial',
    prompt: 'High-end fashion editorial shot, professional studio lighting, trendy outfit styling, sharp focus, vogue magazine cover quality, confident pose.',
  },
  {
    id: 'art_gallery',
    name: '美术馆艺术照',
    description: 'Art Gallery',
    prompt: 'Artistic portrait in a modern art gallery, bokeh background with abstract paintings, soft sophisticated lighting, intellectual and quiet vibe.',
  },
  {
    id: 'bnw_art',
    name: '黑白艺术照',
    description: 'B&W Artsy',
    prompt: 'Classic black and white fine art portrait, high contrast, dramatic shadows and lighting (chiaroscuro), emotional depth, film grain texture.',
  },
  {
    id: 'dreamy_forest',
    name: '梦幻森林 (补充风格)',
    description: 'Dreamy Forest',
    prompt: 'Portrait in a mystical forest, dappled sunlight filtering through trees, ethereal and fairy-tale like atmosphere, soft focus background, nature inspired.',
  },
  {
    id: 'european',
    name: '欧美风',
    description: 'Western Style',
    prompt: 'Western street style photography, European architecture background, candid yet stylish, vibrant colors, cinematic color grading, modern aesthetic.',
  },
];