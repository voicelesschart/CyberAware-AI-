'use server';

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const YOUTUBE_API_URL = 'https://www.googleapis.com/youtube/v3/search';

// Trusted channels for cybersecurity content
const CHANNEL_IDS = [
    'UCd6_W59trd3d_1w5E4P2fJQ', // Google Security
    'UC4sS_d52p_l6V_h-iX13rqA', // Simply Cyber
    'UC0T6MVd3w240paF2flhA5-g', // The Cyber Mentor
];

export async function getYouTubeVideos() {
    if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY === 'your-youtube-api-key') {
        console.warn("YouTube API key is not configured. Returning empty array.");
        return [];
    }

    const videoResults = [];

    for (const channelId of CHANNEL_IDS) {
        const url = `${YOUTUBE_API_URL}?key=${YOUTUBE_API_KEY}&channelId=${channelId}&part=snippet,id&order=date&maxResults=4&type=video`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.items) {
                 const channelVideos = data.items.map((item: any) => ({
                    id: item.id.videoId,
                    title: item.snippet.title,
                    description: item.snippet.description,
                    thumbnail: item.snippet.thumbnails.high.url,
                    channelTitle: item.snippet.channelTitle,
                }));
                videoResults.push(...channelVideos);
            }
        } catch (error) {
            console.error(`Error fetching videos for channel ${channelId}:`, error);
        }
    }
    
    // Simple shuffle to mix videos from different channels
    return videoResults.sort(() => Math.random() - 0.5).slice(0, 12);
}
