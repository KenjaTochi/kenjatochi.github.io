// Set `featured: true` to show a project on the home page.
// Projects without an image use a simple initial placeholder card.
// Dates use YYYY-MM so they sort chronologically; `end: null` means Present.
// Personal copy lives in `overview`, `challenges`, and `outcome` as arrays of
// paragraphs; "Blank" marks fields still to fill in.
// Optional media: `gif` plays once on hover after a short delay, `video`
// replaces the cover media, `gallery` adds extra photos under the cover,
// `imageFit: 'contain'` shows the full image without cropping, and
// `cardImagePosition` crops a contained image on cards around that focal point.
// `resources` lists external tutorials/assets used while making the project.

const projectList = [
  {
    title: 'Portfolio Website',
    start: '2025-04',
    end: null,
    description: 'Personal site showcasing projects and contact info.',
    image: 'images/portfoliowebsite.webp',
    imageAvif: 'images/portfoliowebsite.avif',
    alt: 'Portfolio Website',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KenjaTochi/kenjatochi.github.io',
      },
      {
        label: 'Website',
        href: 'https://kenjatochi.github.io/',
        icon: 'face',
      },
    ],
    tools: ['GitHub', 'HTML', 'CSS', 'Tailwind', 'React', 'Vite', 'OpenCode'],
    overview: [
      `This is an ongoing portfolio website that I work on as my skills
      improve. I started it in April of 2025 after a project in ACM showed me
      that building my own website would be super easy and, most importantly,
      free to do.`,
    ],
    challenges: [
      `It’s very hard to make multiple pages, so I started with just one.
      Getting the style right on a phone, tablet, web, or, I guess, a watch is
      very hard. CSS itself is hard because of all its complexities.`,
      `It’s also just hard to find the time to work on projects like this where
      most people wouldn’t look twice.`,
    ],
    outcome: [
      `Well, you see it here: I have several pages, dynamic building and tests,
      and contact download forms.`,
    ],
    featured: true,
  },
  {
    title: 'Arms Race',
    start: '2025-08',
    end: '2025-12',
    description: '2D Smash-style fighter with UI systems and playable maps.',
    image: 'images/armsrace.png',
    alt: 'Arms Race Game',
    links: [
      { label: 'GitHub', href: 'https://github.com/KenjaTochi/Arms-Race' },
    ],
    tools: ['Godot 4.4', 'Smack Studio', 'Brackeys Free Assets'],
    overview: [
      `I collaborated with Charles Williams (who goes by Nick), Gabrielle
      Taylor (Gabby), and Ryan Brannen on a Super Smash–style fighting game
      using a GitHub repository. We did this for an Intro to Software
      Engineering course at GSU as our course project.`,
      `My job was to lead the UI and core gameplay systems, including
      pause/settings menus, audio sliders, and customizable game rules. I had
      no art experience and no Godot or game development experience, so I
      wanted to do the least impactful parts to learn. Our lead picked the
      hardest part: characters and movesets.`,
      `While I was learning, I designed and integrated multiple maps using free
      asset packs, and implemented a round system with timers and randomized
      settings. We used Smack Studio to paint bones onto the characters, and we
      also used Brackeys for the audio. Our whole idea was to change how every
      match worked, so you could upgrade the character itself rather than a
      weapon or stat in a Smash-style game.`,
    ],
    challenges: [
      `This was the first group project for many of us, and even the first game.
      We were pulled in many directions trying to make this a full experience
      and fell short of our goal.`,
      `Since we didn’t hold regular sprint planning, we had a lot of
      half-finished elements. We also worked on multiplayer: we couldn’t get
      LAN working, but we did get multiplayer sessions working.`,
    ],
    outcome: [
      `Even with our shortcomings, we were able to show a convincing demo,
      though under the hood it was not playable. We learned a lot of valuable
      skills and more about how software engineering cycles should work.`,
    ],
    resources: [
      {
        label: 'Brackeys Godot Tutorial',
        href: 'https://www.youtube.com/watch?v=LOhfqjmasi0&t=3177s',
        type: 'tutorial',
      },
      {
        label: 'Pause Menu Tutorial',
        href: 'https://www.youtube.com/watch?v=JivuXdrIHK0',
        type: 'tutorial',
      },
      {
        label: 'Settings Menu Tutorial',
        href: 'https://www.youtube.com/watch?v=YOaYQrN1oYQ',
        type: 'tutorial',
      },
      {
        label: 'Start Menu Tutorial',
        href: 'https://www.youtube.com/watch?v=zc8ac_qUXQY',
        type: 'tutorial',
      },
      {
        label: 'Time for Adventure Sound',
        href: 'https://audio.com/mr-robert-3/audio/time-for-adventure',
        type: 'music',
      },
      {
        label: 'Brackeys Assets',
        href: 'https://brackeysgames.itch.io/brackeys-platformer-bundle',
        type: 'Assets',
      },
    ],
    gif: 'images/arms-race.gif',
    featured: true,
  },
  {
    title: 'DustBlade',
    start: '2025-08',
    end: '2026-12',
    description: 'Top-down survival game featuring enemy AI and leveling.',
    image: 'images/dustblade.webp',
    imageAvif: 'images/dustblade.avif',
    alt: 'DustBlade Game',
    links: [
      {
        label: 'YouTube Demo',
        href: 'https://www.youtube.com/watch?v=0ZTXZ6Ei6yI&list',
      },
      { label: 'GitHub', href: 'https://github.com/KenjaTochi/DustBlade' },
    ],
    tools: ['Godot 4.5', 'Free assets (maps, characters, enemies)'],
    overview: [
      `DustBlade is a 2D top-down slasher where the player faces waves of
      enemies, survives intense attacks, gets upgrades, and battles bosses
      across a barren wasteland. The gameplay loop is fighting and dodging
      continuous enemies, collecting XP, upgrading player stats, and
      progressing toward 3 major bosses.`,
      `I worked on this with Carter Clark, James Traylor, and Om Patel.
      Together, we designed and implemented enemy spawning systems, enemy
      behavior scripts, animations, and hitbox mechanics. I built tilemap-based
      environments with layered obstacles and interactive dialogue panels,
      contributed to the XP and leveling system design, coordinated version
      control via GitHub, and helped refine gameplay mechanics and math to
      deliver an engaging and challenging game experience.`,
    ],
    challenges: [
      `I had a lot of new skills on my hands but zero time to use them. I was
      working on several other projects at the time and just had too many
      personal responsibilities. Everyone also had a lot going on since it was
      our final semesters, so we had a hard time figuring out what we could do.`,
      `We had zero experience with this style of game, but it was the only one
      we thought we could realistically finish. We also just had a hard time
      linking up for this.`,
      `We couldn’t even settle on a name at first. We were initially going to
      call it Project Bullet Storm, but we never actually added bullets, so it
      became DustBlade. We also started in Unity, but version control and
      .gitignore got messy, so we switched to Godot, an easier engine for
      development, and moved to GitHub.`,
      `I remember us having problems with the game-over screen not working,
      which turned out to be because of how pausing affected physics. Health
      bars wouldn’t update correctly because the data was inherently based on
      hierarchy. Mobs would get stuck outside the map, so we changed the
      physics layers to let them walk through. We also had a poor leveling
      system, so we copied some level-up logic from Minecraft for testing
      (linear progression).`,
    ],
    outcome: [
      `We created a working game as part of our Game Design project. We had a
      start menu, a town lore area, and an endless fighting arena with bosses
      and upgrades. Although it needed a lot of polish, we were one of the few
      teams that picked a non-platformer.`,
    ],
    resources: [
      {
        label: 'Background Assets: Mystic Sands pack',
        href: 'https://pixyfantasystudios.itch.io/mystic-sands-free-top-down-pixel-art-desert-adventure-asset-pack',
        type: 'asset',
      },
      {
        label: 'Character Assets: Forest 16x16 sprites',
        href: 'https://anokolisa.itch.io/sidescroller-pixelart-sprites-asset-pack-forest-16x16',
        type: 'asset',
      },
      {
        label: 'Sword Sound Sprite',
        href: 'https://pixabay.com/sound-effects/film-special-effects-sword-sound-260274/',
        type: 'sound',
      },
      {
        label: 'Male Hurt Sound Sprite',
        href: 'https://pixabay.com/sound-effects/people-male-hurt7-48124/',
        type: 'sound',
      },
      {
        label: 'Male Death Sound Sprite',
        href: 'https://pixabay.com/sound-effects/horror-male-death-sound-128357/',
        type: 'sound',
      },
      {
        label: 'Apply Upgrades Tutorial',
        href: 'https://www.youtube.com/watch?v=V0-lQR7_PSA',
        type: 'tutorial',
      },
      {
        label: 'Upgrade System Tutorial',
        href: 'https://www.youtube.com/watch?v=aJlWcQXPGuI',
        type: 'tutorial',
      },
    ],
    gif: 'images/dustblade.gif',
    featured: true,
  },
  {
    title: 'Shopping Website',
    start: '2025-06',
    end: '2025-07',
    description: 'Node.js storefront with search, filters, and shopping cart.',
    image: 'images/shoppingwebsite.webp',
    imageAvif: 'images/shoppingwebsite.avif',
    alt: 'Shopping Website',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KenjaTochi/Shopping-Website-Demo',
      },
      {
        label: 'Web Demo',
        href: 'https://kenjatochi.github.io/Shopping-Website-Demo/',
        icon: 'trophy',
      },
    ],
    tools: ['Node', 'HTML', 'CSS'],
    overview: [
      `I developed an Amazon- and GameStop-inspired shopping platform with
      dynamic, updatable products.`,
      `I implemented a fully functional shopping cart that updates item counts
      and total prices in real time. I designed responsive layouts and
      structured product pages to enhance user experience and navigation.`,
    ],
    challenges: [
      `This was my first classroom experience making a website. It was very easy
      at first but got difficult because I had no idea what was being asked,
      and I wasn’t given creative freedom to certain extents.`,
    ],
    outcome: [
      `I was able to make 5 versions of my shopping website with increasingly
      useful features. Although it was all visual, it gave me a lot of the
      skills I used for newer websites I helped make.`,
    ],
    gif: 'images/shopping-website.gif',
    featured: true,
  },
  {
    title: 'Cox 3D Prints',
    start: '2023-01',
    end: null,
    description: 'Designed Blender models and printed custom school projects.',
    image: 'images/3dprinter.jpg',
    imageFit: 'contain',
    alt: 'FlashForge Adventure 3 3D printer',
    links: [
      { label: 'Website', href: 'https://cox3dprints.com/', icon: 'printer' },
      {
        label: 'FlashForge Adventurer 3',
        href: 'https://flashforge-au.com/products/adventurer-3',
        icon: 'printer',
      },
      {
        label: 'Creality Ender 3 V2',
        href: 'https://store.creality.com/products/ender-3-v2-3d-printer',
        icon: 'printer',
      },
    ],
    tools: [
      'Blender',
      'FlashPrint',
      'Ultimaker Cura',
      'Autodesk Fusion',
      'Printables',
      'Google Sites',
      'Squarespace',
      'Microsoft Excel',
    ],
    overview: [
      `I founded Cox 3D Prints with the goal of turning an idea into a
      successful product. I worked with my local college to develop product
      ideas and cost estimates, and negotiated with dozens of suppliers to
      secure quality materials at low cost per unit.`,
      `I designed and launched a website to promote my work, ran advertising to
      reach new customers, and created custom projects for friends and local
      clients. This venture gave me hands-on experience in product development,
      cost management, and running a small business — and I’m excited to keep
      building on it in the future.`,
    ],
    challenges: [
      `Starting a business is very hard when you can literally sell anything. I
      wanted to take an easy route for a lot of customers since I had zero
      modeling skills, and in the end, I never sold anything where I initially
      planned to sell. I had it on the back burner for so long that I never
      thought I would come back.`,
      `Money wasn’t an issue, but I was able to sell something to someone in
      2026.`,
    ],
    outcome: [
      `Since starting, I have printed over 100 products and probably have at
      least 1000 print hours under my belt. I haven’t broken even, but that’s
      just what business is.`,
      `I have other side hobbies that fund this, so outside of start-up capital,
      I never spent a single cent and only spent my time, which I think I get
      more out of than anything else.`,
    ],
    gif: 'images/adventure-3.gif',
    featured: true,
  },
  {
    title: 'Drone Flying',
    start: '2023-05',
    end: '2027-08',
    description: 'Recreational flying focused on aerial photography practice.',
    image: 'images/drone.webp',
    imageAvif: 'images/drone.avif',
    alt: 'Drone Flying',
    links: [
      {
        label: 'Contixo F22',
        href: 'https://contixodrones.com/products/contixo-f22-fpv-drone-with-camera',
        icon: 'drone',
      },
      {
        label: 'Drone Pilot Ground School',
        href: 'https://www.dronepilotgroundschool.com/',
        icon: 'drone',
      },
      {
        label: 'FAA Links',
        href: 'https://www.faa.gov/uas',
        icon: 'drone',
      },
      {
        label: 'Part 107',
        href: 'https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot',
        icon: 'drone',
      },
    ],
    tools: ['Drone', 'Flying'],
    overview: [
      `I have wanted to fly for as long as I can remember. I remember getting
      several crappy helicopter toys that I would wreck, but I wanted something
      more real. I think it really started in high school when I joined
      AFJROTC, where I could fly rockets and drones myself. It really ignited my
      desire to fly for myself, which is how I got my Part 107 certificate.`,
      `I have flown the Contixo F22 for most of my personal flying, but I have
      flown a few DJI Phantoms at school. I was planning to buy a similar DJI
      family drone eventually, but it never came to pass.`,
    ],
    challenges: [
      `Although I fly recreationally, there are a lot of rules and costs to
      flying, like the equipment, the certs to fly (assuming you want to make
      money eventually), and just the time.`,
      `I wanted to fly for 2 different schools, and both ended before I could
      start. One already had a program, which is where I got a lot of
      information from, and the other required a 1 million dollar insurance
      policy (or 600 dollars a month).`,
    ],
    outcome: [
      `I was able to build a personal portfolio, but it never really went
      anywhere career-wise. Although I work in many areas where flying may one
      day be useful, I might also be able to get the proper equipment to do it
      part of the time, or even full-time.`,
    ],
    gif: 'images/drone-flying.gif',
    featured: true,
  },
  {
    title: 'Lava Escape Demo',
    start: '2025-01',
    end: '2025-04',
    description: 'Lava Escape 3D platformer using Unity and C++.',
    image: 'images/lava-escape-demo.jpg',
    alt: 'Lava Escape 3D platformer level in the Unity editor',
    links: [
      {
        label: 'YouTube Demo',
        href: 'https://www.youtube.com/watch?v=wrqW64EGS5w',
      },
      {
        label: 'GitHub (Coming Soon)',
        icon: 'github',
        pending: true,
      },
    ],
    tools: ['Unity', 'Free Assets', 'Demo'],
    overview: [
      `I made a Lava Escape 3D platformer using Unity and C++ with a sphere
      character, moving ramps, and enemies that spawn. I also created
      animations for the character’s design and the bridges that the character
      crosses.`,
      `Inside this demo, I learned how to make UI screens for the start,
      options, end, and credits screens. I worked on getting audio from the
      options menu to work in the game scene, along with variable audio for our
      lava enemies.`,
    ],
    challenges: [
      `I could not figure out how to optimize my game, and it was very difficult
      to make it playable without knowing how to make animations or get certain
      elements flush. The demo is not optimized for performance. It was also my
      first experience with a game where I wanted to have some kind of goal.`,
      `Although I was following a tutorial for this, it was still difficult.`,
    ],
    outcome: [
      `Even though it wasn’t very good, I made a working and playable 3D
      platformer demo (without UI).`,
    ],
    resources: [
      {
        label: 'How to Make Your First Game TODAY! (Unity 3D) — Jonas Tyroller',
        href: 'https://www.youtube.com/watch?v=pCBqgREiSUE',
        type: 'tutorial',
      },
      {
        label: 'Battle Music',
        href: 'https://pixabay.com/music/build-up-scenes-battle-music-148385/',
        type: 'music',
      },
      {
        label: 'Peaceful Music',
        href: 'https://pixabay.com/music/modern-classical-beautiful-worship-piano-peaceful-music-240319/',
        type: 'music',
      },
      {
        label: 'Relaxing Music',
        href: 'https://pixabay.com/music/beautiful-plays-just-relax-11157/',
        type: 'music',
      },
    ],
    gif: 'images/lava-escape-demo.gif',
  },
  {
    title: 'Unity Run Demo',
    start: '2025-01',
    end: '2025-01',
    description: 'Limited run demo in Unity with 3 levels of difficulty.',
    image: 'images/unity-run-demo.jpg',
    alt: 'Unity Run Demo level with floating platforms',
    links: [
      {
        label: 'YouTube Demo',
        href: 'https://www.youtube.com/watch?v=OSB5vJekW2g',
      },
      {
        label: 'GitHub (Coming Soon)',
        icon: 'github',
        pending: true,
      },
    ],
    tools: ['Unity', 'Run', 'Demo'],
    overview: [
      `I made a limited Run demo in Unity with 3 different difficulty levels to
      get the hang of making levels transition to one another and creating some
      sort of difficulty through game design.`,
    ],
    challenges: [
      `It was literally my first game, so adding things was very hard at first,
      and I used very basic shapes.`,
      `A lot of things I wanted to fix seemed like impossible tasks compared to
      the tutorial I was following, especially when there were jump cuts.`,
    ],
    outcome: [
      `I made a 3-level game with a semi-ending. It was my first, like, runner
      game.`,
    ],
    resources: [
      {
        label: 'How to Make Your First Game TODAY! (Unity 3D) — Jonas Tyroller',
        href: 'https://www.youtube.com/watch?v=pCBqgREiSUE',
        type: 'tutorial',
      },
    ],
    gif: 'images/unity-run-demo.gif',
  },
  {
    title: 'My PC Setup',
    start: '2022-12',
    end: null,
    description: 'Custom-built desktop with 64 GB RAM and 2 TB SSD.',
    image: 'images/my-pc-setup.avif',
    imageFit: 'contain',
    alt: 'CyberPowerPC Gamer Supreme gaming PC with RGB lighting, keyboard, and mouse',
    links: [
      {
        label: 'PCPartPicker',
        href: 'https://pcpartpicker.com/user/KenjaTochi/saved/#view=jDGrMp',
        icon: 'laptop',
      },
    ],
    tools: ['PCPartPicker', 'Newegg', 'Best Buy', 'Amazon', 'B&H'],
    overview: [
      `This was my first gaming computer that I ever put together (well, props
      to my friend Sebastian, who helped me for several hours in exchange for a
      double bacon flamethrower from Dairy Queen). We watched endless YouTube
      videos, and after about 2 thousand, at the end of this year, we built a
      pretty decent PC.`,
      `That said, some components probably could have saved money compared to
      the game I was playing.`,
    ],
    challenges: [
      `Money was definitely an issue. I would save money from my should-be
      part-time job (I worked at Walmart almost full time while also going to
      school full time). It was hard to save, and the deals barely made it
      affordable.`,
      `I also had no idea what I was buying or looking at, so it was just a
      really scary experience, especially when it didn’t turn on the first 5
      times or so.`,
    ],
    outcome: [
      `Although it’s ongoing as I add new parts, I have a pretty decent gaming
      rig and know a lot more about hardware components—enough that I can even
      help my friends or family with it.`,
    ],
    gif: 'images/keyboard-gaming.gif',
  },
  {
    title: 'Calculator Solder Project',
    start: '2024-11',
    end: '2024-11',
    description:
      'An IEEE workshop about soldering a calculator together, mostly one-on-one.',
    image: 'images/calculator-solder-parts.jpg',
    imageFit: 'contain',
    alt: 'Calculator kit parts laid out before assembly',
    cardImagePosition: 'center top',
    links: [
      {
        label: 'Product',
        href: 'https://www.amazon.com/dp/B0CT5N73HK',
        icon: 'amazon',
      },
    ],
    tools: ['Calculator', 'Soldering', 'DIY Electronics'],
    overview: [
      `I have always wanted to solder but had zero tools of my own. I saw an
      easy workshop for IEEE, and since I had been to a few of them by this
      point, I really wanted to try it.`,
    ],
    challenges: [
      `I had to share this workshop with other experienced and inexperienced
      people, so my group ended up taking the longest. There also wasn’t enough
      to go around, so it was hard to see certain parts or figure out what was
      really happening until several hours into it.`,
      `It probably took 6 hours, and I did one part wrong, so it doesn’t turn on
      if it’s enclosed; it has to stay exposed to work.`,
    ],
    outcome: [`I was one of the few who came out with a working calculator.`],
    resources: [
      {
        label: 'How To Video',
        href: 'https://www.amazon.com/vdp/09da88ea1fa34d0ea167fd9d9c5b2247?aci=amzn1.ive.seller.video.09da88ea1fa34d0ea167fd9d9c5b2247&product=B0CT5N73HK&ref=cm_sw_cp_r_ib_dt_C04fv4m8Beg1N',
        type: 'tutorial',
      },
    ],
  },
  {
    title: 'SGSC Logo Charm',
    start: '2023-01',
    end: '2024-07',
    description: 'Worked with the college to make a marketable product.',
    image: 'images/sgsc-logo-charm.jpg',
    imageFit: 'contain',
    alt: 'SGSC logo charm keychain',
    cardImagePosition: 'center 44%',
    links: [
      {
        label: 'Cox 3D Prints',
        href: 'https://cox3dprints.com/',
        icon: 'printer',
      },
    ],
    tools: ['Blender', '3D Printing'],
    overview: [
      `I wanted to make a marketable project, so this falls under Cox 3D
      Prints. I had never modeled an exact shape before. I had used Blender,
      though I had a lot of issues with my topology.`,
    ],
    challenges: [
      `I had a lot of edges connected, which made it impossible to print. I also
      hadn’t thought about clearances, so a lot of parts fit weird based on the
      size. I was also so deep into it that I made a major design flaw well into
      the production phase, so I had to give away a lot of product.`,
    ],
    outcome: [
      `Overall, I learned a lot of technical and communication skills and ended
      up with a sellable product and profit margins with a business license.`,
    ],
  },
  {
    title: 'LATTIS',
    start: '2026-05',
    end: '2026-07',
    description:
      'Python capstone project using YOLOv8 and BoT-SORT for real-time object detection.',
    image: 'images/lattis-yolov8.jpg',
    alt: 'Ultralytics YOLOv8 logo',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ethan-hr-cox/',
      },
    ],
    tools: [
      'OpenCV',
      'Ultralytics',
      'Roboflow',
      'Visual Studio',
      'YOLOv8',
      'ByteTrack / BoT-SORT',
      'Python 3',
      'CRX Launch Extension',
      'GitHub',
      'Google Drive',
      'Google Colab',
    ],
    overview: [
      `This was a computer vision capstone project at Georgia Southern
      University, done at the end of my degree and sponsored by a company. It
      was a group of 3, and we completed the project over the course of 6
      weeks. James and Williams worked on this with me.`,
      `The project was to detect drones in video footage and determine their
      position within the camera frame. We were focused only on software using
      RGB video. We wanted to track drones across frames, estimate drone
      direction for angle and elevation, and support other external systems
      when applicable. The pipeline went from video to YOLO detection, then
      tracking, then angle calculation, and finally a detection output.`,
      `We had over 65k collected footage files, which totaled about 50 GB, so
      that was a ton. Most of it was long-range footage, since that was our
      focus. We even got access to an official dataset with over 200k images
      totaling 200 GB, but it was unusable to us due to resource constraints.`,
    ],
    challenges: [
      `It was very awkward getting the project going due to the NDA and very
      loose requirements. We were required to make our own end goals and
      present only parts of the project, and communication was very different.`,
      `We also had issues with annotating effectively: we couldn’t annotate as
      fast or as well as data was coming in, so we opted to use Roboflow to
      help us and to train with. We eventually used Google Colab’s paid plan
      because we couldn’t do it on the free plan or run it safely on our own
      computers.`,
      `The datasets were not always usable, so we had to use Roboflow to convert
      or annotate them or fix resolution sizes. There were also never enough
      drone types to distinguish between, so we knew we couldn’t meet that
      goal, nor could we cover different weather conditions.`,
      `We also ran into the problem of whether we should fake our data, and we
      decided against it. Oftentimes we needed to do manual review, so adding
      fake data would have created more problems in our foundation.`,
      `We still had issues with false positives, and we barely got any
      sponsor-provided detections since they were unlike any of our training
      data.`,
    ],
    outcome: [
      `We developed a working pipeline for training and tracking, with a custom
      drawer for our custom math scripts. We got many compliments from the
      company, and it is actively being developed by larger teams as a system
      of systems.`,
      `We trained each run for between 25 and 100 epochs depending on the
      training size, since we could just resume a run later anyway. We ran
      instances based on the hardware, and overall our sponsor was happy with
      our work.`,
    ],
    gif: 'images/lattis.gif',
  },
  {
    title: 'ACM GSU Website',
    start: '2025-08',
    end: '2026-04',
    description:
      'Homepage for Georgia Southern’s ACM chapter with events, resources, and a contact form.',
    image: 'images/acm-website.png',
    alt: 'ACM GSU Website homepage',
    links: [
      { label: 'Website', href: 'https://acm-gsu.github.io/', icon: 'acm' },
      {
        label: 'GitHub',
        href: 'https://github.com/ACM-GSU/acm-gsu.github.io',
      },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Formspree'],
    overview: [
      `The ACM GSU Website is the homepage for the Georgia Southern University
      chapter of the Association for Computing Machinery. It is a static site
      built with HTML, CSS, and JavaScript that introduces the club, shares
      events and resources, and gives students a way to get involved.`,
      `I worked on this project with Hamza, Raydyce, and other ACM members.`,
    ],
    challenges: [
      `We only hosted ACM Web Builders about once a month, and the sessions
      were fairly free-form. Because of that, progress on the site was slow and
      the codebase was hard to maintain.`,
    ],
    outcome: [
      `We published the site on GitHub Pages to showcase our members and events,
      share resources, link our socials and communities, and let visitors reach
      out through a Formspree contact form.`,
    ],
  },
]

const toSlug = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const toParagraphs = (copy) =>
  (Array.isArray(copy) ? copy : [copy ?? 'Blank'])
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim())
    .filter(Boolean)

const withDetails = projectList.map((project) => ({
  ...project,
  slug: toSlug(project.title),
  links: project.links ?? [],
  tools: project.tools ?? project.title.split(/\s+/),
  overview: toParagraphs(project.overview),
  challenges: toParagraphs(project.challenges),
  outcome: toParagraphs(project.outcome),
  gallery: project.gallery ?? [],
  resources: project.resources ?? [],
}))

// Full project page shows the newest start dates first.
export const projects = [...withDetails].sort((a, b) =>
  b.start.localeCompare(a.start),
)

// Home page keeps its curated featured order.
export const featuredProjects = withDetails.filter(
  (project) => project.featured,
)

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug)
