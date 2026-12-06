import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import { GoogleGenAI, Type } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB
  },
});

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const STUDY_DECK_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Clear title of the uploaded engineering document.' },
    domain: { type: Type.STRING, description: 'Engineering discipline or subfield (e.g., Thermodynamics, Signal Processing, Structural Mechanics).' },
    pageCount: { type: Type.INTEGER, description: 'Estimated or observed page count of the PDF.' },
    readMinutes: { type: Type.INTEGER, description: 'Estimated study minutes for the summary.' },
    bigPicture: {
      type: Type.STRING,
      description: 'Plain-English 2-3 sentence summary explaining what this whole PDF is about and why engineers care, with zero unexplained jargon.',
    },
    pillars: {
      type: Type.ARRAY,
      description: 'Exactly 3 foundational pillars summarizing the document architecture.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Numbered pillar title like "01. Core Principle"' },
          summary: { type: Type.STRING, description: '1-2 clear sentences in simple English.' },
        },
        required: ['title', 'summary'],
      },
    },
    concepts: {
      type: Type.ARRAY,
      description: '5 to 7 sequential concept modules breaking down the dense PDF into simple, approachable lessons.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          number: { type: Type.STRING, description: 'Two-digit string like "01", "02"' },
          title: { type: Type.STRING },
          sectionRef: { type: Type.STRING, description: 'e.g. "Section 2 · Page 4"' },
          tldr: { type: Type.STRING, description: 'One punchy plain-English sentence.' },
          plainExplanation: { type: Type.STRING, description: '3-4 sentences explaining the theory simply as if tutoring a curious student.' },
          analogy: { type: Type.STRING, description: 'Everyday real-world analogy making the abstract concept concrete.' },
          formulaOrRule: { type: Type.STRING, description: 'Key equation or practical engineering rule from the PDF.' },
          commonMistake: { type: Type.STRING, description: 'One frequent misunderstanding or mistake to watch out for.' },
          hardWords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'IDs of glossary terms referenced in this concept.',
          },
        },
        required: ['id', 'number', 'title', 'sectionRef', 'tldr', 'plainExplanation', 'analogy', 'commonMistake', 'hardWords'],
      },
    },
    flashcards: {
      type: Type.ARRAY,
      description: '10 to 12 high-retention interactive flashcards covering definitions, equations, and intuition checks.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          topic: { type: Type.STRING },
          front: { type: Type.STRING, description: 'Clear question or scenario prompt.' },
          back: { type: Type.STRING, description: 'Concise, accurate answer.' },
          memoryHook: { type: Type.STRING, description: 'Short mnemonic or visual trick to remember it.' },
          sourceRef: { type: Type.STRING, description: 'Section or page reference in the PDF.' },
        },
        required: ['id', 'topic', 'front', 'back', 'memoryHook', 'sourceRef'],
      },
    },
    glossary: {
      type: Type.ARRAY,
      description: '18 to 28 hard words, acronyms, abbreviations, and technical terms from the PDF explained simply with full forms.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          term: { type: Type.STRING },
          fullForm: { type: Type.STRING, description: 'If the term is an acronym or abbreviation (like TED, CMM, PID, CAD), write out its exact full form; otherwise omit or leave empty.' },
          aliases: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Common short forms, plural forms, or alternate abbreviations (e.g. ["TED", "TEDs"]).',
          },
          symbol: { type: Type.STRING, description: 'Optional symbol, variable, or acronym.' },
          category: { type: Type.STRING },
          plainDefinition: { type: Type.STRING, description: 'Simple, jargon-free definition.' },
          analogy: { type: Type.STRING, description: 'Everyday comparison.' },
          pdfExample: { type: Type.STRING, description: 'Where or how it is used in the PDF.' },
          banglaMeaning: { type: Type.STRING, description: 'Natural Bangla meaning in Bengali script.' },
          similarWords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '3 to 5 simpler or similar English synonyms.',
          },
        },
        required: ['id', 'term', 'category', 'plainDefinition', 'analogy', 'pdfExample', 'banglaMeaning', 'similarWords'],
      },
    },
    dynamicDiagrams: {
      type: Type.ARRAY,
      description: '2 to 3 interactive visual simulations derived from the PDF theories so students can adjust a slider or step through an animated figure.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          kind: {
            type: Type.STRING,
            description: 'Must be one of: slider-curve, step-flow, zone-ratio, force-balance',
          },
          controlLabel: { type: Type.STRING, description: 'Name of the adjustable parameter.' },
          unit: { type: Type.STRING, description: 'Engineering unit like mm, deg, Hz, MPa, or %' },
          min: { type: Type.NUMBER },
          max: { type: Type.NUMBER },
          step: { type: Type.NUMBER },
          defaultValue: { type: Type.NUMBER },
          outputLabel: { type: Type.STRING, description: 'Name of the resulting physical output.' },
          outputUnit: { type: Type.STRING },
          formulaDescription: { type: Type.STRING, description: 'Human-readable relationship shown alongside the figure.' },
          steps: {
            type: Type.ARRAY,
            description: '3 to 4 progressive animation stages explaining how the mechanism behaves.',
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                caption: { type: Type.STRING },
                highlightFactor: { type: Type.NUMBER, description: 'Value between 0 and 1 representing animation progress.' },
              },
              required: ['title', 'caption', 'highlightFactor'],
            },
          },
          takeaway: { type: Type.STRING },
        },
        required: [
          'id',
          'title',
          'subtitle',
          'kind',
          'controlLabel',
          'unit',
          'min',
          'max',
          'step',
          'defaultValue',
          'outputLabel',
          'outputUnit',
          'formulaDescription',
          'steps',
          'takeaway',
        ],
      },
    },
    videoQueries: {
      type: Type.ARRAY,
      description: '4 specific YouTube search queries + topic explanations for finding the best tutorial videos for this PDF.',
      items: {
        type: Type.OBJECT,
        properties: {
          topicMatch: { type: Type.STRING },
          query: { type: Type.STRING },
          whyWatch: { type: Type.STRING },
          durationHint: { type: Type.STRING },
        },
        required: ['topicMatch', 'query', 'whyWatch', 'durationHint'],
      },
    },
  },
  required: [
    'title',
    'domain',
    'pageCount',
    'readMinutes',
    'bigPicture',
    'pillars',
    'concepts',
    'flashcards',
    'glossary',
    'dynamicDiagrams',
    'videoQueries',
  ],
};

