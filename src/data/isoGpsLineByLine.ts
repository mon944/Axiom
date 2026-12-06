import type { PdfLineSection } from '../types/study';

export const ISO_GPS_LINE_SECTIONS: PdfLineSection[] = [
  {
    id: 'sec-abstract',
    sectionNumber: 'Abstract',
    title: 'Cover Metadata, Abstract & Table of Contents',
    pageRange: 'Page 1',
    lines: [
      {
        id: 'abs-l1',
        lineNumber: 1,
        pageNumber: 1,
        itemKind: 'callout',
        pdfText:
          'Geometrical Product Specifications (ISO GPS): Academic Reference Compendium — Formal Principles, Mathematical Formulations, Functional Gauging, and Inspection Standards.',
        simpleExplanation:
          'This document is a complete academic reference handbook explaining the official international rules (ISO GPS), math formulas, test gauges, and inspection criteria used on mechanical engineering blueprints.',
        wordMeanings: [
          {
            word: 'Compendium',
            englishMeaning: 'A thorough yet compact reference book covering every major rule of a topic.',
            banglaMeaning: 'সংক্ষিপ্ত সারগ্রন্থ / পূর্ণাঙ্গ সংকলন',
            similarWords: ['handbook', 'reference guide', 'digest'],
          },
          {
            word: 'Functional Gauging',
            englishMeaning: 'Checking finished parts with physical test pins or rings that mimic real assembly.',
            banglaMeaning: 'কার্যকরী গেজ পরীক্ষা',
            similarWords: ['GO-gauge check', 'fit test'],
          },
        ],
      },
      {
        id: 'abs-l2',
        lineNumber: 2,
        pageNumber: 1,
        itemKind: 'callout',
        pdfText:
          'Primary Source Basis: Mikrocentrum GDT_adv_2.01 (Jan 2023) · Governing Standards: ISO GPS (ISO 8015 / 1101 / 2692 / 5459) · Units & Coverage: Metric (mm) • All 14 Geometrical Characteristics.',
        simpleExplanation:
          'Everything here is based on the Jan 2023 Mikrocentrum Advanced GD&T curriculum, governed by the four core ISO standards, measured strictly in millimeters (mm), and covers all 14 geometric symbols.',
        wordMeanings: [
          {
            word: 'Governing Standards',
            englishMeaning: 'Official international rulebooks whose definitions control how drawings are interpreted.',
            banglaMeaning: 'নিয়ন্ত্রক আন্তর্জাতিক মানদণ্ড',
            similarWords: ['official rulebooks', 'controlling codes'],
          },
        ],
      },
      {
        id: 'abs-l3',
        lineNumber: 3,
        pageNumber: 1,
        itemKind: 'paragraph',
        pdfText:
          'This compendium synthesizes the core technical framework of the 176-page Advanced Geometrical Tolerancing curriculum under the International Organization for Standardization Geometrical Product Specifications (ISO GPS) system.',
        simpleExplanation:
          'It condenses an entire 176-page university/industry course on ISO GPS into 10 tightly structured pages without dropping the technical math or inspection rules.',
        wordMeanings: [
          {
            word: 'Synthesizes',
            englishMeaning: 'Combines large amounts of detailed curriculum into one cohesive structure.',
            banglaMeaning: 'সমন্বয় ও সংকলন করা',
            similarWords: ['combines', 'distills', 'organizes'],
          },
        ],
      },
      {
        id: 'abs-l4',
        lineNumber: 4,
        pageNumber: 1,
        itemKind: 'paragraph',
        pdfText:
          'Rather than treating the fourteen geometrical characteristics as isolated drafting conventions, mastery rests upon three foundational pillars: (1) formal syntactic interpretation of the Feature Control Frame (Section 2), (2) six-degree-of-freedom (6-DOF) workpiece immobilization via ordered datum systems (Section 5), and (3) functional assembly verification through Maximum and Least Material Requirements (MMR/LMR) and virtual condition boundaries (Section 3).',
        simpleExplanation:
          'Do not memorize 14 blueprint symbols like random art icons. Instead, understand three connected pillars: (1) reading the tolerance box grammar left-to-right, (2) locking a 3D part still in 6 motion directions using ordered Datums, and (3) verifying real fit with MMR/LMR and virtual gauge boundaries.',
        wordMeanings: [
          {
            word: 'Syntactic interpretation',
            englishMeaning: 'Reading symbols in strict left-to-right grammatical order.',
            banglaMeaning: 'ক্রমানুযায়ী বা ব্যাকরণগত ব্যাখ্যা',
            similarWords: ['structured reading', 'symbol grammar'],
          },
          {
            word: 'Immobilization',
            englishMeaning: 'Stopping a part from sliding or rotating in any direction during measurement.',
            banglaMeaning: 'সম্পূর্ণ স্থির বা নিশ্চল করা',
            similarWords: ['clamping', 'locking still'],
          },
        ],
      },
      {
        id: 'abs-l5',
        lineNumber: 5,
        pageNumber: 1,
        itemKind: 'paragraph',
        pdfText:
          'All numerical formulations, worked examples, and inspection criteria adhere strictly to metric ISO GPS conventions.',
        simpleExplanation:
          'Every formula, worked example, and pass/fail rule in this PDF uses millimeters and international ISO rules (not US inch/ASME conventions).',
        wordMeanings: [
          {
            word: 'Adhere strictly',
            englishMeaning: 'Follow rules completely without exceptions.',
            banglaMeaning: 'কঠোরভাবে মেনে চলা',
            similarWords: ['comply strictly', 'follow exactly'],
          },
        ],
      },
      {
        id: 'abs-l6',
        lineNumber: 6,
        pageNumber: 1,
        itemKind: 'table-row',
        pdfText:
          'Contents (9 Sections, Pages 2–10): 1. Rationale & ISO 8015 (p.2) · 2. Feature Control Frame & 14 Characteristics (p.3) · 3. Modifiers, MMR/LMR & Virtual Condition (p.4) · 4. Form Tolerances (p.6) · 5. Datum Systems & 6-DOF (p.6) · 6. Orientation (p.7) · 7. Location & Fasteners (p.8) · 8. Run-out & Profile (p.9) · 9. MBD, Selection Matrix & Standards Index (p.9).',
        simpleExplanation:
          'This roadmap lists all 9 chapters in exact order—starting from why old ± dimensions fail, moving through box syntax, modifiers, form, datums, orientation, location, run-out/profile, and ending with 3D CAD digital blueprints and cheat sheets.',
        wordMeanings: [
          {
            word: 'Roadmap',
            englishMeaning: 'Step-by-step outline of topics covered.',
            banglaMeaning: 'সূচিপত্র / অধ্যায়ের রূপরেখা',
            similarWords: ['table of contents', 'outline'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Page 1 introduces the entire 10-page guide: it summarizes a 176-page Mikrocentrum ISO GPS textbook into millimeters, built around 3 big skills—reading the Feature Control Frame, locking parts in 6 directions with Datums, and verifying real assembly fit with MMR/LMR.',
    banglaTopicSummary:
      'পৃষ্ঠা ১-এ পুরো ১০ পৃষ্ঠার বইটির ভূমিকা দেওয়া হয়েছে: এটি ১৭৬ পৃষ্ঠার ISO GPS পাঠ্যক্রমের সারসংক্ষেপ, যা তিনটি মূল স্তম্ভ—ফিচার কন্ট্রোল ফ্রেম পড়া, ৬টি গতি আটকানো ও বাস্তব ফিট পরীক্ষা—নিয়ে গঠিত।',
    keyTakeaways: [
      'Uses strict metric ISO GPS rules (ISO 8015 / 1101 / 2692 / 5459) in millimeters.',
      'Built on 3 pillars: FCF syntax, 6-DOF datum clamping, and MMR/LMR functional fit.',
    ],
  },
  {
    id: 'sec-1',
    sectionNumber: 'Section 1',
    title: 'Rationale for Geometrical Tolerancing & ISO 8015 Fundamental Principles',
    pageRange: 'Pages 2–3',
    lines: [
      {
        id: 's1-l1',
        lineNumber: 7,
        pageNumber: 2,
        itemKind: 'paragraph',
        pdfText:
          'Manufacturing processes inherently introduce dimensional, form, orientation, and locational deviations. Geometrical Dimensioning and Tolerancing (GD&T)—formally standardized internationally as ISO Geometrical Product Specifications (ISO GPS)—provides an unambiguous symbolic grammar specifying permissible geometrical variation relative to functional assembly requirements.',
        simpleExplanation:
          'No machine cuts a 100% perfect part; sizes, flatness, angles, and hole positions always vary slightly. GD&T (officially ISO GPS worldwide) gives designers one exact symbol language to state how much imperfection is allowed without breaking assembly.',
        wordMeanings: [
          {
            word: 'Inherently',
            englishMeaning: 'Naturally unavoidable inside a physical process.',
            banglaMeaning: 'স্বভাবতই / সহজাতভাবে',
            similarWords: ['naturally', 'inevitably'],
          },
          {
            word: 'Unambiguous',
            englishMeaning: 'Crystal clear with only one possible interpretation.',
            banglaMeaning: 'সুস্পষ্ট / দ্ব্যর্থহীন',
            similarWords: ['exact', 'clear-cut', 'unmistakable'],
          },
        ],
      },
      {
        id: 's1-l2',
        lineNumber: 8,
        pageNumber: 2,
        itemKind: 'paragraph',
        pdfText:
          'Traditional bilateral (±) coordinate tolerancing (e.g., locating a hole at ±0.2 mm from two orthogonal edges) exhibits three principal engineering deficiencies:',
        simpleExplanation:
          'Writing old-school ± numbers from two square edges (like ±0.2 mm in X and Y) causes three major problems in real factories:',
        wordMeanings: [
          {
            word: 'Bilateral (±) tolerancing',
            englishMeaning: 'Traditional plus-or-minus limits on straight X and Y dimensions.',
            banglaMeaning: 'উভয়মুখী (±) মাপ সহনশীলতা',
            similarWords: ['plus-minus limits', 'coordinate tolerancing'],
          },
          {
            word: 'Orthogonal',
            englishMeaning: 'Meeting at an exact 90° right angle.',
            banglaMeaning: 'পরস্পর লম্ব (৯০° কোণে)',
            similarWords: ['perpendicular', 'right-angled'],
          },
        ],
      },
      {
        id: 's1-l3',
        lineNumber: 9,
        pageNumber: 2,
        itemKind: 'bullet',
        pdfText:
          '• Inspection setup ambiguity: Absent an explicit datum precedence hierarchy, different metrologists may orient or clamp the workpiece against different reference surfaces, yielding inconsistent conformance verdicts.',
        simpleExplanation:
          'Bullet 1 — Without an explicit clamping order, two inspectors can rest the part against different edges first, so one inspector passes the part and the other rejects the very same part.',
        wordMeanings: [
          {
            word: 'Ambiguity',
            englishMeaning: 'Unclear rule allowing two or more conflicting interpretations.',
            banglaMeaning: 'দ্ব্যর্থতা / অস্পষ্টতা',
            similarWords: ['uncertainty', 'vagueness', 'confusion'],
          },
          {
            word: 'Conformance verdict',
            englishMeaning: 'Final PASS or FAIL inspection decision.',
            banglaMeaning: 'মানদণ্ড অনুযায়ী পাস বা ফেল সিদ্ধান্ত',
            similarWords: ['inspection decision', 'pass-fail result'],
          },
        ],
      },
      {
        id: 's1-l4',
        lineNumber: 10,
        pageNumber: 2,
        itemKind: 'bullet',
        pdfText:
          '• Cumulative tolerance stack-up: Chained coordinate dimensions compound positional errors across dependent features.',
        simpleExplanation:
          'Bullet 2 — Measuring Hole B from Hole A, and Hole C from Hole B ("chain dimensioning") makes every small error pile up onto the later holes.',
        wordMeanings: [
          {
            word: 'Cumulative tolerance stack-up',
            englishMeaning: 'Individual errors adding up step by step into a large total error.',
            banglaMeaning: 'ক্রমবর্ধমান ত্রুটি জমা হওয়া',
            similarWords: ['compounding error', 'error buildup'],
          },
        ],
      },
      {
        id: 's1-l5',
        lineNumber: 11,
        pageNumber: 2,
        itemKind: 'bullet',
        pdfText:
          '• Non-functional square tolerance zones: For cylindrical fasteners, bilateral coordinate tolerances define a square acceptance region that rejects functionally valid holes near the diagonal corners. Converting a 0.07 × 0.07 mm square zone into its circumscribed cylindrical zone (Ø0.10 mm) preserves identical worst-case diagonal clearance while expanding the permissible target area by 57%, reducing manufacturing scrap.',
        simpleExplanation:
          'Bullet 3 — X/Y ± tolerances create a square box, yet a round bolt only cares about circular distance from center! Wrapping a Ø0.10 mm circle around the 0.07 mm square corners keeps the exact same worst-case diagonal safety while unlocking 57% more valid target area and cutting scrap.',
        wordMeanings: [
          {
            word: 'Circumscribed',
            englishMeaning: 'Drawn cleanly around the outer corners of an inner shape.',
            banglaMeaning: 'পরিবৃত্ত / চারপাশ ঘিরে আঁকা',
            similarWords: ['enclosed around', 'wrapped outside'],
          },
          {
            word: 'Manufacturing scrap',
            englishMeaning: 'Finished parts thrown in the trash because they failed inspection.',
            banglaMeaning: 'বাতিল হওয়া উৎপাদন অংশ',
            similarWords: ['waste', 'rejected parts'],
          },
        ],
      },
      {
        id: 's1-l6',
        lineNumber: 12,
        pageNumber: 2,
        itemKind: 'figure',
        pdfText:
          'Figure 1: Bilateral Coordinate Zone (± Square, 0.07 × 0.07 = 0.0049 mm²) vs. ISO GPS Cylindrical Zone (Ø 0.10, Area = (π/4) × 0.10² = 0.00785 mm², +57% Area at identical maximum radial deviation).',
        simpleExplanation:
          'Figure 1 proves the math: a 0.07 mm square has an area of 0.0049 mm², whereas a Ø0.10 mm circle touching its four corners has an area of 0.00785 mm²—57% bigger without allowing the hole center any farther diagonally!',
        wordMeanings: [
          {
            word: 'Radial deviation',
            englishMeaning: 'Straight-line distance from the true target center in any direction.',
            banglaMeaning: 'কেন্দ্র থেকে ব্যাসার্ধ বরাবর বিচ্যুতি',
            similarWords: ['center offset', 'distance from bullseye'],
          },
        ],
      },
      {
        id: 's1-l7',
        lineNumber: 13,
        pageNumber: 2,
        itemKind: 'callout',
        pdfText:
          'Operational Allocation Rule: Retain bilateral (±) tolerances strictly for linear and angular features of size (shaft diameters, bore diameters, slot widths); apply ISO GPS geometrical controls to form, orientation, location, run-out, and freeform profiles.',
        simpleExplanation:
          'Simple rule of thumb for designers: only use ± numbers for sizes you measure with calipers (diameters, widths, thicknesses). Use ISO GPS symbols for shape, tilt, hole positions, spin wobble, and curved surfaces.',
        wordMeanings: [
          {
            word: 'Allocation Rule',
            englishMeaning: 'Guideline deciding which tolerancing tool belongs to each measurement type.',
            banglaMeaning: 'প্রয়োগ বা বণ্টন নিয়ম',
            similarWords: ['assignment rule', 'usage guideline'],
          },
        ],
      },
      {
        id: 's1-l8',
        lineNumber: 14,
        pageNumber: 2,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 1 — Integral vs. Derived Features: An integral feature is a physical surface of the workpiece (e.g., planar face or cylindrical periphery); a derived feature is a theoretical geometric locus extracted from an integral feature (e.g., median line/axis or median plane).',
        simpleExplanation:
          'Principle 1: An integral feature is real physical metal skin you can touch (flat face or cylinder wall). A derived feature is the invisible mathematical centerline or mid-plane inside that real metal.',
        wordMeanings: [
          {
            word: 'Integral vs. Derived',
            englishMeaning: 'Physical outer surface (integral) vs. invisible extracted centerline/plane (derived).',
            banglaMeaning: 'বাস্তব বহিরাবরণ বনাম কাল্পনিক মধ্যরেখা/অক্ষ',
            similarWords: ['real skin vs centerline'],
          },
        ],
      },
      {
        id: 's1-l9',
        lineNumber: 15,
        pageNumber: 2,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 2 — Feature of Size (FOS): A geometrical shape defined by a linear or angular size dimension measurable across opposed elements—specifically a cylinder (shaft/bore), sphere, two parallel opposed planes (slot/tab), cone, or wedge.',
        simpleExplanation:
          'Principle 2: A Feature of Size is any geometry with two opposite sides you can pinch or expand across—specifically cylinders, spheres, parallel slots/tabs, cones, or wedges. A single flat face is NOT a Feature of Size.',
        wordMeanings: [
          {
            word: 'Opposed elements',
            englishMeaning: 'Two opposite walls or faces across from each other.',
            banglaMeaning: 'বিপরীতমুখী পৃষ্ঠ বা অংশ',
            similarWords: ['facing surfaces', 'opposite sides'],
          },
        ],
      },
      {
        id: 's1-l10',
        lineNumber: 16,
        pageNumber: 2,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 3 — Theoretically Exact Dimensions (TEDs): Dimensions enclosed in a rectangular frame (e.g., [32]) carry zero direct ± tolerance; all permissible variation is governed exclusively by the associated geometrical tolerance frame.',
        simpleExplanation:
          'Principle 3: A number inside a rectangular box like [32] has ZERO ± tolerance of its own. It gives the exact target map location, and only the geometric Feature Control Frame decides how much error is allowed around that target.',
        wordMeanings: [
          {
            word: 'Theoretically Exact Dimension (TED)',
            englishMeaning: 'Boxed blueprint number with zero direct ± tolerance.',
            banglaMeaning: 'তাত্ত্বিকভাবে নিখুঁত মাপ (কোনো +/- ছাড় নেই)',
            similarWords: ['basic dimension', 'exact target coordinate'],
          },
        ],
      },
      {
        id: 's1-l11',
        lineNumber: 17,
        pageNumber: 2,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 4 — Rigid Workpiece Principle: Unless modified, inspection is performed in the unrestrained (free) state. Non-rigid workpieces (thin sheet metal, compliant polymers) require an ISO 10579 restraint note coupled with the Free State modifier Ⓕ for unrestrained verification.',
        simpleExplanation:
          'Principle 4: By default, inspectors assume parts are stiff and measure them sitting loosely without clamps. Flimsy parts (sheet metal, rubber/plastic) get bolted onto a test jig per ISO 10579—except features marked Ⓕ, which are checked un-clamped.',
        wordMeanings: [
          {
            word: 'Unrestrained (Free State)',
            englishMeaning: 'Measured freely on the table without clamping forces.',
            banglaMeaning: 'আটকানো ছাড়া মুক্ত অবস্থায় পরীক্ষা',
            similarWords: ['unclamped', 'free-standing'],
          },
        ],
      },
      {
        id: 's1-l12',
        lineNumber: 18,
        pageNumber: 2,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 5 — Independency Principle (ISO Default): Size tolerances and geometrical tolerances are verified independently. A cylindrical shaft may satisfy two-point diameter limits everywhere yet exhibit severe axial curvature unless size and form are explicitly linked via Ⓔ or Ⓜ.',
        simpleExplanation:
          'Principle 5: Under ISO default rules, diameter size and straightness/roundness are checked completely separately! A shaft could measure Ø10.00 everywhere yet bend like a banana—unless you explicitly tie size and shape together with Ⓔ or Ⓜ.',
        wordMeanings: [
          {
            word: 'Independency Principle',
            englishMeaning: 'Default ISO rule that size and shape tolerances do not automatically restrict each other.',
            banglaMeaning: 'স্বাধীনতা নীতি (আকার ও আকৃতি আলাদা পরীক্ষা)',
            similarWords: ['separate verification', 'uncoupled rules'],
          },
        ],
      },
      {
        id: 's1-l13',
        lineNumber: 19,
        pageNumber: 3,
        itemKind: 'numbered',
        pdfText:
          'ISO 8015 Principle 6 — Envelope Requirement (Ⓔ, Taylor’s Principle): Appending Ⓔ to a size specification overrides independency, requiring the surface not to violate an envelope of perfect form at Maximum Material Size (MMS) so it passes a full-form GO-gauge. Applied selectively (~10% of features) to functional mating fits.',
        simpleExplanation:
          'Principle 6: Adding Ⓔ overrides the default banana loophole: when a shaft is at its thickest size (MMS), it must be dead straight and perfectly round so it slides through a full-length GO-gauge tube. Because tight Ⓔ rules cost money, use them only on ~10% of tight mating fits.',
        wordMeanings: [
          {
            word: 'Envelope Requirement (Ⓔ)',
            englishMeaning: 'Taylor’s Principle rule forcing perfect straightness/roundness at maximum material size.',
            banglaMeaning: 'এনভেলপ শর্ত (নিখুঁত আকৃতির আবরণ)',
            similarWords: ['Taylor’s Principle', 'full-form boundary'],
          },
        ],
      },
      {
        id: 's1-l14',
        lineNumber: 20,
        pageNumber: 3,
        itemKind: 'callout',
        pdfText:
          'Title-Block General Tolerances (ISO 2768-1 & ISO 22081): To prevent drawing clutter on non-critical edges, title blocks invoke general tolerance standards. ISO 2768-1 governs untoleranced linear dimensions across four classes: f (fine), m (medium), c (coarse), and v (very coarse)—for example, class m permits ±0.1 mm (≤6 mm), ±0.2 mm (6–30 mm), and ±0.3 mm (30–120 mm). For untoleranced geometrical features, ISO 22081 (2021) supersedes ISO 2768-2.',
        simpleExplanation:
          'Callout Box — Rather than writing ± tolerances on every unimportant edge, drawings use a blanket note in the corner title block: ISO 2768-1 (classes f, m, c, v) sets default ± limits by part size, and ISO 22081 (replacing ISO 2768-2) sets default geometric tolerances.',
        wordMeanings: [
          {
            word: 'Title-Block General Tolerances',
            englishMeaning: 'Blanket tolerances in the corner box applying to all unmarked dimensions.',
            banglaMeaning: 'টাইটেল-ব্লক সাধারণ সহনশীলতা',
            similarWords: ['default corner rules', 'blanket tolerances'],
          },
          {
            word: 'Supersedes',
            englishMeaning: 'Officially replaces an older standard.',
            banglaMeaning: 'পুরোনো নিয়মের বদলে কার্যকর হওয়া',
            similarWords: ['replaces', 'updates'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 1 explains why old ± X/Y tolerancing causes inconsistent setups, chained error buildup, and wasted good holes (switching to round Ø0.10 zones wins +57% usable area). It also teaches the 6 foundational ISO 8015 rules (physical vs centerline features, Features of Size, exact boxed TEDs, rigid default, independent size vs form, and optional Ⓔ envelopes) plus blanket title-block defaults (ISO 2768-1 / ISO 22081).',
    banglaTopicSummary:
      'সেকশন ১ দেখায় কেন প্রচলিত ± মাপ বিভ্রান্তি ও ৫৭% কম এলাকা দেয়, এবং ISO 8015-এর ৬টি মূল নীতি (বাস্তব বনাম কাল্পনিক অক্ষ, FOS, TED, অনমনীয় অংশ, স্বাধীনতা নীতি ও Ⓔ এনভেলপ) ও সাধারণ টাইটেল-ব্লক নিয়ম (ISO 2768-1 / 22081) ব্যাখ্যা করে।',
    keyTakeaways: [
      'Round Ø0.10 zones expand acceptance area by +57% over 0.07×0.07 square zones.',
      'Six ISO 8015 rules define Integral/Derived, FOS, TEDs, Rigid default, Independency, and Envelope (Ⓔ).',
      'ISO 2768-1 (f/m/c/v) covers unmarked ± sizes; ISO 22081 covers unmarked geometrical features.',
    ],
  },
  {
    id: 'sec-2',
    sectionNumber: 'Section 2',
    title: 'Feature Control Frame Syntax & All 14 ISO 1101 Characteristics',
    pageRange: 'Pages 3–4',
    lines: [
      {
        id: 's2-l1',
        lineNumber: 21,
        pageNumber: 3,
        itemKind: 'paragraph',
        pdfText:
          'Every ISO GPS specification is encoded in a compartmentalized Feature Control Frame (FCF) read strictly from left to right. In Figure 2, the complete specification reads: for three holes of size Ø6.5 ± 0.2 mm, the derived axis of each hole shall lie within a cylindrical position zone of Ø0.02 mm at Maximum Material Condition (Ⓜ), evaluated as a Combined Zone (CZ) relative to Primary Datum A (at Ⓜ), Secondary Datum B, and Tertiary Datum C.',
        simpleExplanation:
          'A Feature Control Frame is a left-to-right sentence in boxes. The Figure 2 example says: "All 3 holes (Ø6.5 ± 0.2) must have their centerlines inside a Ø0.02 mm cylinder (plus Ⓜ bonus), checked together as one locked group (CZ) after clamping first on Datum A (with Ⓜ shift), then B, then C."',
        wordMeanings: [
          {
            word: 'Compartmentalized',
            englishMeaning: 'Split into clear sequential boxes.',
            banglaMeaning: 'বক্সে বক্সে বিভক্ত',
            similarWords: ['segmented', 'boxed'],
          },
        ],
      },
      {
        id: 's2-l2',
        lineNumber: 22,
        pageNumber: 3,
        itemKind: 'figure',
        pdfText:
          'Figure 2 Anatomy & Leader-line attachment rule: Box 1 = Characteristic Symbol (Position ⌖) → Box 2 = Tolerance Zone (Ø0.02) + Modifiers (Ⓜ CZ) → Box 3 = Datum System (1st A Ⓜ, 2nd B, 3rd C). A leader aligned with a size dimension extension governs the derived median line/plane; a leader pointing directly to (or offset from) a surface governs the integral surface.',
        simpleExplanation:
          'Figure 2 shows every compartment of the box AND a super-important arrow rule: if the arrow lines up with the size dimension lines, it controls the invisible center axis; if it touches the drawn outline directly, it controls the physical outer skin.',
        wordMeanings: [
          {
            word: 'Leader-line attachment rule',
            englishMeaning: 'Rule stating whether an arrow controls outer skin or centerline depending on where it points.',
            banglaMeaning: 'তীর-রেখা সংযোগের নিয়ম',
            similarWords: ['arrow placement rule', 'pointer rule'],
          },
        ],
      },
      {
        id: 's2-l3',
        lineNumber: 23,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Form #1 — Straightness (—) · Datum: No · Constrains an integral line element or derived axis to a straight boundary.',
        simpleExplanation:
          'Form 1/4: Straightness checks that a single line along a surface—or the centerline axis of a pin—does not bend like a banana. Needs NO datum.',
        wordMeanings: [
          {
            word: 'Straightness (—)',
            englishMeaning: 'How straight a surface line or center axis must remain.',
            banglaMeaning: 'সরলতা (আঁকাবাঁকা না হওয়া)',
            similarWords: ['non-bending', 'linearity'],
          },
        ],
      },
      {
        id: 's2-l4',
        lineNumber: 24,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Form #2 — Flatness (⏥) · Datum: No · Constrains an integral plane (or derived median plane) between two parallel planes.',
        simpleExplanation:
          'Form 2/4: Flatness ensures an entire flat surface (or mid-plane) fits cleanly between two imaginary flat glass sheets spaced `t` apart. Needs NO datum.',
        wordMeanings: [
          {
            word: 'Flatness (⏥)',
            englishMeaning: 'Smoothness of a 2D surface between two parallel planes.',
            banglaMeaning: 'সমতলতা',
            similarWords: ['evenness', 'planarity'],
          },
        ],
      },
      {
        id: 's2-l5',
        lineNumber: 25,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Form #3 — Roundness (○) · Datum: No · Constrains each independent 2D circular cross-section between concentric circles.',
        simpleExplanation:
          'Form 3/4: Roundness slices a shaft like salami and checks that every individual 2D ring fits between two same-center circles separated by `t`. Needs NO datum.',
        wordMeanings: [
          {
            word: 'Concentric circles',
            englishMeaning: 'Two circles sharing the exact same center point.',
            banglaMeaning: 'সমকেন্দ্রিক বৃত্ত',
            similarWords: ['same-center rings', 'nested circles'],
          },
        ],
      },
      {
        id: 's2-l6',
        lineNumber: 26,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Form #4 — Cylindricity (⌭) · Datum: No · Constrains an entire 3D cylindrical surface between two coaxial cylinders.',
        simpleExplanation:
          'Form 4/4: Cylindricity checks the whole 3D cylinder skin at once inside two nested pipes—stopping ovality, cone taper, and banana-bend all together. Needs NO datum.',
        wordMeanings: [
          {
            word: 'Coaxial cylinders',
            englishMeaning: 'Two nested cylinders sharing the exact same center axis.',
            banglaMeaning: 'সম-অক্ষীয় সিলিন্ডার',
            similarWords: ['nested tubes', 'same-axis pipes'],
          },
        ],
      },
      {
        id: 's2-l7',
        lineNumber: 27,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Orientation #5 — Parallelism (∥) · Datum: Yes · Controls 0° orientation of a surface or axis relative to a datum.',
        simpleExplanation:
          'Orientation 1/3: Parallelism keeps a top face or hole axis running at 0° parallel to a reference Datum wall.',
        wordMeanings: [
          {
            word: 'Parallelism (∥)',
            englishMeaning: 'Staying 0° evenly aligned beside a datum surface or axis.',
            banglaMeaning: 'সমান্তরালতা',
            similarWords: ['0-degree alignment', 'even spacing'],
          },
        ],
      },
      {
        id: 's2-l8',
        lineNumber: 28,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Orientation #6 — Perpendicularity (⊥) · Datum: Yes · Controls 90° orientation of a surface or axis relative to a datum.',
        simpleExplanation:
          'Orientation 2/3: Perpendicularity forces a wall or pin to stand dead square at 90° relative to its Datum base.',
        wordMeanings: [
          {
            word: 'Perpendicularity (⊥)',
            englishMeaning: 'Standing square at an exact 90° right angle to a datum.',
            banglaMeaning: 'লম্বতা (৯০° কোণ)',
            similarWords: ['squareness', '90-degree alignment'],
          },
        ],
      },
      {
        id: 's2-l9',
        lineNumber: 29,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Orientation #7 — Angularity (∠) · Datum: Yes · Controls a specified TED angle (other than 0°/90°) relative to a datum.',
        simpleExplanation:
          'Orientation 3/3: Angularity controls any other boxed slope angle (like 30° or 45°) relative to a reference Datum.',
        wordMeanings: [
          {
            word: 'Angularity (∠)',
            englishMeaning: 'Tilted surface accuracy at a boxed target angle other than 0° or 90°.',
            banglaMeaning: 'কৌণিকতা / নির্ধারিত ঢাল',
            similarWords: ['sloped alignment', 'angle control'],
          },
        ],
      },
      {
        id: 's2-l10',
        lineNumber: 30,
        pageNumber: 3,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Location #8 — Position (⌖) · Datum: Yes / No* · Controls the location of a derived axis/plane relative to TED true position.',
        simpleExplanation:
          'Location 1/3: Position is the workhorse symbol that locks a hole’s or slot’s center onto its exact boxed TED coordinates (*without datums it checks relative spacing between holes in the group).',
        wordMeanings: [
          {
            word: 'True position',
            englishMeaning: 'Exact theoretical center location defined by boxed TED dimensions.',
            banglaMeaning: 'প্রকৃত তাত্ত্বিক অবস্থান',
            similarWords: ['exact bullseye', 'target coordinate'],
          },
        ],
      },
      {
        id: 's2-l11',
        lineNumber: 31,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Location #9 — Concentricity / Coaxiality (◎) · Datum: Yes · Aligns the derived center point (2D) or axis (3D) to a datum point or axis.',
        simpleExplanation:
          'Location 2/3: Concentricity/Coaxiality ensures two cylinders (or circles) share the exact same center axis.',
        wordMeanings: [
          {
            word: 'Coaxiality (◎)',
            englishMeaning: 'Two 3D cylinders sharing one aligned straight center axis.',
            banglaMeaning: 'সম-অক্ষতা',
            similarWords: ['shared axis', 'centerline alignment'],
          },
        ],
      },
      {
        id: 's2-l12',
        lineNumber: 32,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Location #10 — Symmetry (⌯) · Datum: Yes · Centers a derived median plane symmetrically about a datum median plane.',
        simpleExplanation:
          'Location 3/3: Symmetry keeps the middle plane of a slot or tab centered evenly on the middle plane of a Datum feature.',
        wordMeanings: [
          {
            word: 'Symmetry (⌯)',
            englishMeaning: 'Equal centering of a feature’s middle plane around a datum mid-plane.',
            banglaMeaning: 'প্রতিসাম্যতা (দুই পাশে সমান অবস্থান)',
            similarWords: ['centered balance', 'mirror centering'],
          },
        ],
      },
      {
        id: 's2-l13',
        lineNumber: 33,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Run-out #11 — Circular Run-out (↗) · Datum: Yes · Limits composite radial or axial variation per individual cross-section over 360° rotation.',
        simpleExplanation:
          'Run-out 1/2: Circular Run-out spins the part one turn under a stationary dial needle at one ring/spot at a time, measuring wobble and off-center spin at that ring.',
        wordMeanings: [
          {
            word: 'Circular Run-out (↗)',
            englishMeaning: '360° spin wobble check at one cross-section ring at a time.',
            banglaMeaning: 'বৃত্তাকার রান-আউট (একটি নির্দিষ্ট অংশে ঘূর্ণন বিচ্যুতি)',
            similarWords: ['ring wobble', 'single-slice spin check'],
          },
        ],
      },
      {
        id: 's2-l14',
        lineNumber: 34,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Run-out #12 — Total Run-out (↗↗) · Datum: Yes · Limits composite variation across the entire cylindrical or end surface over 360° rotation.',
        simpleExplanation:
          'Run-out 2/2: Total Run-out sweeps the dial needle continuously across the whole shaft or face while spinning, catching wobble, taper, and bend everywhere.',
        wordMeanings: [
          {
            word: 'Total Run-out (↗↗)',
            englishMeaning: 'Full-surface 360° spin sweep catching all shape and alignment wobble together.',
            banglaMeaning: 'সামগ্রিক রান-আউট (পুরো পৃষ্ঠ জুড়ে ঘূর্ণন বিচ্যুতি)',
            similarWords: ['full-surface spin check', 'total wobble'],
          },
        ],
      },
      {
        id: 's2-l15',
        lineNumber: 35,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'ISO 1101 Profile #13 & #14 — Line Profile (⌒) & Surface Profile (⌓) · Datum: Optional* · Line Profile constrains 2D cross-sectional curves within a uniform offset band; Surface Profile constrains a full 3D surface within a uniform spatial tolerance envelope.',
        simpleExplanation:
          'Profile 13 & 14: Line Profile checks a 2D curved slice; Surface Profile wraps a 3D blanket around an entire curved CAD surface. (*Without datums they check shape alone; with datums + TEDs they control shape, angle, and location together.)',
        wordMeanings: [
          {
            word: 'Uniform offset envelope',
            englishMeaning: 'Evenly thick tolerance blanket hugging both sides of an ideal curved surface.',
            banglaMeaning: 'সমান পুরুত্বের আকৃতি-বেষ্টনী',
            similarWords: ['3D tolerance skin', 'offset shell'],
          },
        ],
      },
      {
        id: 's2-l16',
        lineNumber: 36,
        pageNumber: 4,
        itemKind: 'paragraph',
        pdfText:
          'Restricted-Area & Auxiliary Plane Indicators: A slash syntax restricts evaluation to any sliding subregion of stated length or area—e.g., [— | 0.1 / 50] limits straightness over every 50 mm segment, and [⏥ | 0.05 / 20 × 20] limits flatness over every 20 × 20 mm patch. Auxiliary plane indicators (e.g., // A in angle brackets at the right of the FCF) explicitly define intersection-plane or orientation-plane directions in 2D views.',
        simpleExplanation:
          'Two advanced FCF helpers: (1) Slash syntax (0.05 / 20×20) guarantees no sharp local bump inside any sliding 20×20 mm square on a huge plate, and (2) angle-bracket indicators like <// A> tell the inspector which direction to slice or aim the flatness/straightness measurement on a 2D drawing.',
        wordMeanings: [
          {
            word: 'Subregion',
            englishMeaning: 'A smaller sliding window or patch inside a larger surface.',
            banglaMeaning: 'ক্ষুদ্রতর স্থানীয় অংশ বা খণ্ড',
            similarWords: ['local patch', 'sliding window'],
          },
          {
            word: 'Auxiliary plane indicator',
            englishMeaning: 'Extra symbol beside an FCF specifying which viewing/cutting plane direction to measure in.',
            banglaMeaning: 'পরিমাপের দিক নির্দেশক সহায়ক তল চিহ্ন',
            similarWords: ['plane direction indicator', 'slice orientation tag'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 2 covers every compartment of a Feature Control Frame (read left-to-right), the arrow placement rule (size line = axis, surface = skin), all 14 ISO 1101 symbols across 5 categories (4 Form, 3 Orientation, 3 Location, 2 Run-out, 2 Profile), plus slash area limits and viewing-plane indicators.',
    banglaTopicSummary:
      'সেকশন ২-এ ফিচার কন্ট্রোল ফ্রেম বাম থেকে ডানে পড়ার নিয়ম, তীর-রেখার নিয়ম এবং ISO 1101-এর সবগুলো ১৪টি প্রতীক (ফর্ম, ওরিয়েন্টেশন, লোকেশন, রান-আউট ও প্রোফাইল) বিস্তারিতভাবে তালিকাভুক্ত করা হয়েছে।',
    keyTakeaways: [
      'Read left-to-right: Characteristic -> Tolerance Zone + Modifiers -> Datums A | B | C.',
      'All 14 symbols span Form (4, no datum), Orientation (3), Location (3), Run-out (2), Profile (2).',
      'Slash syntax limits local patches (e.g. 0.05 / 20×20); angle brackets specify slice planes.',
    ],
  },
  {
    id: 'sec-3',
    sectionNumber: 'Section 3',
    title: 'All 9 Modifiers, MMR/LMR, Bonus Tolerance & Virtual Condition (MMVS)',
    pageRange: 'Pages 4–6',
    lines: [
      {
        id: 's3-l1',
        lineNumber: 37,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓜ — Maximum Material Req. (MMR): Grants bonus geometrical tolerance as feature size departs from MMS; guarantees clearance assembly fits.',
        simpleExplanation:
          'Modifier 1/9 (Ⓜ): Gives extra wiggle room whenever a shaft is cut slightly thinner or a hole is drilled slightly wider than worst-case size—while 100% guaranteeing parts still bolt together.',
        wordMeanings: [
          {
            word: 'Maximum Material Req. (Ⓜ)',
            englishMeaning: 'Bonus tolerance modifier guaranteeing worst-case clearance fit.',
            banglaMeaning: 'সর্বোচ্চ উপাদান শর্ত (বোনাস সহনশীলতা)',
            similarWords: ['MMC modifier', 'bonus fit rule'],
          },
        ],
      },
      {
        id: 's3-l2',
        lineNumber: 38,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓛ — Least Material Req. (LMR): Grants bonus tolerance as size departs from LMS; guarantees minimum wall thickness or edge distance.',
        simpleExplanation:
          'Modifier 2/9 (Ⓛ): Protects thin metal walls from tearing by granting bonus only when moving away from the thinnest-wall limit (LMS).',
        wordMeanings: [
          {
            word: 'Least Material Req. (Ⓛ)',
            englishMeaning: 'Modifier protecting minimum wall thickness or edge distance.',
            banglaMeaning: 'সর্বনিম্ন উপাদান শর্ত (দেয়ালের পুরুত্ব রক্ষা)',
            similarWords: ['LMC modifier', 'wall-protection rule'],
          },
        ],
      },
      {
        id: 's3-l3',
        lineNumber: 39,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓡ — Reciprocity Req. (RPR): Appended after Ⓜ or Ⓛ; permits unused geometrical tolerance to expand the permissible size range.',
        simpleExplanation:
          'Modifier 3/9 (Ⓡ): Works in reverse! If the machinist drills a hole dead-on center with extra accuracy, Ⓡ lets them trade that unused geometric accuracy for a slightly wider allowed diameter.',
        wordMeanings: [
          {
            word: 'Reciprocity Req. (Ⓡ)',
            englishMeaning: 'Allows unused geometric accuracy to widen permissible size limits.',
            banglaMeaning: 'পারস্পরিক বিনিময় শর্ত',
            similarWords: ['two-way trade', 'reverse bonus'],
          },
        ],
      },
      {
        id: 's3-l4',
        lineNumber: 40,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓔ — Envelope Requirement: Enforces a perfect-form boundary at MMS (Taylor’s Principle) for individual FOS gauging.',
        simpleExplanation:
          'Modifier 4/9 (Ⓔ): Forces a single pin or bore to stay straight/round enough at max material size so it never jams inside a full-length GO-gauge.',
        wordMeanings: [
          {
            word: 'Taylor’s Principle',
            englishMeaning: 'Rule tying size limits to a perfect-form GO-gauge boundary.',
            banglaMeaning: 'টেলরের এনভেলপ নীতি',
            similarWords: ['perfect-form boundary'],
          },
        ],
      },
      {
        id: 's3-l5',
        lineNumber: 41,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifiers CZ / SZ — Combined / Separate Zone: CZ evaluates multiple toleranced features as one rigid pattern; SZ evaluates each independently.',
        simpleExplanation:
          'Modifier 5/9 (CZ / SZ): CZ locks all holes in a bolt pattern together as one rigid group; SZ lets each hole be judged completely separately.',
        wordMeanings: [
          {
            word: 'CZ / SZ',
            englishMeaning: 'Combined Zone (one shared locked group) vs. Separate Zone (checked individually).',
            banglaMeaning: 'সম্মিলিত জোন বনাম পৃথক জোন',
            similarWords: ['grouped vs individual'],
          },
        ],
      },
      {
        id: 's3-l6',
        lineNumber: 42,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓟ — Projected Tolerance Zone: Extends the tolerance zone outward from a threaded hole through the mating part thickness.',
        simpleExplanation:
          'Modifier 6/9 (Ⓟ): Instead of checking a tapped screw hole only inside its threads, Ⓟ projects a pin upward through the mating plate thickness so a tilted screw won’t jam.',
        wordMeanings: [
          {
            word: 'Projected Tolerance Zone (Ⓟ)',
            englishMeaning: 'Extends tolerance verification outward above a threaded hole.',
            banglaMeaning: 'বর্ধিত টলারেন্স জোন',
            similarWords: ['extended height check'],
          },
        ],
      },
      {
        id: 's3-l7',
        lineNumber: 43,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifier Ⓕ — Free State: Specifies verification of a non-rigid workpiece in its unrestrained state (all other callouts apply clamped).',
        simpleExplanation:
          'Modifier 7/9 (Ⓕ): On thin/bendy parts that normally get clamped during testing, Ⓕ flags specific shapes checked loose on the table.',
        wordMeanings: [
          {
            word: 'Free State (Ⓕ)',
            englishMeaning: 'Unclamped inspection condition for flexible/thin parts.',
            banglaMeaning: 'মুক্ত বা ক্ল্যাম্প-বিহীন অবস্থা',
            similarWords: ['unclamped check'],
          },
        ],
      },
      {
        id: 's3-l8',
        lineNumber: 44,
        pageNumber: 4,
        itemKind: 'table-row',
        pdfText:
          'Modifiers UZ / UF — Unequal / United Feature: UZ shifts a profile zone inward (−) or outward (+); UF merges adjacent faces into one continuous feature.',
        simpleExplanation:
          'Modifier 8/9 (UZ / UF): UZ shifts a curved profile blanket inward (remove extra metal) or outward; UF blends neighboring faces into one continuous curved surface.',
        wordMeanings: [
          {
            word: 'UZ / UF',
            englishMeaning: 'Shifted profile band (UZ) and smoothly merged multi-face surface (UF).',
            banglaMeaning: 'অসম প্রোফাইল জোন / সংযুক্ত পৃষ্ঠ',
            similarWords: ['offset zone / merged faces'],
          },
        ],
      },
      {
        id: 's3-l9',
        lineNumber: 45,
        pageNumber: 5,
        itemKind: 'table-row',
        pdfText:
          'Modifiers MD / LD / PD — Thread Diameter Basis: Threads default to Pitch Diameter (PD); specify MD (major) or LD (minor) to override.',
        simpleExplanation:
          'Modifier 9/9 (MD / LD / PD): By default, screw-thread tolerances apply to the middle Pitch Diameter (PD). Write MD for outer crests or LD for inner root valleys.',
        wordMeanings: [
          {
            word: 'Pitch Diameter (PD)',
            englishMeaning: 'Effective middle diameter of screw threads where tooth width equals gap width.',
            banglaMeaning: 'স্ক্রু থ্রেডের মধ্যবর্তী কার্যকর ব্যাস (পিচ ডায়ামিটার)',
            similarWords: ['thread mid-diameter', 'effective thread size'],
          },
        ],
      },
      {
        id: 's3-l10',
        lineNumber: 46,
        pageNumber: 5,
        itemKind: 'formula',
        pdfText:
          'Mathematical Formulation of MMVS & Bonus: External (Shaft/Pin): MMS = largest Ø, LMS = smallest Ø, MMVS = MMS + t_geom. Internal (Hole/Slot): MMS = smallest Ø, LMS = largest Ø, MMVS = MMS − t_geom. Bonus = |d_actual − MMS| ⇒ t_total = t_stated + Bonus.',
        simpleExplanation:
          'Core math formulas: MMVS is the fixed GO-gauge boundary (shaft = MMS + tolerance; hole = MMS − tolerance). Every millimeter the actual part stays away from MMS gives 1:1 bonus tolerance.',
        wordMeanings: [
          {
            word: 'MMVS (GO-gauge boundary)',
            englishMeaning: 'Combined worst-case boundary gauge (ring for shaft, pin for hole).',
            banglaMeaning: 'তাত্ত্বিক গো-গেজ সীমানা মাপ',
            similarWords: ['virtual condition', 'GO-gauge size'],
          },
        ],
      },
      {
        id: 's3-l11',
        lineNumber: 47,
        pageNumber: 5,
        itemKind: 'example',
        pdfText:
          'Worked Example 1 (Shaft & Hole Bonus Tables, Figure 3): External Shaft Ø10 (0/−0.1) with Straightness Ø0.1 Ⓜ fits Ø10.10 mm ring gauge: 10.00 (MMS) → 0.10 total; 9.95 → 0.05 bonus = 0.15 total; 9.90 (LMS) → 0.10 bonus = 0.20 total. Internal Hole Ø12 (+0.1/0) with Position Ø0.2 Ⓜ accepts Ø11.80 mm pin gauge: 12.00 (MMS) → 0.20 total; 12.05 → 0.25 total; 12.10 (LMS) → 0.30 total.',
        simpleExplanation:
          'Worked Example 1 & Figure 3: As the shaft shrinks from 10.00 to 9.90 mm, straightness allowance doubles from 0.10 to 0.20 mm (and always fits the Ø10.10 ring gauge). As the hole widens from 12.00 to 12.10 mm, position allowance grows from 0.20 to 0.30 mm (and always accepts the Ø11.80 pin).',
        wordMeanings: [
          {
            word: 'Permissible axial bend',
            englishMeaning: 'Maximum curved centerline bend allowed while still fitting the ring gauge.',
            banglaMeaning: 'অনুমোদিত অক্ষীয় বাঁক',
            similarWords: ['allowed shaft bow'],
          },
        ],
      },
      {
        id: 's3-l12',
        lineNumber: 48,
        pageNumber: 5,
        itemKind: 'bullet',
        pdfText:
          '• Zero Geometrical Tolerance at MMC (0 Ⓜ): Specifying Ø10.5 (+0.4/−0.3) with [⌖ | Ø0 Ⓜ CZ | A | B | C] establishes the identical 10.2 mm MMVS GO-gauge boundary as Ø10.5 (+0.4/0) with Ø0.3 Ⓜ, while allowing manufacturing to trade size and positional accuracy continuously.',
        simpleExplanation:
          'Bullet 1 (Advanced MMR) — Writing Ø0 Ⓜ is not impossible! It simply locks the GO-gauge pin at 10.2 mm and lets the shop smoothly trade hole oversize for center shift all the way down to zero bonus.',
        wordMeanings: [
          {
            word: 'Zero Geometrical Tolerance at MMC',
            englishMeaning: 'Using 0Ⓜ so all positional allowance comes dynamically from hole oversize above MMVS.',
            banglaMeaning: 'শূন্য জ্যামিতিক সহনশীলতা (আকার-অবস্থান বিনিময়)',
            similarWords: ['0M dynamic fit', 'full size-position trade'],
          },
        ],
      },
      {
        id: 's3-l13',
        lineNumber: 49,
        pageNumber: 5,
        itemKind: 'bullet',
        pdfText:
          '• Datum Feature at MMC (e.g., B Ⓜ): Does not enlarge individual hole tolerance zones; instead, departure of datum feature B from its MMS permits rigid-body shift (datum shift) of the entire Combined Zone (CZ) pattern.',
        simpleExplanation:
          'Bullet 2 (Advanced MMR) — Putting Ⓜ on Datum B does NOT make individual bolt holes bigger targets relative to each other—it lets the entire rigid pattern slide together on the loose Datum B locator pin.',
        wordMeanings: [
          {
            word: 'Datum shift',
            englishMeaning: 'Rigid movement of a full feature pattern when a datum feature is away from MMS.',
            banglaMeaning: 'ডেটাম শিফট (পুরো প্যাটার্নের একসাথে স্থানান্তর)',
            similarWords: ['pattern float', 'rigid shift'],
          },
        ],
      },
      {
        id: 's3-l14',
        lineNumber: 50,
        pageNumber: 6,
        itemKind: 'bullet',
        pdfText:
          '• LMR (Ⓛ) for Minimum Wall Thickness: A Ø12 (0/−0.5) outer cylinder (Datum A) with a Ø9 (+0.5/0) bore controlled by [◎ | Ø0 Ⓛ | A Ⓛ] guarantees minimum radial wall thickness at LMS is never below (11.5 − 9.5) / 2 = 1.0 mm.',
        simpleExplanation:
          'Bullet 3 (Advanced LMR) — Putting Ⓛ on both outer wall and inner bore guarantees that even in the worst thinnest-metal combination (11.5 mm OD, 9.5 mm ID), at least 1.0 mm of metal wall survives all around.',
        wordMeanings: [
          {
            word: 'Radial wall thickness',
            englishMeaning: 'Thickness of metal measured from inner bore wall straight out to outer cylinder wall.',
            banglaMeaning: 'ব্যাসার্ধ বরাবর দেয়ালের পুরুত্ব',
            similarWords: ['shell thickness', 'edge wall'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 3 explains all 9 blueprint modifiers (Ⓜ, Ⓛ, Ⓡ, Ⓔ, CZ/SZ, Ⓟ, Ⓕ, UZ/UF, MD/LD/PD), proves the GO-gauge MMVS and bonus tolerance math with full Shaft & Hole tables, and shows 3 advanced shop applications: zero tolerance at MMC (0 Ⓜ), whole-pattern Datum Shift (B Ⓜ), and wall-thickness protection with Ⓛ.',
    banglaTopicSummary:
      'সেকশন ৩-এ সব ৯টি মডিফায়ার, বোনাস টলারেন্স ও GO-গেজ (MMVS) নির্ণয়ের পূর্ণাঙ্গ অংক এবং ৩টি উন্নত প্রয়োগ (0 Ⓜ, ডেটাম শিফট ও LMR Ⓛ দিয়ে দেয়ালের পুরুত্ব রক্ষা) আলোচনা করা হয়েছে।',
    keyTakeaways: [
      'All 9 modifiers control bonus, reciprocity, envelopes, patterns, projection, free state, profile shift, and thread basis.',
      'Shaft MMVS = MMS + t; Hole MMVS = MMS − t; Bonus = |d_actual − MMS|.',
      '0 Ⓜ lets shops trade size & position; B Ⓜ grants whole-pattern shift; Ⓛ protects minimum wall thickness.',
    ],
  },
  {
    id: 'sec-4',
    sectionNumber: 'Section 4',
    title: 'Form Tolerances (Datum-Independent) & Roundness Metrology Note',
    pageRange: 'Page 6',
    lines: [
      {
        id: 's4-l1',
        lineNumber: 51,
        pageNumber: 6,
        itemKind: 'paragraph',
        pdfText:
          'Form tolerances govern the intrinsic geometry of a single feature independently of location or orientation; consequently, they never reference datums. On integral surfaces, only the Free State modifier (Ⓕ) is permitted; when Flatness or Straightness is applied to a derived median plane or axis (FOS), Ⓜ and Ⓛ are admissible.',
        simpleExplanation:
          'Form tolerances measure a part strictly against itself—never write Datum letters inside a Form box! On outer skins, only Ⓕ is allowed; only when Flatness or Straightness controls a center axis/plane (FOS) can you add Ⓜ or Ⓛ.',
        wordMeanings: [
          {
            word: 'Admissible',
            englishMeaning: 'Officially permitted by the standard.',
            banglaMeaning: 'অনুমোদিত / গ্রহণযোগ্য',
            similarWords: ['allowed', 'valid', 'permitted'],
          },
        ],
      },
      {
        id: 's4-l2',
        lineNumber: 52,
        pageNumber: 6,
        itemKind: 'table-row',
        pdfText:
          'Form Table — Flatness (⏥): Zone = Two parallel planes separated by distance t. Admissible vs. Rejected = Tilt or wedge acceptable; waviness, bowing, and twist rejected. Verification = Level workpiece on 3 adjustable jacks; sweep dial indicator (max − min).',
        simpleExplanation:
          'Flatness Table Row: A flat face can sit tilted overall (wedge), as long as bumps/waves/twist stay inside `t`. Inspectors level the part on 3 screw jacks until the highest/lowest spots equalize, then sweep a dial gauge.',
        wordMeanings: [
          {
            word: 'Waviness, bowing, and twist',
            englishMeaning: 'Ripples, curved bending, or corkscrew warping across a surface.',
            banglaMeaning: 'ঢেউখেলানো, বাঁকা বা মোচড়ানো ত্রুটি',
            similarWords: ['warping', 'rippling', 'cupping'],
          },
        ],
      },
      {
        id: 's4-l3',
        lineNumber: 53,
        pageNumber: 6,
        itemKind: 'table-row',
        pdfText:
          'Form Table — Straightness (—): Zone = Two parallel lines (surface) or cylindrical tube Øt (derived axis). Admissible vs. Rejected = Axis control permits taper/barrel; axial bending rejected. Verification = Linear dial indicator sweep (surface); opposed gauges or CMM (axis).',
        simpleExplanation:
          'Straightness Table Row: Controlling the center axis stops the shaft from bending like a bow, yet still permits slight cone taper or barreling. Checked with linear dial sweeps (surface) or CMM/two-sided gauges (axis).',
        wordMeanings: [
          {
            word: 'Taper / Barrel',
            englishMeaning: 'Cone-shaped thinning (taper) or middle bulging (barrel) while axis remains straight.',
            banglaMeaning: 'শঙ্কু আকৃতি বা মাঝখানে স্ফীত হওয়া',
            similarWords: ['conical slant', 'middle bulge'],
          },
        ],
      },
      {
        id: 's4-l4',
        lineNumber: 54,
        pageNumber: 6,
        itemKind: 'table-row',
        pdfText:
          'Form Table — Roundness (○): Zone = Two concentric circles separated radially by t at each 2D section. Admissible vs. Rejected = Tapered or bent cylinder passes; oval or lobed cross-sections rejected. Verification = Precision roundness spindle (polar plot) or 3-point V-block method.',
        simpleExplanation:
          'Roundness Table Row: Checks each thin 2D slice separately—so an egg-shaped oval or 3-lobed triangle fails, even though a bent or cone-shaped shaft still passes slice-by-slice! Checked on a precision rotary spindle or 3-point V-block.',
        wordMeanings: [
          {
            word: 'Polar plot',
            englishMeaning: '360° circular graph drawn by a roundness tester showing tiny bumps magnified.',
            banglaMeaning: '৩৬০° বৃত্তাকার পরিমাপ চিত্র',
            similarWords: ['circular chart', 'roundness trace'],
          },
        ],
      },
      {
        id: 's4-l5',
        lineNumber: 55,
        pageNumber: 6,
        itemKind: 'table-row',
        pdfText:
          'Form Table — Cylindricity (⌭): Zone = Two coaxial cylinders separated radially by t over full length. Admissible vs. Rejected = Strictest form control: simultaneously rejects ovality, taper, and bending. Verification = Multi-section or helical CMM / form-tester scan over full axial span.',
        simpleExplanation:
          'Cylindricity Table Row: The toughest form rule—checks ovality, taper, AND bending across the entire cylinder skin simultaneously via helical or multi-ring CMM scanning.',
        wordMeanings: [
          {
            word: 'Helical scan',
            englishMeaning: 'Spiral probe path wrapping continuously from one end of a shaft to the other.',
            banglaMeaning: 'সর্পিল স্ক্যান পরিমাপ',
            similarWords: ['spiral trace', 'continuous barrel scan'],
          },
        ],
      },
      {
        id: 's4-l6',
        lineNumber: 56,
        pageNumber: 6,
        itemKind: 'callout',
        pdfText:
          'Metrology Note — Inadequacy of Two-Point Micrometers for Roundness: A two-point micrometer measures only diametral span and fails to detect constant-width odd-lobed profiles (such as 3-lobed shafts generated by centerless grinding). Valid roundness inspection requires a rotational spindle or V-block measurement corrected by lobing factor k: δ_r = (A_max − A_min) / k (for 3-lobed profiles, k = 3 in a 60° V-block; k = 2 in a 90° V-block).',
        simpleExplanation:
          'Important Metrology Warning: A regular two-jaw micrometer gives identical readings all around a 3-lobed "rounded triangle" shaft! You MUST spin it on a rotary spindle or V-block and divide the dial swing (A_max − A_min) by the lobing factor k (k=3 for 60° V-block, k=2 for 90° V-block).',
        wordMeanings: [
          {
            word: 'Constant-width odd-lobed profile',
            englishMeaning: '3- or 5-lobe out-of-round shape whose opposite caliper width never changes.',
            banglaMeaning: 'সমান প্রস্থের বিজোড়-খাঁজযুক্ত গোল ত্রুটি',
            similarWords: ['Reuleaux triangle', '3-lobed profile'],
          },
          {
            word: 'Lobing factor (k)',
            englishMeaning: 'Divisor adjusting V-block dial swing for odd-lobed shaft geometry.',
            banglaMeaning: 'খাঁজ সংশোধন গুণাঙ্ক (k)',
            similarWords: ['V-block correction divisor'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 4 gives the complete handbook table for all 4 Form tolerances (Flatness, Straightness, Roundness, Cylindricity)—including exact tolerance zone shapes, what errors pass/fail, and real shop measurement methods—plus the crucial warning about why two-point micrometers cannot detect 3-lobed out-of-round shafts.',
    banglaTopicSummary:
      'সেকশন ৪-এ ডেটাম-বিহীন ৪টি ফর্ম টলারেন্সের জোন, গ্রহণযোগ্য বনাম বাতিল আকৃতি ও পরিমাপ পদ্ধতি দেওয়া হয়েছে এবং কেন ২-পয়েন্ট মাইক্রোমিটার ৩-লোব ত্রুটি ধরতে পারে না তা দেখানো হয়েছে।',
    keyTakeaways: [
      'Form tolerances NEVER take Datums.',
      'Cylindricity rejects ovality, taper, and bending simultaneously.',
      'For 3-lobed shafts, measure on a spindle or V-block: δ_r = (A_max − A_min) / k.',
    ],
  },
  {
    id: 'sec-5',
    sectionNumber: 'Section 5',
    title: 'Datum Systems, 6-DOF Immobilization, Geometry Table & Specialized Datums',
    pageRange: 'Pages 6–7',
    lines: [
      {
        id: 's5-l1',
        lineNumber: 57,
        pageNumber: 6,
        itemKind: 'bullet',
        pdfText:
          '• Datum Feature: The real, imperfect physical surface or FOS on the manufactured workpiece.',
        simpleExplanation:
          'Bullet 1/3 — Datum Feature = the actual rough/microscopically wavy metal wall on the machined part.',
        wordMeanings: [
          {
            word: 'Datum Feature',
            englishMeaning: 'Actual manufactured surface chosen as a reference.',
            banglaMeaning: 'কারখানায় তৈরি প্রকৃত পৃষ্ঠতল',
            similarWords: ['real reference surface'],
          },
        ],
      },
      {
        id: 's5-l2',
        lineNumber: 58,
        pageNumber: 6,
        itemKind: 'bullet',
        pdfText:
          '• Datum Feature Simulator: The high-precision physical inspection artifact contacting the datum feature (e.g., granite surface plate, maximum inscribed pin, or minimum circumscribed ring).',
        simpleExplanation:
          'Bullet 2/3 — Datum Feature Simulator = the ultra-accurate shop inspection tool (flat granite table, expanding mandrel pin, or precision chuck ring) touching that surface.',
        wordMeanings: [
          {
            word: 'Datum Feature Simulator',
            englishMeaning: 'Ultra-accurate granite table, gauge pin, or collet contacting the part.',
            banglaMeaning: 'পরিমাপ সহায়ক নিখুঁত যন্ত্র (গ্রানাইট প্লেট/গেজ পিন)',
            similarWords: ['inspection artifact', 'precision fixture'],
          },
        ],
      },
      {
        id: 's5-l3',
        lineNumber: 59,
        pageNumber: 6,
        itemKind: 'bullet',
        pdfText:
          '• Datum: The theoretically exact plane, axis, or point derived from the simulator. For convex surfaces that rock on a datum plate, orientation is equalized via the Minimum Rock Requirement.',
        simpleExplanation:
          'Bullet 3/3 — Datum = the mathematically perfect invisible plane/axis formed by the granite table or gauge. If a slightly bulging convex part rocks like a seesaw on the plate, inspectors balance the tilt evenly ("Minimum Rock Requirement").',
        wordMeanings: [
          {
            word: 'Minimum Rock Requirement',
            englishMeaning: 'Stabilizing rule that equalizes tilt on a slightly convex rocking surface.',
            banglaMeaning: 'সর্বনিম্ন দোলন বা স্থিতিশীলতার নিয়ম',
            similarWords: ['balanced seating', 'rocking equalization'],
          },
        ],
      },
      {
        id: 's5-l4',
        lineNumber: 60,
        pageNumber: 6,
        itemKind: 'paragraph',
        pdfText:
          'An unconstrained rigid body possesses six degrees of freedom (6-DOF): three translations (X, Y, Z) and three rotations (Rx, Ry, Rz). Ordered datums immobilize these motions sequentially: Primary Datum (up to 3 DOFs: 1 translation, 2 rotations), Secondary Datum (2 DOFs), Tertiary Datum (1 DOF). Because real surfaces are non-ideal, reversing datum precedence from A|B to B|A physically alters workpiece seating and can invert conformance outcomes (Figure 4).',
        simpleExplanation:
          'Any loose object floats in 6 ways (X/Y/Z shifts + Rx/Ry/Rz tilts). Pressing Datum A first stops 3 motions, Datum B stops 2 more, and Datum C stops the final 1 ("3-2-1 rule"). Figure 4 shows why swapping A|B to B|A tilts an imperfect part differently and flips PASS/FAIL results!',
        wordMeanings: [
          {
            word: 'Six Degrees of Freedom (6-DOF)',
            englishMeaning: '3 straight shifts (X,Y,Z) and 3 angular rotations (Rx,Ry,Rz) in 3D space.',
            banglaMeaning: 'ত্রিমাত্রিক স্থানে ৬ ধরনের স্বাধীন গতি',
            similarWords: ['6 spatial motions'],
          },
          {
            word: 'Datum Precedence',
            englishMeaning: 'Strict order (1st, 2nd, 3rd) in which datum surfaces seat against fixtures.',
            banglaMeaning: 'ডেটামের অগ্রাধিকার ক্রম',
            similarWords: ['clamping order'],
          },
        ],
      },
      {
        id: 's5-l5',
        lineNumber: 61,
        pageNumber: 7,
        itemKind: 'table-row',
        pdfText:
          'Datum Geometry Table (Rows 1–2): Planar Surface locks 3 DOFs (1 translation, 2 rotations — workpiece base seated on surface plate); Cylinder (Shaft / Bore) locks 4 DOFs (2 translations, 2 rotations — shaft chucked in collet, free to slide & spin).',
        simpleExplanation:
          'Datum Table 1 & 2: Resting a flat face on a granite plate stops 3 motions (up/down + 2 tilts); gripping a round cylinder in a collet stops 4 motions (sideways shifts + tilts, leaving only sliding along & spinning around the axis).',
        wordMeanings: [
          {
            word: 'Collet',
            englishMeaning: 'Precision cylindrical sleeve chuck that centers a round shaft evenly.',
            banglaMeaning: 'শ্যাফট ধরার সূক্ষ্ম চাক বা কলেট',
            similarWords: ['precision sleeve chuck'],
          },
        ],
      },
      {
        id: 's5-l6',
        lineNumber: 62,
        pageNumber: 7,
        itemKind: 'table-row',
        pdfText:
          'Datum Geometry Table (Rows 3–5): Sphere locks 3 DOFs (3 translations X, Y, Z — spherical ball joint free to rotate in 3 axes); Cone locks 5 DOFs (3 translations, 2 rotations — tapered plug free only to rotate about axis); Orientation-Only (><) locks 2 DOFs (2 rotations only, constrains tilt without fixing linear origin).',
        simpleExplanation:
          'Datum Table 3, 4 & 5: A sphere pins the center X/Y/Z point (3 DOFs); a cone stops 5 motions leaving only spinning; an Orientation-Only datum (><) stops tilt angle (2 rotations) without locking X/Y/Z position!',
        wordMeanings: [
          {
            word: 'Orientation-Only (><)',
            englishMeaning: 'Datum modifier restricting tilt angle without anchoring linear origin.',
            banglaMeaning: 'শুধুমাত্র কৌণিক দিকনির্দেশক ডেটাম',
            similarWords: ['tilt-only datum'],
          },
        ],
      },
      {
        id: 's5-l7',
        lineNumber: 63,
        pageNumber: 7,
        itemKind: 'paragraph',
        pdfText:
          'Specialized Datum Constructs: A Common Datum (A–B) establishes one shared axis across two coaxial bearing journals. On rough castings or warped sheet metal, Datum Targets (A1, A2, A3) define discrete point, line, or pad contacts located by TEDs (six point targets uniquely lock all 6 DOFs). Best engineering practice requires qualifying the primary datum feature with an explicit flatness or straightness tolerance.',
        simpleExplanation:
          'Three bonus tips: (1) Write A–B to link two separate bearing bores into one shared shaft axis; (2) on bumpy castings or bent sheet metal, specify 6 small Datum Target contact points (A1, A2, A3...) instead of the whole rough face; (3) always give Primary Datum A its own Flatness or Straightness limit so it doesn’t wobble!',
        wordMeanings: [
          {
            word: 'Common Datum (A–B)',
            englishMeaning: 'One combined datum axis shared across two spaced coaxial cylinders.',
            banglaMeaning: 'যৌথ ডেটাম অক্ষ (দুটি বিয়ারিংয়ের একটি অক্ষ)',
            similarWords: ['shared bearing axis'],
          },
          {
            word: 'Datum Targets',
            englishMeaning: 'Specific small contact points/lines/pads for clamping rough or warped parts.',
            banglaMeaning: 'ডেটাম টার্গেট (নির্দিষ্ট স্পর্শ-বিন্দু)',
            similarWords: ['locator contact points'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 5 breaks down the 3 datum entities (real surface, inspection simulator, ideal mathematical datum), explains the 6-DOF 3-2-1 clamping rule and why reversing A|B to B|A flips results, lists the exact DOFs locked by Planes (3), Cylinders (4), Spheres (3), Cones (5), and Orientation-Only datums (2), and introduces Common Datums (A–B) and 6-point Datum Targets.',
    banglaTopicSummary:
      'সেকশন ৫-এ ডেটামের তিনটি অংশ, ৬-DOF (৩-২-১) আটকানোর নিয়ম, তল-সিলিন্ডার-গোলক-শঙ্কুর গতি নিয়ন্ত্রণ তালিকা এবং যৌথ ডেটাম (A–B) ও ডেটাম টার্গেটের ব্যবহার ব্যাখ্যা করা হয়েছে।',
    keyTakeaways: [
      'Datum Feature (real metal) ≠ Simulator (granite plate) ≠ Datum (exact geometry).',
      'Planes lock 3 DOFs, Cylinders lock 4, Spheres lock 3, Cones lock 5, >< locks 2.',
      'Reversing A|B to B|A alters seating; always qualify Primary Datum A with Flatness/Straightness.',
    ],
  },
  {
    id: 'sec-6',
    sectionNumber: 'Section 6',
    title: 'Orientation Tolerances (Perpendicularity, Parallelism & Angularity)',
    pageRange: 'Page 7',
    lines: [
      {
        id: 's6-l1',
        lineNumber: 64,
        pageNumber: 7,
        itemKind: 'paragraph',
        pdfText:
          'Orientation tolerances—Perpendicularity (90°), Parallelism (0°), and Angularity (arbitrary TED angle, e.g., [30°] or [60°])—constrain angular deviation relative to one or more mandatory datums. Crucially, orientation zones simultaneously bound form (e.g., a surface parallel within 0.1 mm is automatically flat within 0.1 mm), but do not control linear location, which remains governed by size limits.',
        simpleExplanation:
          'Orientation rules control angle relative to a Datum (0°, 90°, or any boxed angle). Two golden facts: (1) Parallelism within 0.1 mm automatically guarantees Flatness within 0.1 mm too, and (2) Orientation NEVER controls distance/thickness—size limits still control height!',
        wordMeanings: [
          {
            word: 'Simultaneously bound form',
            englishMeaning: 'Automatically limits surface waviness inside the same orientation band.',
            banglaMeaning: 'একই সাথে পৃষ্ঠের সমতলতাও নিয়ন্ত্রণ করা',
            similarWords: ['auto-controls flatness'],
          },
        ],
      },
      {
        id: 's6-l2',
        lineNumber: 65,
        pageNumber: 7,
        itemKind: 'example',
        pdfText:
          'Worked Example 2 — Pin Perpendicularity at MMC: Cylindrical pin Ø16 (0/−0.02) mm (limits 15.98–16.00 mm) with [⊥ | Ø0.04 Ⓜ | A] has MMS = 16.00 mm and perpendicular virtual GO-gauge bore MMVS = 16.00 + 0.04 = Ø16.04 mm strictly 90° to Datum A. Table: 16.00 mm → Ø0.04 total; 15.99 mm → +0.01 bonus = Ø0.05 total; 15.98 mm (LMS) → +0.02 bonus = Ø0.06 total.',
        simpleExplanation:
          'Worked Example 2: A 16.00 mm pin with 0.04 mm ⊥ at Ⓜ must fit inside a square-90° Ø16.04 mm GO-gauge hole. If cut slightly slimmer at 15.98 mm, it gains +0.02 mm bonus tilt room, allowing Ø0.06 mm total perpendicularity.',
        wordMeanings: [
          {
            word: 'Virtual GO-gauge bore',
            englishMeaning: 'Fixed 90° test hole whose diameter equals MMS + base perpendicularity.',
            banglaMeaning: 'তাত্ত্বিক ৯০° গো-গেজ ছিদ্র',
            similarWords: ['square test bore'],
          },
        ],
      },
      {
        id: 's6-l3',
        lineNumber: 66,
        pageNumber: 7,
        itemKind: 'formula',
        pdfText:
          'Cylindrical Tilt Inspection Formula: When verifying a cylindrical orientation zone (Øt_n) manually across two orthogonal measurement planes (δ_nx and δ_ny), resultant axial tilt is combined via the Euclidean norm: δ_n = √(δ_nx² + δ_ny²) ≤ t_n.',
        simpleExplanation:
          'If an inspector manually measures pin lean in X (front-back) and Y (left-right), you cannot just check them separately—combine both tilt errors diagonally using Pythagoras: √(X² + Y²) must stay ≤ Øt_n!',
        wordMeanings: [
          {
            word: 'Euclidean norm',
            englishMeaning: 'Diagonal vector length √(x² + y²) combining two perpendicular errors.',
            banglaMeaning: 'পিথাগোরাস পদ্ধতিতে কৌণিক বিচ্যুতি যোগফল',
            similarWords: ['Pythagorean diagonal', 'vector sum'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 6 defines the three Orientation rules (Parallelism 0°, Perpendicularity 90°, Angularity TED angle), notes that orientation automatically caps flatness (but not linear distance/height), walks through Pin Perpendicularity bonus math at Ⓜ (16.00 -> 15.98 mm), and provides the 2-axis diagonal formula √(δx² + δy²).',
    banglaTopicSummary:
      'সেকশন ৬-এ লম্বতা, সমান্তরালতা ও কৌণিকতার নিয়ম, পিনের লম্বতা নির্ণয়ের বোনাস অংক এবং এক্স-ওয়াই দুই দিকে মাপা কাত-হওয়া একত্রে হিসাব করার সূত্র দেওয়া হয়েছে।',
    keyTakeaways: [
      'Orientation bounds form automatically, but linear distance remains controlled by size limits.',
      'Combine orthogonal X/Y tilt measurements via δ_n = √(δ_nx² + δ_ny²) ≤ t_n.',
    ],
  },
  {
    id: 'sec-7',
    sectionNumber: 'Section 7',
    title: 'Location Tolerances, Fastener Equations & Pattern Rules',
    pageRange: 'Pages 8–9',
    lines: [
      {
        id: 's7-l1',
        lineNumber: 67,
        pageNumber: 8,
        itemKind: 'paragraph',
        pdfText:
          'Location tolerances—Position, Coaxiality/Concentricity, and Symmetry—anchor tolerance zones to exact TED coordinates from the Datum Reference Frame, thereby controlling location, orientation, and form concurrently.',
        simpleExplanation:
          'Location is the complete boss control: anchoring a zone at exact boxed TED coordinates relative to Datums automatically locks position, tilt angle, and centerline straightness all at once.',
        wordMeanings: [
          {
            word: 'Concurrently',
            englishMeaning: 'All happening together at the same time.',
            banglaMeaning: 'একই সাথে / যুগপৎভাবে',
            similarWords: ['simultaneously', 'together'],
          },
        ],
      },
      {
        id: 's7-l2',
        lineNumber: 68,
        pageNumber: 8,
        itemKind: 'example',
        pdfText:
          'Worked Example 3 — Hole Position at MMC: Mounting bore Ø6 (+0.4/0) located by TEDs [12] and [16] with [⌖ | Ø0.4 Ⓜ | A | B | C] yields MMS = 6.0 mm and virtual GO-gauge pin MMVS = 6.0 − 0.4 = Ø5.6 mm. Table: 6.0 (MMS) → Ø0.4 mm; 6.2 → +0.2 bonus = Ø0.6 mm; 6.4 (LMS) → +0.4 bonus = Ø0.8 mm.',
        simpleExplanation:
          'Worked Example 3: A Ø6.0–6.4 mm hole with Ø0.4 Ⓜ Position must accept a Ø5.6 mm test pin at the exact [12, 16] target. Drilled at max 6.4 mm, bonus shift allowance doubles from Ø0.4 mm to Ø0.8 mm!',
        wordMeanings: [
          {
            word: 'True position shift',
            englishMeaning: 'How far a hole’s actual center can wander from its exact TED coordinate.',
            banglaMeaning: 'প্রকৃত অবস্থান থেকে কেন্দ্রের সরে যাওয়া',
            similarWords: ['center offset', 'target wander'],
          },
        ],
      },
      {
        id: 's7-l3',
        lineNumber: 69,
        pageNumber: 8,
        itemKind: 'numbered',
        pdfText:
          'Fastener Equation 1 — Floating Fastener (both plates clearance-drilled + nut): Given M12 fastener (F = 12.0 mm) mating with Ø12.4 (+0.4/0) clearance holes (H = 12.4 mm), T = H − F = 12.4 − 12.0 = Ø0.4 mm (apply Ø0.4 Ⓜ CZ to both plates).',
        simpleExplanation:
          'Formula 1 (Floating Joint — bolt + nut through two unthreaded clearance plates): Every hole on BOTH plates gets the full difference between minimum hole and max bolt: T = 12.4 − 12.0 = Ø0.4 mm!',
        wordMeanings: [
          {
            word: 'Floating Fastener',
            englishMeaning: 'Bolted joint where both plates have unthreaded clearance holes.',
            banglaMeaning: 'মুক্ত নাট-বোল্ট সংযোগ',
            similarWords: ['through-bolt joint'],
          },
        ],
      },
      {
        id: 's7-l4',
        lineNumber: 70,
        pageNumber: 8,
        itemKind: 'numbered',
        pdfText:
          'Fastener Equation 2 — Fixed Fastener (bottom plate threaded/tapped): T = (H − F) / 2 = (12.4 − 12.0) / 2 = Ø0.2 mm (apply Ⓟ 16 to tapped hole). Rationale for Projected Tolerance Zone (Ⓟ 16, Figure 5): Angular tilt in a tapped hole causes the threaded shank to project obliquely through the 16 mm mating plate, risking interference with the clearance bore wall.',
        simpleExplanation:
          'Formula 2 (Fixed Threaded Joint) & Figure 5: When the bottom plate has screw threads, each plate gets ONLY HALF the clearance (T = 0.2 mm), AND you must add Ⓟ 16 so the screw’s tilt is checked 16 mm up through the top plate—preventing a leaning bolt from crashing into the top hole wall.',
        wordMeanings: [
          {
            word: 'Obliquely',
            englishMeaning: 'Slanted at a tilted angle rather than straight perpendicular.',
            banglaMeaning: 'তির্যকভাবে / বাঁকা কোণে',
            similarWords: ['at a slant', 'crookedly'],
          },
        ],
      },
      {
        id: 's7-l5',
        lineNumber: 71,
        pageNumber: 8,
        itemKind: 'bullet',
        pdfText:
          '• Mandatory Pattern Qualification (ISO 1101:2017 / ISO 5458:2018): Because ISO evaluates features independently by default, explicitly append CZ (Combined Zone) for rigid mating patterns, SZ (Separate Zone) for independent evaluation, and SIM when two distinct patterns require simultaneous verification.',
        simpleExplanation:
          'Bullet 1 (Pattern Rules): Never assume ISO treats 4 bolt holes as one linked group automatically! Write CZ to lock them into one rigid mating pattern, SZ for independent holes, or SIM to lock two separate patterns together.',
        wordMeanings: [
          {
            word: 'Simultaneous verification (SIM)',
            englishMeaning: 'Checking two different feature groups at once as one rigid assembly.',
            banglaMeaning: 'একই সাথে একাধিক প্যাটার্ন পরীক্ষা',
            similarWords: ['combined pattern check'],
          },
        ],
      },
      {
        id: 's7-l6',
        lineNumber: 72,
        pageNumber: 8,
        itemKind: 'bullet',
        pdfText:
          '• Two-Tier Position (Superposition): Stacking [⌖ | Ø0.6 CZ | A | Y | Z] over [⌖ | Ø0.2 CZ | A] tightly controls inter-hole spacing (Ø0.2 mm for bolt assembly) while relaxing global pattern location (Ø0.6 mm) relative to outer edges Y and Z.',
        simpleExplanation:
          'Bullet 2 (Stacked Position): Putting two Position rows on top of each other saves cost: the bottom row keeps the bolt holes tightly spaced within Ø0.2 mm so the mating bracket bolts on easily, while the top row lets the whole group shift up to Ø0.6 mm from outer walls Y and Z.',
        wordMeanings: [
          {
            word: 'Inter-hole spacing',
            englishMeaning: 'Exact distance from one hole to another inside a bolt pattern.',
            banglaMeaning: 'ছিদ্রগুলোর পারস্পরিক দূরত্ব',
            similarWords: ['hole-to-hole spacing'],
          },
        ],
      },
      {
        id: 's7-l7',
        lineNumber: 73,
        pageNumber: 9,
        itemKind: 'bullet',
        pdfText:
          '• Coaxiality (◎) & Dual-MMC Bonus: Aligns two cylindrical axes; Ⓜ may be applied to the feature, the datum, or both. For a Ø16 (0/−0.1) head on a Ø10 (0/−0.02) Datum A shaft with [◎ | Ø0.05 Ⓜ | A Ⓜ], maximum combined tolerance reaches 0.05 + 0.10 + 0.02 = Ø0.17 mm. Appending ACS restricts evaluation to 2D Concentricity per cross-section.',
        simpleExplanation:
          'Bullet 3 (Coaxiality + ACS): When both a shaft head and its Datum A carry Ⓜ, BOTH earn bonus! Here 0.05 base + 0.10 head bonus + 0.02 datum bonus = Ø0.17 mm max. Adding ACS switches from 3D full-axis alignment to 2D center-point Concentricity slice-by-slice.',
        wordMeanings: [
          {
            word: 'ACS (Any Cross Section)',
            englishMeaning: 'Modifier restricting evaluation to individual 2D cross-section slices.',
            banglaMeaning: 'যেকোনো ২ডি প্রস্থচ্ছেদে সীমাবদ্ধ পরীক্ষা',
            similarWords: ['2D slice modifier'],
          },
        ],
      },
      {
        id: 's7-l8',
        lineNumber: 74,
        pageNumber: 9,
        itemKind: 'bullet',
        pdfText:
          '• Symmetry (⌯): Centers a derived median plane on a datum plane; rarely specified in modern practice because Position achieves equivalent control more directly.',
        simpleExplanation:
          'Bullet 4 (Symmetry): Centers a slot or tab’s mid-plane on a datum mid-plane, though modern engineers almost always use Position (⌖) instead because it is easier to inspect and allows Ⓜ.',
        wordMeanings: [
          {
            word: 'Median plane',
            englishMeaning: 'Theoretical flat plane lying halfway between two opposite faces.',
            banglaMeaning: 'দুই তলের ঠিক মাঝখানের কাল্পনিক তল',
            similarWords: ['mid-plane', 'center plane'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 7 covers Location tolerances (Position, Coaxiality, Symmetry), Worked Example 3 (Ø6 hole bonus math), the Floating (T = H − F) vs Fixed Threaded (T = (H−F)/2 + Ⓟ) fastener equations with Figure 5, plus all 4 pattern/location bullets: mandatory CZ/SZ/SIM pattern tags, cost-saving two-tier Position, Dual-MMC Coaxiality (with ACS), and why Position replaces Symmetry.',
    banglaTopicSummary:
      'সেকশন ৭-এ লোকেশন টলারেন্স, ছিদ্রের বোনাস অংক, ফ্লোটিং বনাম থ্রেডেড ফাস্টেনারের সমীকরণ (T = H−F ও (H−F)/2 সাথে Ⓟ জোন) এবং প্যাটার্ন নিয়ম (CZ/SZ/SIM, দুই-স্তরের পজিশন ও কো-অ্যাক্সিয়ালিটি) আলোচনা করা হয়েছে।',
    keyTakeaways: [
      'Floating fastener: T = H − F; Fixed threaded: T = (H − F)/2 + Projected Zone (Ⓟ).',
      'Always write CZ for rigid ISO bolt patterns; use two-tier Position to relax outer edge shift.',
      'Dual-MMC Coaxiality adds bonus from both feature Ⓜ and datum Ⓜ; Symmetry is largely replaced by Position.',
    ],
  },
  {
    id: 'sec-8',
    sectionNumber: 'Section 8',
    title: 'Run-out (All 4 Variants) & Profile Tolerances (Regimes, UZ, UF)',
    pageRange: 'Page 9',
    lines: [
      {
        id: 's8-l1',
        lineNumber: 75,
        pageNumber: 9,
        itemKind: 'paragraph',
        pdfText:
          'Run-out is a composite rotational control verified by mounting a cylindrical workpiece on its datum axis, contacting the target surface with a dial indicator, and rotating the part 360°. Total Indicator Reading (A_max − A_min) must not exceed the specified tolerance. Run-out applies exclusively on an RFS basis (never Ⓜ or Ⓛ; only Ⓕ is admissible).',
        simpleExplanation:
          'Run-out tests a spinning part with a dial needle turned 360°: the total swing from highest to lowest needle reading (TIR) must stay ≤ tolerance. Run-out NEVER allows Ⓜ or Ⓛ bonus tolerance (strictly RFS—only Ⓕ is allowed).',
        wordMeanings: [
          {
            word: 'Total Indicator Reading (TIR)',
            englishMeaning: 'Max minus min needle swing on a dial gauge over one full 360° spin.',
            banglaMeaning: 'ডায়াল গেজের সর্বোচ্চ ও সর্বনিম্ন পাঠের ব্যবধান',
            similarWords: ['dial swing', 'FIM'],
          },
          {
            word: 'RFS (Regardless of Feature Size)',
            englishMeaning: 'Fixed tolerance with zero size-based bonus.',
            banglaMeaning: 'মাপ নির্বিশেষে স্থির সহনশীলতা',
            similarWords: ['no bonus allowed'],
          },
        ],
      },
      {
        id: 's8-l2',
        lineNumber: 76,
        pageNumber: 9,
        itemKind: 'table-row',
        pdfText:
          'Run-out Table (Circular ↗): Radial Circular = fix indicator radially at one cross-section, rotate 360° (controls ovality and eccentricity at each ring, excludes axial taper). Axial Circular = fix indicator axially on end face at one radius, rotate 360° (controls axial face wobble along that circular track).',
        simpleExplanation:
          'Circular Run-out (↗) Rows 1 & 2: Single-arrow tests one ring at a time. On the cylinder side (Radial) it catches egg-shape and off-center wobble at each slice; on the end face (Axial) it catches face wobble around one circular path.',
        wordMeanings: [
          {
            word: 'Eccentricity',
            englishMeaning: 'Center of a spinning cross-section shifted off the rotation datum axis.',
            banglaMeaning: 'অক্ষচ্যুতি (ঘূর্ণন অক্ষ থেকে কেন্দ্র সরে যাওয়া)',
            similarWords: ['off-center spin', 'axis offset'],
          },
        ],
      },
      {
        id: 's8-l3',
        lineNumber: 77,
        pageNumber: 9,
        itemKind: 'table-row',
        pdfText:
          'Run-out Table (Total ↗↗): Radial Total = traverse indicator axially along full shaft while rotating 360° (controls ovality, eccentricity, axial bending, and taper simultaneously). Axial Total = traverse indicator radially across entire end face while rotating (controls perpendicularity tilt and flatness waviness simultaneously).',
        simpleExplanation:
          'Total Run-out (↗↗) Rows 3 & 4: Double-arrow slides the dial needle all the way across the shaft or end face while spinning! Radial Total catches ovality, off-center spin, bending, AND taper; Axial Total catches 90° tilt AND end-face waves.',
        wordMeanings: [
          {
            word: 'Traverse indicator',
            englishMeaning: 'Slide the dial gauge smoothly from one end of the surface to the other while rotating.',
            banglaMeaning: 'ঘোরানোর সময় ডায়াল গেজ পুরো পৃষ্ঠ জুড়ে সরানো',
            similarWords: ['sweep along shaft', 'scan across face'],
          },
        ],
      },
      {
        id: 's8-l4',
        lineNumber: 78,
        pageNumber: 9,
        itemKind: 'paragraph',
        pdfText:
          'Profile tolerances (Line Profile ⌒ and Surface Profile ⌓) establish a uniform offset envelope of width t disposed symmetrically (by default) around the theoretically exact CAD geometry, making it applicable to freeform curves, cones, wedges, and formed shells.',
        simpleExplanation:
          'Profile puts an evenly thick shell/blanket (half inside, half outside by default) around the exact ideal 3D CAD curve—ideal for complex curves, cones, wedges, and molded parts.',
        wordMeanings: [
          {
            word: 'Freeform curves',
            englishMeaning: 'Smooth aerodynamic or sculptural CAD curves that are not simple circles or straight lines.',
            banglaMeaning: 'মুক্ত বা জটিল বাঁকানো জ্যামিতিক রেখা',
            similarWords: ['sculpted surfaces', 'spline curves'],
          },
        ],
      },
      {
        id: 's8-l5',
        lineNumber: 79,
        pageNumber: 9,
        itemKind: 'bullet',
        pdfText:
          '• Profile Three Functional Regimes: (1) No datum controls form alone (or form + size when bounded by a TED such as [Ø20]); (2) Orientation-only datum (A ><) controls orientation + form; (3) Full datum system + TEDs controls location, orientation, and form simultaneously.',
        simpleExplanation:
          'Bullet 1 (3 Profile Modes): Profile adapts based on what follows it: no datum = pure shape (plus size if boxed TED bounds it); Orientation-only datum (><) = tilt + shape; full Datums + TEDs = exact location, tilt, and shape all together.',
        wordMeanings: [
          {
            word: 'Functional Regimes',
            englishMeaning: 'Distinct operating modes depending on whether datums/TEDs are included.',
            banglaMeaning: 'কার্যকরী ব্যবহারের ধাপসমূহ',
            similarWords: ['control modes', 'operating levels'],
          },
        ],
      },
      {
        id: 's8-l6',
        lineNumber: 80,
        pageNumber: 9,
        itemKind: 'bullet',
        pdfText:
          '• Unequal-Disposed Zone (UZ): Shifts the tolerance envelope asymmetrically without changing its total width. For example, [⌓ | 2.5 UZ [−0.25]] maintains a 2.5 mm envelope shifted 0.25 mm inward into the material (− = inward / material removal; + = outward / material addition).',
        simpleExplanation:
          'Bullet 2 (UZ Offset): Instead of splitting a 2.5 mm tolerance 1.25 inside / 1.25 outside, UZ [−0.25] slides the center of that 2.5 mm band 0.25 mm inward into the metal (remember: minus = remove material, plus = add material).',
        wordMeanings: [
          {
            word: 'Unequal-Disposed Zone (UZ)',
            englishMeaning: 'Asymmetric profile zone shifted inward (−) or outward (+).',
            banglaMeaning: 'অসম প্রোফাইল জোন (ভেতরে বা বাইরে সরানো)',
            similarWords: ['shifted profile band'],
          },
        ],
      },
      {
        id: 's8-l7',
        lineNumber: 81,
        pageNumber: 9,
        itemKind: 'bullet',
        pdfText:
          '• United Feature (UF) vs. Combined Zone (CZ): Applying UF (frequently paired with Between H ↔ K or the All-Around symbol) merges contiguous faces into a single continuous envelope with rounded transitions, whereas CZ links separate zones with sharp intersections.',
        simpleExplanation:
          'Bullet 3 (UF vs CZ): UF (often with All-Around circle or H ↔ K) glues touching faces into one smooth flowing blanket with rounded corners, whereas CZ links separate tolerance boxes that meet at sharp corners.',
        wordMeanings: [
          {
            word: 'Contiguous faces',
            englishMeaning: 'Adjacent surfaces touching edge-to-edge around a part.',
            banglaMeaning: 'পাশাপাশি সংযুক্ত পৃষ্ঠসমূহ',
            similarWords: ['touching faces', 'adjacent walls'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 8 explains Run-out (spinning 360° under a dial gauge with zero Ⓜ/Ⓛ bonus) across all 4 variants—Radial Circular, Axial Circular, Radial Total, Axial Total—and then details all 3 Profile rules: its 3 datum regimes, Unequal-Disposed Zone shifts (UZ[−] inward / [+] outward), and United Feature smooth corner blending (UF) vs sharp CZ.',
    banglaTopicSummary:
      'সেকশন ৮-এ ৪ ধরনের রান-আউট (বোনাস ছাড়া ৩৬০° ডায়াল গেজ পরীক্ষা) এবং প্রোফাইল টলারেন্সের ৩টি ধাপ (ডেটাম অনুযায়ী নিয়ন্ত্রণ, UZ দিয়ে জোন সরানো এবং UF দিয়ে মসৃণ সংযোগ) আলোচনা করা হয়েছে।',
    keyTakeaways: [
      'Run-out TIR = A_max − A_min; strictly RFS (Ⓜ and Ⓛ never allowed).',
      'Total Run-out scans entire cylinder/face length; Circular checks individual rings.',
      'Profile supports 3 datum modes, asymmetric UZ shifts (− inward / + outward), and UF smooth blending.',
    ],
  },
  {
    id: 'sec-9',
    sectionNumber: 'Section 9',
    title: '3D MBD (ISO 16792), Complete Selection Matrix & All 7 Core Standards',
    pageRange: 'Pages 9–10',
    lines: [
      {
        id: 's9-l1',
        lineNumber: 82,
        pageNumber: 9,
        itemKind: 'paragraph',
        pdfText:
          'Modern digital manufacturing increasingly replaces 2D drawings with 3D Model-Based Definition (MBD) governed by ISO 16792:2021. All ISO GPS symbols and mathematical rules remain identical, attached directly to native 3D CAD or STEP AP242 models in a right-handed X-Y-Z coordinate system via two Product Manufacturing Information (PMI) layers: Semantic PMI (machine-readable data linked directly to 3D faces for automated CNC/CMM execution) and Graphical PMI (human-readable visual annotations supporting interactive CAD associativity queries).',
        simpleExplanation:
          'In modern paperless factories (ISO 16792:2021), GD&T moves directly onto 3D CAD models (STEP AP242). Semantic PMI gives CNC/CMM robots pure machine-readable data linked to 3D faces, while Graphical PMI renders crisp human-readable callouts on screen.',
        wordMeanings: [
          {
            word: 'Model-Based Definition (MBD)',
            englishMeaning: 'Using 3D CAD files with embedded PMI tolerances instead of 2D paper drawings.',
            banglaMeaning: '৩ডি মডেল-ভিত্তিক উৎপাদন নির্দেশনা',
            similarWords: ['paperless 3D blueprint'],
          },
          {
            word: 'Semantic vs. Graphical PMI',
            englishMeaning: 'Machine-readable CAD data for CNC/CMM (Semantic) vs. human-readable labels (Graphical).',
            banglaMeaning: 'যন্ত্র-পাঠযোগ্য বনাম মানুষ-পাঠযোগ্য ৩ডি তথ্য',
            similarWords: ['robot-readable vs visual callout'],
          },
        ],
      },
      {
        id: 's9-l2',
        lineNumber: 83,
        pageNumber: 10,
        itemKind: 'table-row',
        pdfText:
          'Selection Matrix (Rows 1–4): Flat sealing/mounting face → Flatness ⏥ (No datum; add 0.05/20×20 patch on large plates). Straight pin or dowel fit → Straightness — or Ⓔ (No datum; apply to Ø size with Ⓜ for ring-gauge check). Static precision bearing shaft → Cylindricity ⌭ (No datum; controls roundness, straightness, taper together). Square wall or pin to base → Perpendicularity ⊥ (Yes datum; apply Ø + Ⓜ to capture bonus).',
        simpleExplanation:
          'Cheat Sheet Part 1: Gasket sealing face = Flatness; straight dowel pin = Straightness or Ⓔ; high-precision bearing journal = Cylindricity; square 90° wall/pin = Perpendicularity with Ø + Ⓜ.',
        wordMeanings: [
          {
            word: 'Selection Matrix',
            englishMeaning: 'Quick lookup chart matching physical part problems to the best symbol.',
            banglaMeaning: 'প্রতীক বাছাইয়ের দিকনির্দেশনা তালিকা',
            similarWords: ['designer cheat sheet', 'lookup matrix'],
          },
        ],
      },
      {
        id: 's9-l3',
        lineNumber: 84,
        pageNumber: 10,
        itemKind: 'table-row',
        pdfText:
          'Selection Matrix (Rows 5–8): Uniform gap or sliding rails → Parallelism ∥ (Yes datum; inherently bounds flatness). Mating bolt-hole pattern → Position ⌖ (Yes datum; Ø + Ⓜ + CZ; append Ⓟ on threads). Rotating shaft, gear, or pulley → Run-out ↗ / ↗↗ (Yes datum; rapid dial-gauge check with Common Datum A–B). Freeform curves, cones, shells → Surface Profile ⌓ (Optional datum; UZ for asymmetric stock, UF + All-Around for shells).',
        simpleExplanation:
          'Cheat Sheet Part 2: Sliding rails = Parallelism; bolted hole grids = Position + Ⓜ + CZ (+ Ⓟ on threads); spinning shafts/pulleys = Run-out on A–B; curved shells/aerospace skins = Surface Profile with UZ / UF.',
        wordMeanings: [
          {
            word: 'Asymmetric stock',
            englishMeaning: 'Uneven extra material left on one side of a casting or forging for machining.',
            banglaMeaning: 'একদিকে বেশি বা অসম অতিরিক্ত উপাদান',
            similarWords: ['uneven machining allowance'],
          },
        ],
      },
      {
        id: 's9-l4',
        lineNumber: 85,
        pageNumber: 10,
        itemKind: 'table-row',
        pdfText:
          'Core ISO GPS Standards Index (1–4): ISO 8015 (Fundamental concepts, principles & rules: Invocation, Independency, Rigid default) · ISO 1101 (Geometrical tolerancing: 14 characteristics, zones, auxiliary plane indicators) · ISO 2692 (MMR Ⓜ, LMR Ⓛ, Reciprocity Ⓡ) · ISO 5458 / 5459 (Pattern & combined specs CZ/SZ/SIM and Datum Systems).',
        simpleExplanation:
          'Standards Index Part 1: ISO 8015 = master ground rules; ISO 1101 = the 14 blueprint symbols; ISO 2692 = bonus math (Ⓜ/Ⓛ/Ⓡ); ISO 5458/5459 = hole patterns and Datums.',
        wordMeanings: [
          {
            word: 'Technical Scope',
            englishMeaning: 'Exact topics and responsibilities governed by an ISO standard.',
            banglaMeaning: 'প্রযুক্তিগত পরিধি বা আওতা',
            similarWords: ['subject coverage', 'domain'],
          },
        ],
      },
      {
        id: 's9-l5',
        lineNumber: 86,
        pageNumber: 10,
        itemKind: 'table-row',
        pdfText:
          'Core ISO GPS Standards Index (5–7): ISO 1660 / 10579 (Profile tolerancing & Non-rigid workpiece dimensioning Ⓕ) · ISO 14405 / 22081 (Linear/angular size, Envelope Ⓔ & General geometrical tolerances) · ISO 16792 / 14638 (Digital Product Definition 3D MBD/PMI & ISO GPS Matrix model).',
        simpleExplanation:
          'Standards Index Part 2: ISO 1660/10579 = curved Profiles & flexible parts (Ⓕ); ISO 14405/22081 = feature sizes, Ⓔ envelopes & general tolerances; ISO 16792/14638 = 3D MBD blueprints and the overall ISO GPS Matrix.',
        wordMeanings: [
          {
            word: 'ISO GPS Matrix model',
            englishMeaning: 'Master roadmap organizing all ISO geometrical measurement standards.',
            banglaMeaning: 'ISO GPS মানদণ্ডের মূল ম্যাট্রিক্স কাঠামো',
            similarWords: ['standards roadmap', 'framework chart'],
          },
        ],
      },
    ],
    simpleTopicSummary:
      'Section 9 brings everything into modern 3D factories via Model-Based Definition (ISO 16792: Semantic PMI for machines + Graphical PMI for humans) and closes Page 10 with two complete reference tables: all 8 real-world part requirements mapped to exact ISO symbols, and all 7 Core ISO GPS Standards (8015 through 16792/14638).',
    banglaTopicSummary:
      'সেকশন ৯-এ আধুনিক ৩ডি ক্যাড (MBD / PMI) পদ্ধতি এবং পৃষ্ঠা ১০-এর পূর্ণাঙ্গ প্রতীক বাছাইয়ের ছক (৮টি বাস্তব যন্ত্রাংশ) ও ৭টি মূল ISO স্ট্যান্ডার্ডের সম্পূর্ণ তালিকা সহজভাবে তুলে ধরা হয়েছে।',
    keyTakeaways: [
      'ISO 16792 3D MBD pairs Semantic PMI (machines) with Graphical PMI (humans) on CAD.',
      'All 8 Selection Matrix rules match parts (seals, pins, bearings, bolts, pulleys, shells) to symbols.',
      'Master Index covers ISO 8015, 1101, 2692, 5458/5459, 1660/10579, 14405/22081, and 16792/14638.',
    ],
  },
];
