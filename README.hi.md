<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <strong>हिन्दी</strong>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

# DirFlow

**JavaScript, TypeScript और Vanilla Web** कोडबेस के लिए दो क्रॉस-एजेंट स्किल्स (`SKILL.md` मानक):

- **`dirflow`** — नए कोड को मौजूदा रिपॉज़िटरी की संरचना के साथ सख्ती से संरेखित करता है (सख्त मिलान + टकराव होने पर पुष्टि) और मौजूदा संरचना को किसी भी वांछित लक्ष्य संरचना में बदलकर व्यवस्थित करता है।
- **`dirflow-audit`** — कोडबेस को सकारात्मक रूप से (केवल-पढ़ने के मोड में) स्कैन करता है, डेवलपर्स के लिए मौजूदा संरचना को स्पष्ट रूप से समझाता है, और उस ऐप या वेबसाइट के लिए सबसे उपयुक्त और सही आकार की फ़ोल्डर संरचना की सिफ़ारिश करता है।

**OpenCode, Codex, Antigravity (`agy`), Qoder, Zed, GitHub Copilot, VS Code** और `SKILL.md` फ़ॉर्मेट का समर्थन करने वाले किसी भी कोडिंग एजेंट के साथ काम करता है।

## DirFlow क्यों?

कल्पना कीजिए कि आप जल्दबाज़ी में बने एक बहुत बड़े प्रोजेक्ट को खोलते हैं—दर्जनों फ़ाइलें एक ही फ़ोल्डर में भरी हुई हैं, बेतरतीब नाम हैं, और किसी भी चीज़ को खोजने की कोई साफ़ जगह नहीं है। आपका आधा दिन सिर्फ़ एक फ़ंक्शन ढूँढने में निकल जाता है, इस डर के साथ कि एक लाइन बदलने से कहीं और छिपी कोई चीज़ टूट न जाए। फिर आप यह स्किल चलाते हैं, और कुछ ही पलों में यह अव्यवस्था एक साफ़ और स्पष्ट खाके में बदल जाती है: रूट्स एक जगह, लॉजिक दूसरी जगह, और यूटिलिटीज़ सुव्यवस्थित ढंग से समूहीकृत। अचानक आप बिखराव से जूझना छोड़कर दोबारा असली निर्माण पर लौट आते हैं।

## क्या शामिल है

- **फ़्रंटएंड और फ़ुल-स्टैक:** Vanilla JS/TS, React + Vite, Next.js (App Router, Pages Router, Hybrid), Astro.js, Vue 3 + Vite, Nuxt (3 और 4), SvelteKit
- **बैकएंड:** NestJS, Express.js, Fastify, Hono
- **आर्किटेक्चर:** Feature-based, Component-based, Atomic Design, Feature-Sliced Design (FSD), Layer/MVC, Domain/Module-based, Monorepos और Workspaces
- **मोड:** नए कोड को मौजूदा नियमों के अनुसार संरेखित करना (सख्त मिलान + टकराव की पुष्टि) **और** मौजूदा संरचना को किसी भी लक्ष्य संरचना में बदलना/व्यवस्थित करना (जैसे flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) जबकि फ़्रेमवर्क रूट्स को हल्का और इम्पोर्ट्स को सही बनाए रखा जाता है।

## इंस्टॉलेशन

```bash
# दोनों स्किल्स इंस्टॉल करें (प्रोजेक्ट-स्तरीय)
npx skills add quddus-larik/DirFlow

# किसी विशेष स्किल को ग्लोबली इंस्टॉल करें
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

या `skills/dirflow/` और/या `skills/dirflow-audit/` को अपने एजेंट के स्किल्स डायरेक्टरी (जैसे `.agents/skills/`) में कॉपी करें।

## रिपॉज़िटरी संरचना

```text
skills/
├── dirflow/                           # कोड संरचना को संरेखित, रूपांतरित और व्यवस्थित करें
│   ├── SKILL.md
│   ├── scripts/
│   │   └── inspect-structure.mjs      # ज़ीरो-डिपेंडेंसी रीड-ओनली इंस्पेक्टर
│   └── references/
│       ├── nextjs.md                  # Next.js App / Pages / Hybrid
│       ├── astro.md                   # Astro.js और कंटेंट कलेक्शन
│       ├── vanilla-and-frontend.md    # Vanilla JS/TS, React+Vite, Vue, Nuxt, SvelteKit
│       ├── backend.md                 # NestJS, Express, Fastify, Hono
│       └── architecture-patterns.md   # पैटर्न, रूपांतरण गाइड और मोनोरेपो
└── dirflow-audit/                     # रीड-ओनली कोडबेस स्कैनर और सलाहकार
    ├── SKILL.md
    ├── scripts/
    │   └── scan-codebase.mjs          # ज़ीरो-डिपेंडेंसी रीड-ओनली ऑडिट स्कैनर
    └── references/
        └── structure-recommendations.md  # फ़्रेमवर्क × आकार के पसंदीदा लेआउट
```

## लाइसेंस

MIT