const LINE_BY_LINE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    lineByLineSections: {
      type: Type.ARRAY,
      description: 'Exhaustive, sequential walkthrough of EVERY section, abstract, appendix, and page of the PDF without skipping bullets, numbered rules, tables, or worked examples.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          sectionNumber: { type: Type.STRING, description: 'e.g. "Abstract", "Section 1", "Section 2"' },
          title: { type: Type.STRING },
          pageRange: { type: Type.STRING, description: 'e.g. "Page 1" or "Pages 2-3"' },
          lines: {
            type: Type.ARRAY,
            description: 'Every single paragraph, bullet point, numbered item, table row, formula, callout box, figure, and worked example in this section in exact PDF order.',
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                lineNumber: { type: Type.INTEGER },
                pageNumber: { type: Type.INTEGER },
                itemKind: {
                  type: Type.STRING,
                  description: 'One of: paragraph, bullet, numbered, table-row, formula, example, figure, callout',
                },
                pdfText: { type: Type.STRING, description: 'Complete, faithful line, bullet point, table row, or equation from the PDF.' },
                simpleExplanation: { type: Type.STRING, description: '1-2 crystal-clear plain-English sentences explaining this exact line or bullet point.' },
                wordMeanings: {
                  type: Type.ARRAY,
                  description: '1 to 3 hard or technical words appearing in this line.',
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      word: { type: Type.STRING },
                      englishMeaning: { type: Type.STRING, description: 'Short simple English definition.' },
                      banglaMeaning: { type: Type.STRING, description: 'Natural Bangla meaning in Bengali script.' },
                      similarWords: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '2 to 4 simpler or similar English synonyms.',
                      },
                    },
                    required: ['word', 'englishMeaning', 'banglaMeaning', 'similarWords'],
                  },
                },
              },
              required: ['id', 'lineNumber', 'pageNumber', 'itemKind', 'pdfText', 'simpleExplanation', 'wordMeanings'],
            },
          },
          simpleTopicSummary: {
            type: Type.STRING,
            description: '2-3 sentence beginner-friendly summary of this whole topic in very simple language.',
          },
          banglaTopicSummary: {
            type: Type.STRING,
            description: '1-2 sentence concise summary of this topic in plain Bengali script.',
          },
          keyTakeaways: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '2 to 4 short bullet takeaways for this topic.',
          },
        },
        required: [
          'id',
          'sectionNumber',
          'title',
          'pageRange',
          'lines',
          'simpleTopicSummary',
          'banglaTopicSummary',
          'keyTakeaways',
        ],
      },
    },
  },
  required: ['lineByLineSections'],
};

