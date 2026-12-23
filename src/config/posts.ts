// Hand-picked copies of Instagram posts, newest first. Shown until a live feed is connected
// (beholdFeedId in social.ts). Files live in public/social/.
const profile = "https://www.instagram.com/universalholdings";

export const LOCAL_POSTS = [
    {
        id: "DhSMuaVxpat",
        permalink: `${profile}/reel/DhSMuaVxpat/`,
        imageUrl: "/social/atif-teaser.jpg",
        videoUrl: "/social/atif-teaser.mp4",
        caption: "The wait is almost over! Atif Aslam LIVE at Union Town, Lahore, 31 December, 7 PM.",
        timestamp: "2026-12-23T12:00:00+05:00",
        isVideo: true,
        isReel: true,
    },
    {
        id: "DhQD8Vyxcxx",
        permalink: `${profile}/reel/DhQD8Vyxcxx/`,
        imageUrl: "/social/construction-update.jpg",
        videoUrl: "/social/construction-update.mp4",
        caption: "Union Town construction update: townhouse work is moving ahead fast.",
        timestamp: "2026-12-22T12:00:00+05:00",
        isVideo: true,
        isReel: true,
    },
    {
        id: "DhKsAw0ET8P",
        permalink: `${profile}/p/DhKsAw0ET8P/`,
        imageUrl: "/social/concert-night.jpg",
        caption: "Atif Aslam Live in Concert at Union Town, Pine Avenue, on 31 December 2026. Tickets are live now.",
        timestamp: "2026-12-20T12:00:00+05:00",
        isVideo: false,
        isReel: false,
    },
    {
        id: "Dgxw3mBzWf9",
        permalink: `${profile}/p/Dgxw3mBzWf9/`,
        imageUrl: "/social/nye-countdown.jpg",
        caption: "The countdown to an unforgettable New Year’s Eve begins! 31 December 2026, 7 PM, Union Town, Pine Avenue, Lahore.",
        timestamp: "2026-12-10T12:00:00+05:00",
        popupUntil: "2026-12-31T19:00:00+05:00", // event start: no pop-up after this
        popupOrder: 2,
        isVideo: false,
        isReel: false,
    },
    {
        id: "Dgxvo8oTWwN",
        permalink: `${profile}/reel/Dgxvo8oTWwN/`,
        imageUrl: "",
        videoUrl: "/social/reel.mp4",
        caption: "Live music. Grand fireworks. A night to remember! ATIF ASLAM live at Union Town. Tickets coming soon.",
        timestamp: "2026-12-10T11:00:00+05:00",
        isVideo: true,
        isReel: true,
    },
    {
        id: "Dgxu4C8z8kT",
        permalink: `${profile}/p/Dgxu4C8z8kT/`,
        imageUrl: "/social/atif-aslam.jpg",
        caption: "The wait is over, Lahore! ATIF ASLAM takes the stage this New Year’s Eve at Union Town.",
        timestamp: "2026-12-10T10:00:00+05:00",
        popupUntil: "2026-12-31T19:00:00+05:00",
        popupOrder: 1,
        isVideo: false,
        isReel: false,
    },
];
