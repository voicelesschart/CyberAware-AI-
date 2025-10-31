export type Video = {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
};

export const cybersecurityVideos: Video[] = [
  {
    id: 'phishing',
    title: 'How to spot phishing emails',
    description: 'Learn the red flags of phishing scams to protect your inbox.',
    youtubeId: 'o0y7m_t4iBE',
  },
  {
    id: 'passwords',
    title: 'Strong passwords & 2-Step Verification',
    description: 'Discover how to create strong passwords and enable 2FA for ultimate account security.',
    youtubeId: 'stH3jvb2QO4',
  },
  {
    id: 'malware',
    title: 'What is Malware and How to Protect Yourself',
    description: 'An introduction to malware and practical steps to keep your devices clean.',
    youtubeId: '5k8a25FjH44',
  },
  {
    id: 'online-banking',
    title: 'Safe Online Banking',
    description: 'Essential tips for keeping your financial information secure while banking online.',
    youtubeId: 'zBFey80gYcw',
  },
  {
    id: 'fake-websites',
    title: 'How to spot fake websites',
    description: 'Protect yourself from scams by learning how to identify fraudulent websites.',
    youtubeId: 'JfLG3MWi32s',
  },
  {
    id: 'social-media',
    title: 'Protecting Your Privacy on Social Media',
    description: 'Take control of your digital footprint with these social media privacy tips.',
    youtubeId: 'pWVR8jB69Jc',
  },
];