interface VideoQuerySeed {
  topicMatch: string;
  query: string;
  whyWatch: string;
  durationHint: string;
}

interface GroundedVideo {
  id: string;
  title: string;
  channel: string;
  topicMatch: string;
  whyWatch: string;
  url: string;
  isDirectVideo: boolean;
  durationHint: string;
}

async function fetchYoutubeVideosWithGrounding(
  ai: GoogleGenAI,
  deckTitle: string,
  domain: string,
  videoQueries: VideoQuerySeed[]
): Promise<GroundedVideo[]> {
  const results: GroundedVideo[] = [];

  try {
    const queryText = videoQueries
      .slice(0, 4)
      .map((q, idx) => `${idx + 1}. ${q.query} (topic: ${q.topicMatch})`)
      .join('\n');

    const searchPrompt = `Find 4 high-quality, educational YouTube tutorial videos for an engineering student studying "${deckTitle}" (${domain}).
Focus on these topics:
${queryText}

List the best real YouTube videos you find in search results, with their exact titles and creator/channel names.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: searchPrompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const ytChunks = chunks.filter((chunk) => {
      const uri = chunk.web?.uri ?? '';
      return uri.includes('youtube.com/watch') || uri.includes('youtu.be/');
    });

    ytChunks.slice(0, 5).forEach((chunk, index) => {
      const uri = chunk.web?.uri ?? '';
      const rawTitle = chunk.web?.title ?? videoQueries[index]?.topicMatch ?? 'Engineering Video Lecture';
      const cleanTitle = rawTitle.replace(/\s*-\s*YouTube\s*$/i, '').trim();
      const matchedSeed = videoQueries[index % Math.max(1, videoQueries.length)];
      if (uri) {
        results.push({
          id: `yt-live-${index + 1}`,
          title: cleanTitle || matchedSeed?.query || 'Engineering Tutorial',
          channel: 'YouTube Educational Video',
          topicMatch: matchedSeed?.topicMatch ?? domain,
          whyWatch:
            matchedSeed?.whyWatch ??
            'Visual walkthrough reinforcing the core theories and definitions from your uploaded PDF.',
          url: uri,
          isDirectVideo: true,
          durationHint: matchedSeed?.durationHint ?? '10–18 min tutorial',
        });
      }
    });
  } catch (err) {
    console.warn('YouTube grounding lookup skipped or fell back to search queries:', err);
  }

  // Ensure at least 4 helpful YouTube entries even if grounding yielded fewer direct watch links
  videoQueries.slice(0, 5).forEach((seed, idx) => {
    if (results.length >= 5) return;
    const alreadyCovered = results.some(
      (r) => r.topicMatch.toLowerCase() === seed.topicMatch.toLowerCase()
    );
    if (!alreadyCovered || results.length < 4) {
      results.push({
        id: `yt-search-${idx + 1}`,
        title: seed.query,
        channel: 'Curated YouTube Search',
        topicMatch: seed.topicMatch,
        whyWatch: seed.whyWatch,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(seed.query)}`,
        isDirectVideo: false,
        durationHint: seed.durationHint,
      });
    }
  });

  return results;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze-pdf', upload.single('pdf'), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'No PDF file was uploaded. Please choose a .pdf document.' });
        return;
      }

      const isPdf =
        file.mimetype === 'application/pdf' ||
        file.originalname.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        res.status(400).json({ error: 'Only PDF documents (.pdf) are supported.' });
        return;
      }

      const ai = getGeminiClient();
      const base64Pdf = file.buffer.toString('base64');

      const prompt = `You are an exceptional engineering educator who excels at turning dense, intimidating technical PDFs into crystal-clear, visual, beginner-friendly study guides without losing technical accuracy.

Analyze the attached engineering/academic PDF thoroughly and generate a complete study deck in JSON:
1. "bigPicture": Explain the entire PDF in 2-3 clear sentences of everyday English.
2. "pillars": 3 overarching mental models so the student grasps the structure before diving into details.
3. "concepts": 5-7 sequential lessons covering every major section. Include:
   - simple plain-English explanation (avoid undefined jargon!)
   - an everyday physical analogy
   - the core formula or engineering rule
   - a common beginner mistake
   - "hardWords" containing matching glossary IDs from your glossary list
4. "flashcards": 10-12 active-recall flashcards with concise answers and memorable hooks.
5. "glossary": 18-28 unfamiliar/hard words, acronyms/abbreviations (always provide their exact fullForm and aliases!), symbols, or technical terms defined in plain English with Bangla meanings, everyday analogies, and where they appear in the PDF.
6. "dynamicDiagrams": 2-3 interactive visual figure configurations that let the student drag a parameter slider or play through 3-4 animated stages to see the physical or mathematical principle in action. Choose the best "kind" from: "slider-curve", "step-flow", "zone-ratio", "force-balance".
7. "videoQueries": 4-5 targeted YouTube search queries for finding the clearest engineering animations and video lectures on these exact topics.`;

      const lineByLinePrompt = `You are a thorough technical tutor creating a COMPLETE line-by-line companion to the attached PDF.
Do NOT skip sections, paragraphs, bullet points, numbered rules, formulas, callout boxes, figure explanations, worked examples, or table rows!

Walk through the PDF strictly from Page 1 to the final page in exact section order:
- Create one section per chapter/major heading (including Abstract/Intro if present).
- Inside each section's "lines", list EVERY paragraph, EVERY individual bullet point, EVERY numbered principle, EVERY table row, EVERY formula, EVERY callout box, and EVERY worked example sequentially using itemKind ("paragraph", "bullet", "numbered", "table-row", "formula", "example", "figure", or "callout"). Never merge 3 bullets or 5 table rows into one line—preserve each one so the student misses NOTHING from the PDF.
- Right beside each line, write a crystal-clear "simpleExplanation" in beginner English and 1-3 "wordMeanings" (simple English definition, natural Bangla meaning in Bengali script, and simpler English synonyms).
- At the end of every section, provide "simpleTopicSummary" in easy everyday language, "banglaTopicSummary" in Bengali script, and "keyTakeaways".`;

      const pdfPart = {
        inlineData: {
          mimeType: 'application/pdf',
          data: base64Pdf,
        },
      };

      const [deckResponse, linesResponse] = await Promise.all([
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: {
            parts: [pdfPart, { text: prompt }],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: STUDY_DECK_SCHEMA,
          },
        }),
        ai.models
          .generateContent({
            model: 'gemini-4-hydrogen',
            contents: {
              parts: [pdfPart, { text: lineByLinePrompt }],
            },
            config: {
              responseMimeType: 'application/json',
              responseSchema: LINE_BY_LINE_SCHEMA,
            },
          })
          .catch((lineErr: unknown) => {
            console.warn('Line-by-line extraction fallback triggered:', lineErr);
            return null;
          }),
      ]);

      const rawText = (deckResponse.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'The model returned an empty response for this PDF.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      let parsedLines: unknown[] = [];
      if (linesResponse?.text) {
        try {
          const linePayload = JSON.parse(linesResponse.text.trim());
          if (Array.isArray(linePayload.lineByLineSections)) {
            parsedLines = linePayload.lineByLineSections;
          }
        } catch (parseErr) {
          console.warn('Could not parse dedicated line-by-line JSON:', parseErr);
        }
      }

      const videos = await fetchYoutubeVideosWithGrounding(
        ai,
        parsed.title || file.originalname,
        parsed.domain || 'Engineering',
        parsed.videoQueries || []
      );

      const deck = {
        id: `deck-${crypto.randomUUID().slice(0, 8)}`,
        title: parsed.title || file.originalname.replace(/\.pdf$/i, ''),
        domain: parsed.domain || 'Engineering Reference',
        sourceFileName: file.originalname,
        pageCount: parsed.pageCount || 1,
        readMinutes: parsed.readMinutes || 10,
        bigPicture: parsed.bigPicture,
        pillars: parsed.pillars ?? [],
        concepts: parsed.concepts ?? [],
        flashcards: parsed.flashcards ?? [],
        glossary: parsed.glossary ?? [],
        dynamicDiagrams: parsed.dynamicDiagrams ?? [],
        lineByLineSections: parsedLines,
        videos,
        createdAt: new Date().toISOString(),
      };

      res.json({ deck });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error analyzing PDF.';
      console.error('POST /api/analyze-pdf error:', err);
      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('GEMINI_API_KEY')) {
        res.status(403).json({
          error: 'Gemini API key is missing or invalid. Please verify your key in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'API rate limit reached. Please wait a moment and try uploading again.',
        });
        return;
      }
      res.status(500).json({ error: `Could not analyze PDF: ${message}` });
    }
  });

  const WORD_LOOKUP_SCHEMA = {
    type: Type.OBJECT,
    properties: {
      word: { type: Type.STRING },
      fullForm: {
        type: Type.STRING,
        description: 'If the queried text is an acronym or abbreviation (e.g., TEDs, CMM, PID, FEM, CFD, CAD), provide its exact expanded full form; otherwise omit or return empty string.',
      },
      partOfSpeech: { type: Type.STRING },
      banglaMeaning: {
        type: Type.STRING,
        description: 'Accurate Bangla meaning(s) written clearly in Bengali script.',
      },
      banglaPronunciation: {
        type: Type.STRING,
        description: 'Easy phonetic transliteration of the Bangla meaning in English letters.',
      },
      banglaExplanation: {
        type: Type.STRING,
        description: 'One simple sentence in Bengali script explaining what the word means in plain language.',
      },
      simpleEnglishDefinition: {
        type: Type.STRING,
        description: 'Clear, beginner-friendly English definition with zero dense jargon.',
      },
      similarEnglishWords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '4 to 6 simpler or similar English words/synonyms.',
      },
      exampleSentence: {
        type: Type.STRING,
        description: 'One short practical sentence showing how the word is used.',
      },
    },
    required: [
      'word',
      'partOfSpeech',
      'banglaMeaning',
      'banglaPronunciation',
      'banglaExplanation',
      'simpleEnglishDefinition',
      'similarEnglishWords',
      'exampleSentence',
    ],
  };

  app.post('/api/define-word', async (req: Request, res: Response) => {
    try {
      const rawWord = typeof req.body?.word === 'string' ? req.body.word.trim() : '';
      const contextTitle =
        typeof req.body?.contextTitle === 'string' ? req.body.contextTitle.trim() : '';

      if (!rawWord) {
        res.status(400).json({ error: 'Please provide a word or phrase to look up.' });
        return;
      }
      if (rawWord.length > 80) {
        res.status(400).json({ error: 'Word query must be under 80 characters.' });
        return;
      }

      const ai = getGeminiClient();
      const prompt = `A student currently reading "${contextTitle || 'Engineering & Science'}" wants to understand this word, technical term, or acronym (it may be from this document OR from any outside topic): "${rawWord}".

Return a JSON object containing:
- fullForm: If "${rawWord}" is an acronym or abbreviation (even pluralized like "TEDs" -> "Theoretically Exact Dimensions", or general terms like "CAD", "CFD", "FEM", "PID"), write its exact expanded full form! If not an acronym, leave fullForm empty.
- banglaMeaning: The accurate Bangla meaning in Bengali script
- banglaPronunciation: An easy English phonetic pronunciation of that Bangla meaning
- banglaExplanation: A clear 1-sentence plain explanation in Bengali script
- simpleEnglishDefinition: A simple, everyday English definition
- similarEnglishWords: 4 to 6 simpler or similar English words / synonyms
- exampleSentence: A short practical example sentence`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: WORD_LOOKUP_SCHEMA,
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response while looking up word.' });
        return;
      }

      const definition = JSON.parse(rawText);
      res.json({ definition });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Word lookup failed.';
      console.error('POST /api/define-word error:', err);
      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('GEMINI_API_KEY')) {
        res.status(403).json({
          error: 'Gemini API key is missing or invalid. Please verify your key in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'API rate limit reached. Please try again in a moment.',
        });
        return;
      }
      res.status(500).json({ error: `Could not look up word: ${message}` });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Axiom server running at http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
