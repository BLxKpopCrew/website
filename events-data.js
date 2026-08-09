// Shared event data for BL Community Meetups, K-pop Crossover Nights,
// Collaborations, and Pop-ups & Partnerships. Sourced from
// "photos and videos/Events/<category>/<folder>/".
//
// Every event here is real recap content (photos + writeup) provided by the
// crew. There is currently no confirmed *upcoming* event in any category —
// once one is confirmed, add it with status: "upcoming" and it will surface
// automatically on the relevant listing page.
(function (global) {
  const BASE = "photos and videos/Events";

  const CATEGORY_DIR = {
    bl: "BL",
    kpop: "Kpop",
    collab: "Collaborations",
    popup: "Pop ups"
  };

  function encodeAssetPath(raw) {
    return raw.split("/").map(encodeURIComponent).join("/");
  }

  function photoPath(category, folder, file) {
    return encodeAssetPath(`${BASE}/${CATEGORY_DIR[category]}/${folder}/${file}`);
  }

  function withPaths(category, ev) {
    const photos = ev.files.map(file => photoPath(category, ev.folder, file));
    return Object.assign({}, ev, {
      category,
      cover: photos[0],
      photos
    });
  }

  const EVENTS = {
    bl: [
      {
        slug: "may-2025-bl-meetup",
        folder: "May BL Meetup 2025",
        title: "May BL Meetup 2025",
        dateLabel: "May 2025",
        sortKey: "2025-05",
        city: "Mumbai",
        status: "past",
        tagline: "Where it all began.",
        description: [
          "Every community has a beginning, and the <strong>May BL Meetup 2025</strong> marked the first chapter of ours. What started as a simple gathering of passionate BL fans soon laid the foundation for a community built on meaningful conversations, creativity, and shared experiences.",
          "Inspired by the excitement surrounding sports-themed BL titles, attendees spent the day discussing their favorite series, sharing recommendations, and exchanging thoughts on beloved characters. One of the highlights of the meetup was a lively discussion around <strong>Pit Babe</strong>, with fans diving into memorable moments, characters, and theories while getting to know one another through their shared love for the genre.",
          "The meetup also featured a variety of BL-themed games and interactive activities designed to encourage participation and spark conversations. Alongside the games, attendees enjoyed themed goodies, collectible photocards, and light refreshments, creating a relaxed and welcoming atmosphere where everyone could connect over common interests.",
          "One of the most meaningful traditions to begin at this meetup was the <strong>community poster tradition</strong>. Before the event concluded, everyone was invited to write a message on the back of the event poster — a collection of thoughts, memories, and well wishes that captured the spirit of the day. What began as a simple idea would later become a cherished ritual, preserving the story of every gathering through the words of the people who made it special.",
          "Looking back, the May BL Meetup 2025 was more than just an event — it was the starting point of a growing community. It proved that a shared passion for BL could bring people together, creating friendships, unforgettable memories, and a tradition of celebrating the stories we all love. Every event that followed traces its roots back to this humble beginning."
        ],
        files: ["IMG_5825.jpg", "IMG_5826.jpg", "IMG_5827.jpg", "IMG_5828.jpg", "IMG_5829.JPEG", "IMG_5830.JPEG", "IMG_5831.jpg"]
      },
      {
        slug: "june-2025-bl-meetup",
        folder: "June BL Meetup 2025",
        title: "June BL Meetup 2025",
        dateLabel: "June 2025",
        sortKey: "2025-06",
        city: "Mumbai",
        status: "past",
        tagline: "Royal Look theme, BTS Festa cake-cutting.",
        description: [
          "The <strong>June BL Meetup 2025</strong> brought the community together for another memorable gathering, celebrating not only the love for Boys' Love stories but also the friendships and shared fandoms that connect people beyond a single genre. With a <strong>Royal Look</strong> theme inspired by princes and regal aesthetics often seen in BL series, the event created a welcoming space where fans could express themselves, exchange ideas, and enjoy a day filled with interactive experiences.",
          "One of the highlights of the meetup was an engaging discussion on <strong>The Next Prince</strong>, where attendees explored its royal setting, characters, storytelling, and expectations for the series. The conversations gradually expanded into the world of Thai BL music, with fans sharing their favorite original soundtracks (OSTs), discussing unforgettable songs, and discovering new tracks recommended by fellow attendees.",
          "The event featured a variety of BL-themed games and team activities that kept everyone engaged throughout the day. The fun began with a photocard guessing challenge before moving into interactive group games, including a lively headphone challenge where participants had to identify songs or phrases while music played through their headphones. These activities sparked plenty of laughter, friendly competition, and unforgettable moments.",
          "As the meetup took place in June, the community also came together to celebrate <strong>BTS Festa</strong>, marking the group's anniversary and honoring the artists who have inspired millions around the world. The celebration included a special cake-cutting ceremony, fan chants, sing-alongs to some of BTS's most loved songs, and conversations about favorite memories, performances, and albums. It was a heartfelt moment that reflected how many members of the community share a love for both BL and K-pop, making the celebration a meaningful addition to the day.",
          "The meetup was complemented by themed goodies, collectible photocards, refreshments, and, most importantly, countless conversations that strengthened friendships within the growing community. Every activity, discussion, and celebration contributed to an atmosphere where everyone felt welcome to share their interests and connect with like-minded fans.",
          "The June BL Meetup 2025 reflected the spirit of the community — one that celebrates stories, music, creativity, and the friendships formed through shared passions. It was another step in the journey of building a space where every gathering creates memories that last well beyond the event itself."
        ],
        files: ["IMG_5832.jpg", "IMG_5833.jpg", "IMG_5834.JPEG", "IMG_5835.jpg", "IMG_5836.jpg", "IMG_5837.JPEG"]
      },
      {
        slug: "august-2025-bl-meetup",
        folder: "August BL Meetup 2025",
        title: "August BL Meetup 2025",
        dateLabel: "August 2025",
        sortKey: "2025-08",
        city: "Mumbai",
        status: "past",
        tagline: "100 members, Era Theme, Friendship Day.",
        description: [
          "The <strong>August BL Meetup 2025</strong> was a landmark celebration for the <strong>BLxKpopCrew</strong> community as we proudly marked the milestone of reaching <strong>100 community members</strong>. From a small gathering of fans to a growing community united by a shared love for BL and K-pop, this event celebrated not only our journey but also the friendships and memories that had been created along the way.",
          "With an elegant <strong>Era Theme</strong>, attendees embraced vintage-inspired fashion reminiscent of the 1940s and 1950s, bringing timeless charm and creativity to the event. The beautiful outfits perfectly complemented the atmosphere, making the meetup feel like a celebration of both classic style and modern fandom.",
          "The featured BL discussions revolved around <strong>Shine</strong> and <strong>My Most Beautiful Count</strong>, where attendees shared their thoughts on the stories, characters, memorable moments, and their expectations for the series. Alongside BL conversations, K-pop fans came together to discuss <strong>Run Jin</strong>, sharing their favourite performances, moments from the concert, and the excitement surrounding Jin's return to the stage. These discussions created a space where everyone could exchange recommendations, opinions, and celebrate the fandoms that brought them together.",
          "As the meetup coincided with <strong>Friendship Day</strong>, the celebration also focused on building new connections within the community. Every attendee received a friendship band and was encouraged to tie it on someone they had met during the event, creating opportunities to make new friends and strengthen existing bonds. A dedicated <strong>Friendship Day message poster</strong> allowed everyone to leave heartfelt notes, encouraging words, and messages of appreciation for fellow community members. By the end of the day, the poster had become a colourful collection of memories and kindness, reflecting the welcoming spirit of BLxKpopCrew.",
          "The event featured a variety of interactive games and activities that kept the excitement going throughout the day. Guests participated in guessing games, energetic rounds of Mafia, and one of the event's biggest highlights—the <strong>fashion design challenge</strong>. Using a selection of craft materials, teams designed unique outfits before presenting their creations in a couple-style fashion walk. The challenge quickly turned into a showcase of creativity, teamwork, and plenty of laughter, making it one of the most memorable moments of the meetup.",
          "The celebrations continued with a lively <strong>karaoke session</strong>, where attendees sang along to their favourite BL and K-pop songs. Whether performing confidently with the microphone or cheering from the audience, everyone joined in, creating an atmosphere filled with music, energy, and shared joy.",
          "As with every BLxKpopCrew gathering, the community concluded the event by continuing its cherished tradition of signing messages on the back of the event poster. Each signature and note became another page in the growing story of the community, preserving the memories of a day filled with laughter, creativity, and friendship.",
          "The August BL Meetup 2025 perfectly captured the spirit of <strong>BLxKpopCrew</strong>—a community where BL, K-pop, creativity, and meaningful friendships come together. Celebrating 100 members was more than reaching a milestone; it was a celebration of every person who helped shape the community into a welcoming home for fans, and a reminder that the best memories are the ones created together."
        ],
        files: ["IMG_5838.jpg", "IMG_5839.jpg", "IMG_5840.jpg", "IMG_5841.jpg", "IMG_5842.jpg", "IMG_5843.jpg", "IMG_5844.JPEG", "IMG_5845.JPEG", "IMG_5846.jpg", "IMG_5847.jpg", "IMG_5848.JPEG", "IMG_5849.jpg", "IMG_5850.jpg", "IMG_5851.jpg"]
      },
      {
        slug: "september-2025-bl-meetup",
        folder: "September BL Meetup 2025",
        title: "September BL Meetup 2025",
        dateLabel: "September 2025",
        sortKey: "2025-09",
        city: "Mumbai",
        status: "past",
        tagline: "BL Garba Night.",
        description: [
          "The <strong>September BL Meetup 2025</strong> brought the festive spirit to <strong>BLxKpopCrew</strong> with a vibrant <strong>BL Garba Night</strong>, celebrating the joy of the season while bringing together fans of BL and K-pop. Dressed in colourful festive attire, attendees embraced the theme with traditional outfits, creating an atmosphere filled with energy, culture, and celebration.",
          "The meetup featured engaging discussions on two BL titles—<strong>Khemjira</strong> and the Korean BL <strong>Mr. Pongduck 301</strong>. Fans exchanged their thoughts on the storylines, characters, and memorable moments while sharing expectations, recommendations, and theories with one another. These conversations encouraged everyone to discover new series and celebrate the diversity of stories within the BL genre.",
          "The day was packed with games and activities that encouraged everyone to participate. Community favourites such as <strong>Mafia</strong> returned, bringing plenty of laughter, friendly competition, and unforgettable moments as participants tried to outsmart one another.",
          "One of the biggest highlights of the meetup was the community's <strong>first-ever K-pop-style Garba</strong>. Traditional Garba steps blended with the energy of K-pop music, creating a unique fusion that perfectly represented the spirit of <strong>BLxKpopCrew</strong>. The dance floor quickly filled with enthusiastic participants, and what began as a fun experiment became one of the most memorable moments of the evening. It was a celebration of culture, music, and fandom unlike anything the community had experienced before.",
          "This meetup also introduced a tradition that would become a part of future <strong>BLxKpopCrew</strong> events—the <strong>BLxKpopCrew Community Awards</strong>. To recognize the enthusiasm and participation of attendees, special certificates were presented in fun categories such as <strong>Best Dressed</strong>, <strong>Best Energy</strong>, <strong>Game Champion</strong>, and other event-specific recognitions. These awards celebrated not only the winners but also the effort, creativity, and positive spirit that every participant brought to the meetup.",
          "A particularly heartwarming moment came when members surprised one of their friends with a birthday celebration during the event. Gathering together to cut a birthday cake reminded everyone how the community had evolved beyond a shared interest in BL and K-pop into a place where genuine friendships were formed and life's special moments were celebrated together.",
          "As with every BLxKpopCrew meetup, the event concluded with the community's cherished tradition of signing messages on the back of the event poster. Each signature, drawing, and heartfelt note became another page in the growing story of the community, preserving memories that attendees could look back on for years to come.",
          "The <strong>September BL Meetup 2025</strong> beautifully blended festive traditions with modern fandom, creating an experience that was uniquely <strong>BLxKpopCrew</strong>. Through engaging discussions, exciting games, cultural celebrations, community awards, dancing, and meaningful friendships, the meetup perfectly reflected the welcoming, creative, and inclusive spirit that continues to define the community."
        ],
        files: ["IMG_5852.jpg", "IMG_5853.JPEG", "IMG_5854.jpg", "IMG_5855.jpg", "IMG_5856.JPEG", "IMG_5857.jpg", "IMG_5858.jpg", "IMG_5859.jpg", "IMG_5860.jpg"]
      },
      {
        slug: "november-2025-bl-diwali-party",
        folder: "November BL Meetup 2025 – BL Diwali Party",
        title: "November BL Meetup 2025 – BL Diwali Party",
        dateLabel: "November 2025",
        sortKey: "2025-11",
        city: "Mumbai",
        status: "past",
        tagline: "BL Trivia Night, diyas, festive sweets.",
        description: [
          "The <strong>November BL Meetup 2025</strong> transformed the festive season into a memorable celebration with the <strong>BL Diwali Party</strong>. Bringing together the warmth of Diwali and the excitement of BL fandom, the event welcomed attendees dressed in <strong>traditional festive attire</strong>, filling the venue with vibrant colours, festive spirit, and a strong sense of togetherness.",
          "The meetup featured discussions on three diverse BL titles, showcasing the variety that the genre has to offer. Fans explored <strong>Head 2 Head</strong>, the Japanese comedy <strong>A Man Who Defies the World of BL</strong>, and the unique zombie-themed Thai BL <strong>Zomvivor</strong>. From sharing first impressions and favourite characters to discussing storytelling styles across different countries, the conversations encouraged attendees to discover new series while celebrating the diversity of BL.",
          "One of the biggest highlights of the event was the <strong>BL Trivia Night</strong>, where attendees were divided into teams to compete in an exciting series of quizzes and challenges. Covering everything from iconic scenes and memorable dialogues to actors, soundtracks, and series facts, the trivia competition sparked friendly rivalry and plenty of laughter. The teamwork, enthusiasm, and quick thinking displayed throughout the rounds made it one of the most engaging activities of the evening.",
          "The Diwali celebrations continued with traditional festivities that brought everyone together beyond the games. Attendees lit <strong>diyas</strong>, symbolising light, hope, and new beginnings, creating a warm and welcoming atmosphere throughout the celebration. The evening also included festive fireworks, allowing everyone to enjoy the joy and excitement that Diwali brings while creating lasting memories with fellow community members.",
          "To embrace the spirit of the festival, winners of the various games and activities were presented with <strong>traditional Diwali sweet boxes</strong> as prizes. This thoughtful touch reflected the customs of the season, making the rewards feel even more meaningful while adding to the festive experience.",
          "As with every <strong>BLxKpopCrew</strong> gathering, the event concluded with the community's cherished tradition of signing messages on the back of the event poster. Filled with heartfelt wishes, festive greetings, and memorable moments from the day, the poster became another treasured keepsake in the growing history of the community.",
          "The <strong>November BL Meetup 2025 – BL Diwali Party</strong> perfectly blended cultural traditions with the shared love for BL, creating a celebration that was festive, engaging, and full of joy. Through thoughtful discussions, exciting trivia, traditional celebrations, and meaningful connections, the event highlighted what makes <strong>BLxKpopCrew</strong> special—a community where every festival becomes an opportunity to celebrate together."
        ],
        files: ["IMG_5866.jpg", "IMG_5867.jpg", "IMG_5868.jpg", "IMG_5869.jpg", "IMG_5872.JPEG", "IMG_5873.JPEG"]
      },
      {
        slug: "december-2025-bl-gala-night",
        folder: "December BL Meetup 2025 – BL Gala Night & One-Year Anniversary Celebration",
        title: "December BL Meetup 2025 – BL Gala Night & One-Year Anniversary Celebration",
        dateLabel: "December 2025",
        sortKey: "2025-12",
        city: "Mumbai",
        status: "past",
        tagline: "One-year anniversary, BL Monopoly debut.",
        description: [
          "The <strong>December BL Meetup 2025</strong> was one of the most significant milestones in the journey of <strong>BLxKpopCrew</strong>, as the community came together to celebrate its <strong>first anniversary</strong>. Coinciding with the festive Christmas season, the event was transformed into a glamorous <strong>BL Gala Night</strong>, celebrating not only a year of unforgettable memories but also the incredible people who had helped shape the community from the very beginning.",
          "With a gala-inspired atmosphere, attendees gathered for an evening dedicated to celebrating friendships, achievements, and the shared passion that had brought everyone together over the past year. The celebration reflected how far <strong>BLxKpopCrew</strong> had come—from a small group of fans to a thriving community connected by BL, K-pop, and genuine friendships.",
          "One of the most memorable moments of the evening was the <strong>One-Year Anniversary Awards Ceremony</strong>. Every attendee received a <strong>commemorative one-year anniversary coin</strong>, accompanied by a <strong>certificate of appreciation</strong>, serving as a keepsake to honour their contribution to the community's first year. Rather than recognizing only a few individuals, the ceremony celebrated every member who had been part of the journey, making everyone feel valued and included in this milestone celebration.",
          "Adding to the festive spirit, the community hosted its annual <strong>Secret Santa</strong> gift exchange. Members exchanged thoughtfully chosen presents, shared heartfelt messages, and created joyful moments that reflected the warmth and generosity of the holiday season. The activity strengthened friendships while adding an element of surprise and excitement to the celebration.",
          "The event also introduced another BLxKpopCrew first—the debut of the community's original <strong>BL Monopoly</strong>. Designed especially for the meetup, the game transformed familiar Monopoly gameplay into a BL-themed experience filled with references that fans could enjoy together. It quickly became one of the biggest highlights of the event, with teams enthusiastically competing, strategizing, and sharing plenty of laughs throughout the game.",
          "Alongside BL Monopoly, attendees participated in a variety of team-based games and interactive activities that encouraged collaboration, friendly competition, and plenty of memorable moments. The featured BL discussion of the meetup focused on the Korean BL <strong>Thundercloud Rainstorm</strong>, where fans explored the series, discussed its storyline and characters, and exchanged recommendations and opinions in the welcoming atmosphere that defines every BLxKpopCrew gathering.",
          "As with every meetup, the event concluded with the community's cherished tradition of signing messages on the back of the event poster. Looking back on a full year of events, friendships, and unforgettable memories, the poster became a heartfelt time capsule filled with gratitude, encouragement, and excitement for everything that lay ahead.",
          "The <strong>December BL Meetup 2025 – BL Gala Night & One-Year Anniversary Celebration</strong> was more than an anniversary event—it was a celebration of every member, every friendship, and every memory that had made <strong>BLxKpopCrew</strong> what it had become. As the community stepped into its second year, the gala served as a reminder that while the milestones were worth celebrating, it was the people behind them who truly made the journey special."
        ],
        files: ["IMG_5874.JPEG", "IMG_5875.JPEG", "IMG_5876.JPEG", "IMG_5878.jpg", "IMG_5879.jpg", "IMG_5880.jpg", "IMG_5881.jpg", "IMG_5882.jpg", "IMG_5883.jpg", "IMG_5884.JPEG", "IMG_5885.jpg", "IMG_5886.jpg"]
      },
      {
        slug: "march-2026-love-in-the-air",
        folder: "March BL Meetup 2026 – Love in the Air",
        title: "March BL Meetup 2026 – Love in the Air",
        dateLabel: "March 2026",
        sortKey: "2026-03",
        city: "Mumbai",
        status: "past",
        tagline: "BTS Comeback Celebration — Arirang.",
        description: [
          "After a brief break, <strong>BLxKpopCrew</strong> returned with the <strong>March BL Meetup 2026</strong>, bringing together fans for an event that celebrated both the excitement of BL and the long-awaited return of BTS. Centered around the theme <strong>Love in the Air</strong>, the meetup created a warm and cheerful atmosphere where attendees could reconnect, make new memories, and share the excitement surrounding their favourite fandoms.",
          "The BL discussions for the meetup featured <strong>Romance Cameo</strong> and <strong>Only Friends: Ray</strong>. Attendees explored the storylines, characters, memorable moments, and their expectations while exchanging recommendations and different perspectives. As always, the discussions encouraged everyone to discover new series and appreciate the wide variety of stories within the BL genre.",
          "Throughout the day, participants enjoyed a range of interactive games that have become a signature part of every <strong>BLxKpopCrew</strong> gathering. Fans tested their knowledge through BL guessing games, worked together in fun challenges, and enjoyed plenty of laughter through friendly competition. These activities created opportunities for both new and returning members to connect with one another in a relaxed and welcoming environment.",
          "Adding to the excitement, the meetup also doubled as a <strong>BTS Comeback Celebration</strong>, bringing ARMYs together to celebrate one of the most anticipated moments of the year. Members gathered to listen to tracks from BTS's latest album, <strong>Arirang</strong>, sharing their first impressions, favourite songs, and the emotions the comeback brought after the group's return. The celebration also included BTS-themed games and a special cake-cutting ceremony, allowing everyone to mark the occasion together and create another memorable chapter in the community's journey.",
          "As with every meetup, attendees continued the tradition of signing messages on the back of the event poster, leaving behind heartfelt notes, memories, and well wishes that captured the spirit of the day.",
          "The <strong>March BL Meetup 2026 – Love in the Air</strong> reflected everything that makes <strong>BLxKpopCrew</strong> special—a welcoming space where fans can celebrate stories, music, creativity, and friendships together. By combining meaningful BL discussions with the joy of a BTS comeback celebration, the event offered an unforgettable experience that perfectly represented the diverse interests of the community."
        ],
        files: ["IMG_5887.jpg", "IMG_5888.jpg", "IMG_5889.jpg", "IMG_5891.jpg", "IMG_5892.jpg", "IMG_5893.jpg", "IMG_5894.jpg", "IMG_5895.jpg", "IMG_5896.jpg", "IMG_5897.jpg", "IMG_5898.jpg"]
      },
      {
        slug: "june-2026-delhi-pride-edition",
        folder: "June Community Meetup 2026 – Delhi Pride Edition",
        title: "June Community Meetup 2026 – Delhi Pride Edition",
        dateLabel: "June 2026",
        sortKey: "2026-06",
        city: "Delhi",
        status: "past",
        tagline: "BLxKpopCrew's first Delhi meetup.",
        description: [
          "The <strong>June Community Meetup 2026 – Delhi Pride Edition</strong> marked an exciting milestone as <strong>BLxKpopCrew</strong> hosted its <strong>first-ever community meetup in Delhi</strong>. Celebrating <strong>Pride Month</strong>, the event brought together BL fans in the capital, extending the community's reach beyond Mumbai and creating new opportunities for members to connect in person.",
          "Designed as a relaxed and creative gathering, the Delhi meetup focused on encouraging interaction through hands-on activities and community bonding. One of the highlights was the <strong>DIY photocard holder decorating activity</strong>, where attendees personalized their own holders using a variety of decorative materials. The activity allowed everyone to showcase their creativity while creating a unique keepsake to remember the day.",
          "The event also featured BL-themed games and an engaging <strong>BL Trivia</strong> session, where participants tested their knowledge of series, characters, actors, and memorable moments. The friendly competition sparked conversations, laughter, and new friendships, creating an atmosphere that reflected the welcoming nature of the BLxKpopCrew community.",
          "While Delhi focused on creative workshops and community interaction, the <strong>Mumbai Pride Meetup</strong> was taking place simultaneously with BL discussions, themed activities, and the community's first-ever BL March. Together, the two events represented the first time BLxKpopCrew celebrated Pride Month across multiple cities, bringing members together under one shared vision despite being miles apart.",
          "As with every BLxKpopCrew gathering, attendees ended the event by creating memories that reflected the warmth and inclusivity of the community. The Delhi meetup proved that the spirit of BLxKpopCrew could thrive anywhere people came together with a shared love for BL, K-pop, creativity, and meaningful friendships.",
          "The <strong>June Community Meetup 2026 – Delhi Pride Edition</strong> was not only the beginning of BLxKpopCrew's journey in Delhi but also an important chapter in the community's expansion. It demonstrated that no matter the city, the values of acceptance, creativity, and connection remain at the heart of every BLxKpopCrew event."
        ],
        files: ["IMG_4480.jpg", "IMG_4482.jpg", "IMG_4503.jpg", "IMG_4511.JPG.jpeg", "IMG_4522.JPG.jpeg", "IMG_4533.JPG.jpeg", "IMG_4544.JPG.jpeg", "IMG_4546.JPG.jpeg"]
      },
      {
        slug: "july-2026-bl-workshop-edition",
        folder: "July BL Meetup 2026 – BL Workshop Edition",
        title: "July BL Meetup 2026 – BL Workshop Edition",
        dateLabel: "July 2026",
        sortKey: "2026-07",
        city: "Mumbai",
        status: "past",
        tagline: "DIY workshops, BL Talks, a letter to Cooheart.",
        description: [
          "The <strong>July BL Meetup 2026 – BL Workshop Edition</strong> introduced a fresh and creative format for <strong>BLxKpopCrew</strong>, transforming the traditional community meetup into an immersive experience where fans could not only celebrate BL but also express their creativity through interactive workshops and activities. The event encouraged attendees to explore different aspects of fandom while creating keepsakes, sharing ideas, and connecting with fellow community members.",
          "The featured BL discussions focused on <strong>Peach and Me</strong> and <strong>The Prosecutor's Proposal</strong>, giving attendees the opportunity to discuss the storylines, characters, memorable moments, and their thoughts on the series. As always, the conversations were filled with recommendations, theories, and enthusiastic discussions that reflected the community's passion for BL.",
          "Creativity took centre stage with a variety of <strong>DIY workshops</strong> throughout the day. Attendees participated in <strong>canvas painting</strong>, <strong>bookmark painting and decoration</strong>, and <strong>photocard holder decorating</strong>, designing personalized creations that they could take home as souvenirs. These activities encouraged self-expression while giving members the chance to relax, interact, and admire one another's artistic ideas.",
          "One of the unique additions to the meetup was the introduction of <strong>BL Talks</strong>, where attendees shared their opinions, recommendations, and experiences in front of the camera through short community interviews. These conversations captured the diverse voices within BLxKpopCrew and became a wonderful way to preserve the thoughts and memories of members while strengthening the sense of community.",
          "The workshop edition also featured a <strong>BL Script Writing Challenge</strong>, inviting participants to step into the role of storytellers by developing their own BL concepts and series ideas. From creating unique characters to outlining plots and pitching original stories, the activity encouraged creativity and gave attendees a glimpse into the process of bringing a BL series to life.",
          "A particularly memorable moment of the event was the community's opportunity to send a <strong>letter to Cooheart</strong>. On the very same day that he was attending a fan meeting in Bengaluru, BLxKpopCrew's heartfelt message was delivered to him—and he saw it. It became an unforgettable moment for the community, making members feel connected to an artist who had inspired so many of them and creating a memory that would remain special for years to come.",
          "The meetup also featured a variety of games, interactive challenges, and multiple community stalls, giving attendees plenty to explore throughout the day. The expanded event format allowed members to discover new experiences while supporting creators and participating in activities beyond the traditional meetup structure.",
          "As with every <strong>BLxKpopCrew</strong> gathering, the event concluded with the community's signature tradition of signing messages on the back of the event poster, preserving another chapter in the ever-growing story of the community.",
          "The <strong>July BL Meetup 2026 – BL Workshop Edition</strong> showcased how BLxKpopCrew continues to evolve by combining creativity, community engagement, and meaningful fan experiences. Through workshops, storytelling, interactive games, and a heartfelt connection with <strong>Cooheart</strong>, the event celebrated not just a shared love for BL but the creativity and friendships that continue to bring the community together."
        ],
        files: ["IMG_5355.jpg", "IMG_5360.jpg", "IMG_5367.JPG.jpeg", "IMG_5376.jpg", "IMG_5389.jpg", "IMG_5405.jpg", "IMG_5412.jpg", "IMG_5423.jpg", "IMG_5490.JPG.jpeg"]
      },
      {
        slug: "june-2026-mumbai-pride-edition",
        folder: "June Community Meetup 2026 – Mumbai Pride Edition",
        title: "June Community Meetup 2026 – Mumbai Pride Edition",
        dateLabel: "June 2026",
        sortKey: "2026-06-21",
        city: "Mumbai",
        status: "past",
        tagline: "Pride Month, couple yoga, the first-ever BL March.",
        description: [
          "The <strong>June Community Meetup 2026 – Mumbai Pride Edition</strong> marked a historic milestone for <strong>BLxKpopCrew</strong> as the community celebrated <strong>Pride Month</strong> with one of its most meaningful events to date. For the first time in the community's journey, Pride Month celebrations extended beyond a single city, with <strong>simultaneous meetups in Mumbai and Delhi</strong>, allowing even more fans to be part of the experience.",
          "The Mumbai gathering focused on celebrating love in all its forms through meaningful discussions, interactive activities, and shared experiences. The featured BL discussions centred around <strong>Ticket to Heaven</strong> and <strong>Love Upon a Time</strong>, where attendees explored the themes, characters, emotional moments, and storytelling while exchanging recommendations and perspectives with fellow fans.",
          "As the meetup coincided with <strong>International Yoga Day</strong>, the community introduced a fun BL-inspired twist by organizing <strong>couple yoga challenges</strong>. Participants teamed up to recreate yoga poses, resulting in plenty of laughter, teamwork, and unforgettable moments. The activity quickly became one of the highlights of the day, encouraging attendees to step out of their comfort zones while working together.",
          "The event also featured a variety of BL-themed games and interactive activities that brought everyone together through friendly competition and teamwork. Another landmark moment came with the launch of the community's <strong>first-ever BL March</strong>. More than just an activity, it symbolized visibility, inclusivity, and pride, giving members an opportunity to celebrate the values of acceptance and representation that have always been at the heart of BLxKpopCrew.",
          "While Mumbai celebrated with screenings, discussions, and large-scale activities, the community also proudly hosted its <strong>first Delhi Pride Meetup</strong>, allowing members in another city to experience the same welcoming and inclusive spirit that defines BLxKpopCrew.",
          "As always, the meetup concluded with the community's cherished tradition of signing messages on the back of the event poster, preserving another chapter in the growing story of BLxKpopCrew.",
          "The <strong>June Community Meetup 2026 – Mumbai Pride Edition</strong> was more than an event—it was a celebration of diversity, representation, and the friendships that continue to bring the community together. It marked an important step in BLxKpopCrew's journey and demonstrated how the community continues to grow while staying true to its values of inclusivity, creativity, and connection."
        ],
        files: ["IMG_4329.jpg", "IMG_4347.jpg", "IMG_4359.jpg", "IMG_4367.JPG.jpeg", "IMG_4393.jpg", "IMG_4441.JPG.jpeg", "IMG_4467.jpg"]
      }
    ],

    kpop: [
      {
        slug: "bts-army-day-2025",
        folder: "BTS ARMY Day Celebration 2025",
        title: "BTS ARMY Day Celebration 2025",
        dateLabel: "2025",
        sortKey: "2025-08",
        city: "Mumbai",
        status: "past",
        tagline: "Celebrating BTS and the global ARMY community.",
        description: [
          "The <strong>BTS ARMY Day Celebration 2025</strong> was a special gathering dedicated to celebrating the incredible journey of <strong>BTS</strong> and the global ARMY community. Organized by <strong>BLxKpopCrew</strong>, the event brought fans together for an afternoon filled with music, memories, and activities that honored the bond shared between BTS and their fans.",
          "Throughout the celebration, attendees revisited some of BTS's most iconic songs, performances, and milestones, sharing personal stories about how the group had inspired them over the years. The event created a welcoming space where both long-time ARMYs and newer fans could connect through their shared appreciation for BTS's music, artistry, and message.",
          "A highlight of the celebration was the <strong>BTS-themed games and interactive activities</strong>, where fans tested their knowledge of the group through quizzes, challenges, and fun competitions. Whether identifying songs, recalling memorable moments, or participating in team-based games, the activities kept the energy high while encouraging everyone to interact and make new friends.",
          "To mark the occasion, the community came together for a <strong>cake-cutting ceremony</strong>, celebrating ARMY Day and the lasting impact BTS has had on millions of people around the world. The celebration continued with fan chants, sing-alongs, and the sharing of favourite songs, creating an atmosphere filled with excitement and appreciation.",
          "As with every BLxKpopCrew event, attendees had the opportunity to create lasting memories through conversations, photographs, and shared experiences with fellow fans. More than just a celebration, the event reflected the sense of belonging and friendship that has always been at the heart of the community.",
          "The <strong>BTS ARMY Day Celebration 2025</strong> was a heartfelt tribute to the artists and the fandom that continue to inspire people across the world. Through music, laughter, and meaningful connections, the event celebrated not only BTS but also the community that has grown around them, making it a memorable chapter in the journey of <strong>BLxKpopCrew</strong>."
        ],
        files: ["IMG_5899.JPEG", "IMG_5900.jpg"]
      },
      {
        slug: "bts-comeback-party-2026",
        folder: "BTS Comeback Party 2026",
        title: "BTS Comeback Party 2026",
        dateLabel: "2026",
        sortKey: "2026-04",
        city: "Mumbai",
        status: "past",
        tagline: "First group listening session of the new album.",
        description: [
          "The <strong>BTS Comeback Party 2026</strong> was a celebration filled with excitement, anticipation, and unforgettable moments as <strong>BLxKpopCrew</strong> came together to welcome the release of BTS's highly anticipated new album. Bringing ARMYs together under one roof, the event created a space where fans could experience the comeback collectively, share their reactions, and celebrate another milestone in BTS's journey.",
          "One of the most anticipated moments of the event was the <strong>first group listening session</strong> of the new album. As each track played, attendees shared their initial thoughts, discussed favourite lyrics and melodies, and exchanged theories about the album's concept and storytelling. The listening session allowed fans to experience the comeback together, making every song even more memorable through the excitement and emotions shared within the community.",
          "The celebration also featured a variety of <strong>BTS-themed games and interactive activities</strong>, giving attendees the opportunity to test their knowledge of the group's music, albums, performances, and memorable moments. Friendly competitions, laughter, and enthusiastic participation created a lively atmosphere that reflected the joy of celebrating a comeback together.",
          "To mark the special occasion, the community gathered for a <strong>BTS-themed cake-cutting ceremony</strong>, followed by sing-alongs and fan chants that filled the venue with energy and excitement. Fans celebrated not only the release of new music but also the journey BTS and ARMY have shared over the years.",
          "Beyond the activities, the comeback party became a place where fans connected over their shared excitement, exchanged photocards, discussed comeback concepts, and made new friendships with fellow ARMYs. Whether attending with friends or joining alone, everyone became part of a welcoming community brought together by a common love for BTS.",
          "The <strong>BTS Comeback Party 2026</strong> was more than a listening event—it was a celebration of music, friendship, and the unique experience of witnessing a new BTS era together. The event reflected BLxKpopCrew's commitment to creating meaningful fan experiences where every comeback becomes a memory shared by the community."
        ],
        files: ["IMG_5901.jpg", "IMG_5903.JPEG", "IMG_5904.JPEG"]
      }
    ],

    collab: [
      {
        slug: "lol-fan-fest-live-screening-2026",
        folder: "LOL Fan Fest Live Screening 2026",
        title: "LOL Fan Fest Live Screening 2026",
        dateLabel: "24 May 2026",
        sortKey: "2026-05-24",
        city: "Mumbai",
        venue: "To Dance Studio, Andheri East",
        partner: "ZYNK Events",
        status: "past",
        tagline: "Race Day theme, GMMTV LOL Fan Fest.",
        description: [
          "The <strong>LOL Fan Fest Live Screening 2026</strong> marked one of <strong>BLxKpopCrew's</strong> first large-scale collaborative events, bringing together BL fans for a shared viewing experience of <strong>GMMTV's Laugh Out Loud (LOL) Fan Fest</strong>. Organized in collaboration with <strong>ZYNK Events</strong>, the event celebrated the excitement of Thai BL while creating opportunities for fans to connect, interact, and enjoy the experience as a community.",
          "Inspired by the event's energetic atmosphere, the meetup embraced a <strong>Race Day</strong> theme, encouraging attendees to arrive in <strong>sporty and racing-inspired outfits</strong>. The creative dress code added to the excitement, with fans enthusiastically participating and showcasing their own interpretations of the theme.",
          "The live screening allowed attendees to experience the performances, interactions, and memorable moments of the <strong>LOL Fan Fest</strong> together on the big screen. Watching alongside fellow fans amplified every emotional scene, exciting performance, and fan-favourite moment, making the event feel like a true community celebration rather than simply a screening.",
          "Beyond the screening, the event featured a variety of <strong>interactive games</strong>, fun community activities, and giveaways that kept attendees engaged throughout the day. These activities encouraged both new and returning members to interact, make friends, and strengthen the sense of community that has always been central to <strong>BLxKpopCrew</strong>.",
          "The venue also hosted a selection of <strong>community and food stalls</strong>, giving attendees the opportunity to explore unique merchandise, enjoy refreshments, and support participating vendors while taking breaks between activities. The addition of stalls created a lively festival atmosphere, allowing fans to spend the entire event immersed in the BL community experience.",
          "One of the greatest achievements of the collaboration was the opportunity to bring together fans from different communities under one roof. Working alongside <strong>ZYNK Events</strong>, the event successfully created a welcoming environment where attendees could celebrate their shared love for Thai BL, participate in engaging activities, and build new friendships that extended beyond the event itself.",
          "The <strong>LOL Fan Fest Live Screening 2026</strong> demonstrated the power of collaboration within the fan community. Through an exciting combination of live entertainment, themed activities, giveaways, and meaningful interactions, the event became a memorable celebration of fandom and an important milestone in <strong>BLxKpopCrew's</strong> growing journey of collaborative events."
        ],
        files: ["IMG_3286.jpg", "IMG_3301.jpg", "IMG_3315.JPG.jpeg", "IMG_3318.jpg", "IMG_3351.jpg", "IMG_3367.jpg", "IMG_3397.jpg", "IMG_3444.jpg", "IMG_3466.JPG.jpeg", "IMG_3475.jpg"]
      },
      {
        slug: "bts-festa-2026-13th-anniversary",
        folder: "BTS Festa 2026 – 13th Anniversary Celebration",
        title: "BTS Festa 2026 – 13th Anniversary Celebration",
        dateLabel: "14 June 2026",
        sortKey: "2026-06-14",
        city: "Mumbai",
        venue: "Andheri, Mumbai",
        partner: "HALLYKORE",
        status: "past",
        tagline: "13 years of BTS, hosted with HALLYKORE.",
        description: [
          "The <strong>BTS Festa 2026 – 13th Anniversary Celebration</strong> was a heartfelt tribute to the journey of BTS and the global ARMY community. Organized by <strong>BLxKpopCrew</strong> in collaboration with <strong>HALLYKORE</strong>, the event brought fans together to celebrate <strong>BTS's 13th debut anniversary</strong>, creating a full day dedicated to music, memories, creativity, and community.",
          "The celebration began with a special <strong>BTS listening session</strong>, where attendees experienced some of the group's most beloved songs together. Throughout the day, fans revisited iconic music videos, memorable concert performances, and special BTS moments that have defined the group's remarkable journey. Watching these moments as a community created an emotional and nostalgic atmosphere, with fans sharing stories about their favourite eras, performances, and memories connected to BTS.",
          "Adding a creative touch to the celebration, attendees participated in a <strong>canvas painting workshop</strong>, allowing everyone to create artwork inspired by BTS. The activity encouraged fans to express their creativity while designing personalised keepsakes that commemorated the anniversary celebration.",
          "The event then transitioned into a series of energetic <strong>team-based activities</strong>, where participants were divided into groups and competed in a variety of games and challenges. From relay races to a fun-filled <strong>Red Light, Green Light</strong> challenge, the activities encouraged teamwork, friendly competition, and plenty of laughter, helping both new and returning members connect with one another.",
          "Throughout the venue, attendees could also explore <strong>community stalls</strong>, interact with fellow fans, and capture memories at the <strong>interactive photo booth</strong>, which quickly became one of the event's most popular attractions. These spaces encouraged conversations, photographs, and the exchange of photocards and experiences, making the celebration feel even more immersive.",
          "More than just an anniversary event, <strong>BTS Festa 2026</strong> celebrated the bond between BTS and ARMY—a relationship built on music, inspiration, and shared memories. By bringing fans together in one space, the event reflected the welcoming spirit of both <strong>BLxKpopCrew</strong> and <strong>HALLYKORE</strong>, creating an environment where everyone could celebrate their love for BTS.",
          "The <strong>BTS Festa 2026 – 13th Anniversary Celebration</strong> was a day filled with music, creativity, games, and unforgettable moments. Through meaningful activities and shared experiences, the event honored thirteen incredible years of BTS while creating new memories that attendees will cherish for years to come."
        ],
        files: ["IMG_3920.jpg", "IMG_3931.jpg", "IMG_3963.jpg", "IMG_3971.jpg", "IMG_3977.jpg", "IMG_4008.jpg", "IMG_4020.jpg", "IMG_4046.jpg", "IMG_4051.jpg", "IMG_4075.jpg"]
      }
    ],

    popup: [
      {
        slug: "hybe-pop-up-mumbai",
        folder: "HYBE Pop-Up Mumbai",
        title: "HYBE Pop-Up Mumbai",
        dateLabel: "May 2025",
        sortKey: "2025-05",
        city: "Mumbai",
        status: "past",
        tagline: "ENHYPEN giveaway, message wall, met HYBE India's CEO.",
        description: [
          "The <strong>HYBE Pop-Up Mumbai</strong> marked a significant milestone for the K-pop community in India, as it was one of the first large-scale events organized by a major K-pop entertainment company in the country. Held as part of <strong>HYBE's India audition and promotional campaign</strong>, the pop-up brought fans together for an immersive experience celebrating HYBE artists, music, and fandom culture.",
          "For <strong>BLxKpopCrew</strong>, the event was an exciting opportunity to participate in this landmark occasion and connect with fellow K-pop fans from across the city. To make the experience even more memorable, the community organized an <strong>official ENHYPEN photocard and postcard giveaway</strong>, distributing collectibles and freebies to attendees while meeting both familiar and new faces throughout the day.",
          "The pop-up featured a variety of engaging experiences, including live performances, interactive displays, themed installations, and official merchandise showcases. Fans also had the opportunity to explore the latest official BTS releases, including displays dedicated to the group's newest album, making the event a must-visit destination for HYBE fans.",
          "One of the most meaningful attractions was the <strong>message wall</strong>, where attendees could write heartfelt notes and messages for their favourite HYBE artists. Filled with words of encouragement, appreciation, and love from fans, the wall became a colourful reflection of the passion and unity within the Indian K-pop community.",
          "A particularly memorable moment for <strong>BLxKpopCrew</strong> was the opportunity to meet <strong>Damien Woochang Lee, CEO of HYBE India</strong>. The interaction made the event even more special, representing a meaningful connection between the growing Indian fan community and one of the leading names behind HYBE's expansion in the region.",
          "Throughout the day, the atmosphere was filled with excitement as fans explored the pop-up, participated in activities, exchanged photocards, and celebrated their favourite artists together. The event highlighted the increasing presence of K-pop in India and showcased the enthusiasm of the country's ever-growing fan community.",
          "The <strong>HYBE Pop-Up Mumbai</strong> was more than just a promotional event—it represented an important milestone in the growth of K-pop culture in India. For <strong>BLxKpopCrew</strong>, it was an unforgettable experience that combined community engagement, meaningful interactions, and the excitement of being part of a historic moment for Indian K-pop fans."
        ],
        files: ["IMG_2802.jpg", "IMG_2805.jpg", "IMG_2809.jpg", "IMG_2825.jpg", "IMG_2955.jpg", "IMG_2973.jpg", "IMG_2986.jpg", "IMG_3008.JPG.jpeg"]
      },
      {
        slug: "hybe-cine-fest-2025",
        folder: "HYBE Cine Fest 2025",
        title: "HYBE Cine Fest 2025",
        dateLabel: "2025",
        sortKey: "2025-06",
        city: "Mumbai",
        status: "past",
        tagline: "One of the crew's earliest outings.",
        description: [
          "The <strong>HYBE Cine Fest 2025</strong> marked one of <strong>BLxKpopCrew's</strong> earliest community outings, bringing fans together to experience the excitement of HYBE artists on the big screen. As part of a special theatrical screening series featuring concerts and performances from artists such as <strong>BTS</strong>, <strong>SEVENTEEN</strong>, and <strong>ENHYPEN</strong>, the event provided fans with the opportunity to celebrate their favourite groups in a cinema setting alongside fellow enthusiasts.",
          "For this outing, <strong>BLxKpopCrew</strong> attended the <strong>BTS concert screening</strong>, turning a regular movie screening into a memorable community experience. Watching the concert together amplified every performance, emotional moment, and iconic stage, allowing fans to celebrate as one collective fandom.",
          "One of the most memorable aspects of the experience was the enthusiastic <strong>fan chants</strong> that echoed throughout the theatre. Members sang along to their favourite songs, cheered during performances, and recreated the concert atmosphere, making the screening feel as immersive and exciting as attending a live show.",
          "To make the gathering even more special, community members exchanged and distributed <strong>freebies</strong>, giving attendees small keepsakes to remember the day. The thoughtful gifts reflected the spirit of K-pop fandom, where sharing and celebrating together has always been an important tradition.",
          "The outing concluded with a <strong>group photograph</strong>, capturing the excitement of everyone who came together to celebrate their shared love for BTS. More than just a picture, it became a lasting memory of one of BLxKpopCrew's earliest K-pop community experiences.",
          "The <strong>HYBE Cine Fest 2025</strong> demonstrated that some of the best fan experiences are created not only on concert stages but also through the people who share them. By coming together to watch, sing, cheer, and celebrate, the event strengthened the bonds within the community and highlighted BLxKpopCrew's commitment to creating meaningful experiences for K-pop fans both inside and outside its own events."
        ],
        files: ["IMG_5905.jpg", "IMG_5906.jpg", "IMG_5907.jpg", "IMG_5909.jpg", "IMG_5911.jpg"]
      },
      {
        slug: "k-harmony-festa-2025",
        folder: "K-Harmony Festa 2025",
        title: "K-Harmony Festa 2025",
        dateLabel: "2025",
        sortKey: "2025-07",
        city: "Mumbai",
        status: "past",
        tagline: "Embassy of Korea x KTO x Maharashtra Tourism, YOUNITE live.",
        description: [
          "The <strong>K-Harmony Festa 2025</strong> was one of Mumbai's biggest celebrations of Korean culture, bringing together fans of K-pop, Korean entertainment, food, travel, and culture for a vibrant day of performances and cultural experiences. Organized by the <strong>Embassy of the Republic of Korea</strong>, the <strong>Korea Tourism Organization (KTO)</strong>, and <strong>Maharashtra Tourism</strong>, the festival marked the return of a large-scale Korean cultural event to the city, attracting enthusiasts from across the region.",
          "The event began with an inaugural ceremony led by representatives of the <strong>Embassy of the Republic of Korea</strong>, who officially welcomed attendees and highlighted the growing cultural exchange between India and South Korea. Their opening address set the tone for a day dedicated to celebrating Korean culture and strengthening the bond between the two countries.",
          "One of the biggest highlights of the festival was the live performance by the K-pop boy group <strong>YOUNITE</strong>. Their energetic stage presence, powerful performances, and interaction with fans created an unforgettable atmosphere, making it one of the most anticipated moments of the event.",
          "Beyond the performances, <strong>K-Harmony Festa</strong> offered visitors an immersive Korean cultural experience through interactive activities, tourism showcases, cultural exhibits, and opportunities to explore different aspects of Korean traditions and contemporary entertainment. The festival created a lively environment where fans could connect with one another while celebrating their shared love for Korean culture.",
          "For <strong>BLxKpopCrew</strong>, the event was an opportunity to be part of one of Mumbai's most significant Korean cultural celebrations. Community members came together to enjoy the performances, explore the festival, support the artists, and create lasting memories with fellow K-pop fans. It was another step in strengthening the community's connection with the wider Korean cultural scene in India.",
          "The <strong>K-Harmony Festa 2025</strong> beautifully showcased the growing influence of Korean culture in India while highlighting the power of music and cultural exchange in bringing people together. Through inspiring performances, meaningful experiences, and unforgettable moments, the festival became an important milestone in <strong>BLxKpopCrew's</strong> journey of participating in major K-culture events."
        ],
        files: ["IMG_5912.JPEG", "IMG_5913.JPEG", "IMG_5914.jpg", "IMG_5915.JPEG", "IMG_5916.jpg", "IMG_5917.JPEG", "IMG_5918.jpg"]
      },
      {
        slug: "arirang-live-screening",
        folder: "ARIRANG Live Screening",
        title: "ARIRANG Live Screening",
        dateLabel: "",
        sortKey: "2025-08",
        city: "Mumbai",
        status: "past",
        tagline: "A concert broadcast live from Japan, watched together.",
        description: [
          "The <strong>ARIRANG Live Screening</strong> brought <strong>BLxKpopCrew</strong> members together for a shared concert experience, allowing fans in Mumbai to watch a special performance that was broadcast globally from <strong>Japan</strong>. The screening gave attendees the opportunity to experience the excitement of the concert on the big screen while celebrating alongside fellow fans, creating an atmosphere that closely resembled being at the live event itself.",
          "For <strong>BLxKpopCrew</strong>, the screening was more than just watching a concert—it was about experiencing every performance together as a community. From cheering during favourite songs to sharing reactions throughout the show, the collective energy of the audience made the event even more memorable.",
          "To make the occasion extra special, attendees received <strong>community freebies</strong>, giving everyone a small keepsake to remember the day. The exchange of gifts, conversations before and after the screening, and group interactions reflected the welcoming and inclusive spirit that defines every BLxKpopCrew outing.",
          "Throughout the screening, fans immersed themselves in the performances, celebrating every stage, visual, and musical moment together. Watching the concert with fellow fans transformed the experience into a true community celebration, where excitement, nostalgia, and shared enthusiasm filled the theatre.",
          "The outing concluded with group photographs and memorable conversations, capturing another special chapter in <strong>BLxKpopCrew's</strong> journey of participating in K-pop experiences across Mumbai.",
          "The <strong>ARIRANG Live Screening</strong> demonstrated how music has the power to bring people together, regardless of distance. By gathering as a community to watch a globally broadcast concert, <strong>BLxKpopCrew</strong> once again celebrated not only the artists on screen but also the friendships and memories created through a shared love for K-pop."
        ],
        files: ["IMG_2061.JPG.jpeg", "IMG_2068.JPG.jpeg", "IMG_2074.jpg", "IMG_2079.jpg", "IMG_2119.JPG.jpeg", "IMG_2146.jpg"]
      },
      {
        slug: "japan-matsuri",
        folder: "Japan Matsuri",
        title: "Japan Matsuri",
        dateLabel: "",
        sortKey: "2025-09",
        city: "Mumbai",
        status: "past",
        tagline: "With the Embassy of Japan, plus Anime Fest.",
        description: [
          "The <strong>Japan Matsuri</strong> was a vibrant cultural festival that celebrated the rich traditions, heritage, and contemporary culture of Japan. Organized with the support of the <strong>Embassy of Japan</strong>, the event brought together enthusiasts of Japanese culture for a day filled with cultural showcases, performances, exhibitions, and interactive experiences that highlighted the diversity of Japan.",
          "For <strong>BLxKpopCrew</strong>, the festival was an opportunity to explore a culture that has greatly influenced Asian entertainment and fandoms worldwide. Community members attended together, discovering different aspects of Japanese traditions while enjoying the lively atmosphere created throughout the festival.",
          "One of the major attractions of the event was the presence of <strong>Anime Fest</strong>, which added an exciting dimension for anime enthusiasts. Visitors explored anime-themed exhibits, interacted with fellow fans, and celebrated one of Japan's most influential cultural exports. Several members of <strong>BLxKpopCrew</strong> also attended in themed outfits and cosplay-inspired looks, embracing the festive spirit and adding to the colourful atmosphere of the event.",
          "Throughout the day, attendees experienced traditional performances, cultural displays, and interactive activities that offered a deeper appreciation of Japanese customs while also showcasing the country's modern pop culture. The festival created a welcoming environment where people from different communities could come together through a shared interest in Japan and its rich cultural heritage.",
          "The outing also provided an opportunity for community members to spend quality time together outside of regular meetups. From exploring the festival grounds and taking photographs to discovering new experiences and making lasting memories, the event strengthened friendships while encouraging members to appreciate another aspect of Asian culture.",
          "The <strong>Japan Matsuri</strong> reflected <strong>BLxKpopCrew's</strong> commitment to exploring and celebrating diverse Asian cultures beyond BL and K-pop. By participating in cultural festivals such as this, the community continues to broaden its horizons while creating meaningful experiences and unforgettable memories together."
        ],
        files: ["IMG_0124.jpg", "IMG_0169.jpg", "IMG_0238.JPG.jpeg", "IMG_0242.jpg", "IMG_2050.jpg", "IMG_2289.jpg", "IMG_2302.JPG.jpeg"]
      },
      {
        slug: "jung-kook-golden-exhibition-mumbai",
        folder: "Jung Kook – GOLDEN Exhibition Mumbai",
        title: "Jung Kook – GOLDEN Exhibition Mumbai",
        dateLabel: "",
        sortKey: "2025-10",
        city: "Mumbai",
        status: "past",
        tagline: "Celebrating Jung Kook's GOLDEN era.",
        description: [
          "The <strong>Jung Kook – GOLDEN Exhibition</strong> in Mumbai gave <strong>BLxKpopCrew</strong> members the opportunity to celebrate the artistry and journey of one of BTS's most beloved artists through an immersive fan experience. Designed around Jung Kook's first solo album, <strong>GOLDEN</strong>, the exhibition offered fans a chance to explore dedicated installations, themed displays, and memorable moments inspired by his music and career.",
          "As a community outing, <strong>BLxKpopCrew</strong> visited the exhibition together, experiencing every section while sharing excitement, conversations, and countless photographs along the way. The exhibition provided a unique space where fans could appreciate Jung Kook's achievements, revisit the <strong>GOLDEN</strong> era, and celebrate the creativity behind one of the most successful solo projects by a BTS member.",
          "Throughout the visit, members explored the interactive displays, admired the exhibition's visual storytelling, and captured memories at the themed photo spots. The beautifully curated experience allowed fans to immerse themselves in the album's concept while connecting with fellow ARMYs who shared the same admiration for Jung Kook and his music.",
          "Beyond the exhibition itself, the outing became another opportunity for the community to strengthen friendships and create lasting memories together. Conversations about favourite songs, performances, and moments from the <strong>GOLDEN</strong> era filled the day, making the experience even more meaningful as fans celebrated alongside one another.",
          "The visit concluded with group photographs and shared memories that reflected the excitement of experiencing such a special exhibition together. More than simply attending an exhibition, the outing represented <strong>BLxKpopCrew's</strong> commitment to participating in meaningful fan experiences and supporting milestones in K-pop culture.",
          "The <strong>Jung Kook – GOLDEN Exhibition, Mumbai</strong> became a memorable chapter in the community's journey, allowing members to celebrate music, creativity, and friendship while honoring an artist whose work continues to inspire fans around the world."
        ],
        files: ["IMG_7952.jpg", "IMG_8013.jpg", "IMG_8024.jpg", "IMG_8033.jpg", "IMG_8067.jpg", "IMG_8089.jpg", "IMG_8118.jpg", "IMG_8145.jpg", "IMG_8147.jpg"]
      },
      {
        slug: "bts-movie-weeks",
        folder: "BTS Movie Weeks",
        title: "BTS Movie Weeks",
        dateLabel: "",
        sortKey: "2025-11",
        city: "Mumbai",
        status: "past",
        tagline: "Reliving BTS concert eras in theatres.",
        description: [
          "The <strong>BTS Movie Weeks</strong> brought together ARMYs for a nostalgic cinematic experience, celebrating BTS's incredible concert history through a series of special theatre screenings. Featuring concerts from different eras of the group's journey, the event allowed fans to relive some of BTS's most iconic performances on the big screen while experiencing the excitement alongside fellow ARMYs.",
          "As a community outing, <strong>BLxKpopCrew</strong> attended the screenings together, turning each show into a shared celebration of music and memories. Watching performances from different BTS eras allowed fans to reflect on the group's evolution, revisit unforgettable stages, and experience the emotions of each concert in a theatre filled with people who shared the same passion.",
          "The screenings were filled with excitement as attendees sang along to their favourite songs, joined in fan chants, and celebrated every memorable performance together. The collective energy of the audience recreated the atmosphere of a live concert, making each screening feel far more than just a movie—it became a community experience.",
          "Beyond the concerts themselves, the outing provided an opportunity for members to reconnect, meet fellow ARMYs, exchange stories from their favourite BTS eras, and create new friendships through their shared love for the group. Group photographs and conversations after the screenings added to the experience, preserving memories of a day spent celebrating BTS together.",
          "The <strong>BTS Movie Weeks</strong> reminded the community that every BTS era holds a special place in the hearts of ARMYs. By reliving these concerts together, <strong>BLxKpopCrew</strong> celebrated not only the music and performances but also the friendships and unforgettable moments that continue to bring fans together, both inside and outside the theatre."
        ],
        files: ["IMG_5919.JPEG", "IMG_5921.jpg", "IMG_5922.jpg", "IMG_5923.jpg", "IMG_5924.jpg", "IMG_5925.jpg"]
      },
      {
        slug: "oreo-bts-pop-up-experience",
        folder: "OREO × BTS Pop-Up Experience",
        title: "OREO × BTS Pop-Up Experience",
        dateLabel: "",
        sortKey: "2025-12",
        city: "Mumbai",
        status: "past",
        tagline: "Themed photo booth, ENHYPEN giveaway.",
        description: [
          "The <strong>OREO × BTS Pop-Up Experience</strong> brought together ARMYs and K-pop fans for a fun-filled celebration inspired by the special collaboration between <strong>OREO</strong> and <strong>BTS</strong>. The pop-up transformed a simple brand collaboration into an engaging fan experience, giving visitors the opportunity to enjoy interactive activities while celebrating their love for BTS.",
          "For <strong>BLxKpopCrew</strong>, the event became another memorable community outing. Members attended the pop-up together, meeting fellow fans, exploring the themed installations, and sharing the excitement surrounding the collaboration. To make the day even more special, the community organized <strong>freebie distributions</strong> along with an <strong>official ENHYPEN photocard and postcard giveaway</strong>, allowing visitors to take home special keepsakes from the event.",
          "The venue featured a variety of <strong>OREO-themed interactive activities</strong>, giving attendees the chance to participate in fun challenges and experience the collaboration in creative ways. One of the most popular attractions was the <strong>themed photo booth</strong>, where fans captured memorable photographs with BTS-inspired displays and event decorations, creating lasting memories of the day.",
          "Beyond the activities, the pop-up served as a wonderful opportunity for fans to connect with one another, exchange conversations, and celebrate their shared love for BTS. The lively atmosphere, combined with giveaways and interactive experiences, reflected the welcoming spirit that <strong>BLxKpopCrew</strong> strives to create at every community outing.",
          "The <strong>OREO × BTS Pop-Up Experience</strong> highlighted how collaborations between global brands and K-pop artists can create unique fan experiences. For <strong>BLxKpopCrew</strong>, it was another unforgettable day of celebrating music, community, and friendship while making new memories alongside fellow ARMYs and K-pop enthusiasts."
        ],
        files: ["IMG_5671.jpg", "IMG_5675.jpg", "IMG_5694.jpg", "IMG_5744.jpg", "IMG_5749.jpg"]
      }
    ]
  };

  const OUT = {};
  Object.keys(EVENTS).forEach(category => {
    OUT[category] = EVENTS[category]
      .map(ev => withPaths(category, ev))
      .sort((a, b) => (a.sortKey < b.sortKey ? 1 : -1));
  });

  function findEvent(category, slug) {
    const list = OUT[category] || [];
    return list.find(ev => ev.slug === slug) || null;
  }

  global.BLXKPOP_EVENTS = OUT;
  global.BLXKPOP_findEvent = findEvent;
  global.BLXKPOP_encodeAssetPath = encodeAssetPath;
})(window);
