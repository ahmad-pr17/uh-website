// Hand-picked copies of Instagram posts, newest first. Shown until a live feed is connected
// (beholdFeedId in social.ts). Files live in public/social/.
const profile = "https://www.instagram.com/universalholdings";

export const LOCAL_POSTS = [
    {
        id: "Dgxw3mBzWf9",
        permalink: `${profile}/p/Dgxw3mBzWf9/`,
        imageUrl: "/social/nye-countdown.jpg",
        caption: "The countdown to an unforgettable New Year’s Eve begins! 31 December 2026, 7 PM, Union Town, Pine Avenue, Lahore.",
        timestamp: "2026-12-10T12:00:00+05:00",
        popupUntil: "2026-12-31T19:00:00+05:00", // event start: no pop-up after this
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
        isVideo: false,
        isReel: false,
    },
];
