/* Shared Content Library extension: original PTNK-oriented starter material; no private source text. */
export const englishProgramme = {
  "roadmap": [
    [
      "Grade 6 · 2026–27",
      "B1 → B1+",
      "Main ideas, direct evidence, cohesion, common word families, basic transformations."
    ],
    [
      "Grade 7 · 2027–28",
      "B1+ → B2",
      "Inference, paragraph structure, paraphrase, complex morphology and structures."
    ],
    [
      "Grade 8 · 2028–29",
      "B2 → C1",
      "Longer academic texts, subtle distractors, idiom and precision under time limits."
    ],
    [
      "Grade 9 · 2029–30",
      "C1; selected C2 stretch",
      "Full timed mocks, independent error review and annual format check; no guaranteed CEFR level."
    ]
  ],
  "packs": [
    {
      "id": "reading",
      "title": "Reading comprehension",
      "study": "Read for the main idea first. Then locate evidence, distinguish inference from fact, and check the scope of each option.",
      "context": "The school repair club used to meet in a classroom every Friday. When fewer students began attending, its leader, Maya, asked why. Several students said they could not stay late because they travelled home by bus. Others wanted to repair real objects rather than practise on broken toys. Maya arranged a lunchtime session in the library. Members brought damaged pencil cases and bags; older students showed them how to sew and replace zips. Attendance doubled within a month. Maya was pleased, but she warned that success was not simply a matter of finding a better room. The club had listened to its members and changed what it offered. The library agreed to host a public repair day in June, provided the club trained enough volunteers first.",
      "items": [
        {
          "id": "rw26-reading-1",
          "prompt": "What is the main idea?",
          "answer": "Listening to members helped a club improve.",
          "why": "The change responded to both scheduling and activity needs.",
          "options": [
            "The library was too small.",
            "Listening to members helped a club improve.",
            "Students dislike learning to sew.",
            "Maya cancelled the club."
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-reading-2",
          "prompt": "Why did some students miss Friday meetings?",
          "answer": "They needed to catch a bus home.",
          "why": "The text explicitly identifies transport as a constraint.",
          "options": [
            "They had no broken objects.",
            "They disliked the leader.",
            "They needed to catch a bus home.",
            "The library was closed."
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-reading-3",
          "prompt": "What does 'provided' mean in the last sentence?",
          "answer": "On condition that",
          "why": "The public repair day depends on training enough volunteers.",
          "options": [
            "In spite of",
            "On condition that",
            "As a result of",
            "Before"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-reading-4",
          "prompt": "Which inference is supported?",
          "answer": "The old schedule was not suitable for everyone.",
          "why": "Students who relied on buses could not stay late.",
          "options": [
            "All members could sew before joining.",
            "The public repair day has already happened.",
            "The old schedule was not suitable for everyone.",
            "The club now charges a fee."
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-reading-5",
          "prompt": "What doubled?",
          "answer": "Attendance",
          "why": "The passage says attendance doubled, not membership or repairs.",
          "options": [
            "The number of rooms",
            "The cost of materials",
            "Attendance",
            "The length of sessions"
          ],
          "kind": "text",
          "level": "B1–B2"
        }
      ]
    },
    {
      "id": "gapped",
      "title": "Gapped Text",
      "study": "Match pronouns, repeated ideas, chronological links and contrast. Read both sides of each gap. Each option may be used once.",
      "context": "A small observatory had a problem: its telescope was excellent, but the town's bright streetlights made the sky difficult to see. [1] The volunteers therefore decided to measure the brightness of the sky before proposing a solution. They walked along several streets on clear nights and recorded their observations. [2] With these results, the group met local residents. Some people feared darker streets would be unsafe. [3] The trial lamps pointed downwards rather than spreading light in every direction. [4] After six months, the council compared the results with the original measurements. The sky was darker, while the paths remained well lit.\n\nMissing paragraphs:\nA. The volunteers suggested a small trial instead of switching all the lights off.\nB. The changes were temporary so that their effects could be measured fairly.\nC. Simply complaining about the problem would not tell the council where to start.\nD. Their records showed that upward-facing lamps contributed most to the problem.\nE. The telescope was sold before the observations began.\nF. All residents had already agreed to remove every streetlight.",
      "items": [
        {
          "id": "rw26-gapped-1",
          "prompt": "Which paragraph fits gap [1]?",
          "answer": "C",
          "why": "'Therefore' connects the need for evidence to measuring brightness.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-gapped-2",
          "prompt": "Which paragraph fits gap [2]?",
          "answer": "D",
          "why": "'Their records' refers to observations; 'these results' refers to the finding.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-gapped-3",
          "prompt": "Which paragraph fits gap [3]?",
          "answer": "A",
          "why": "A trial addresses the residents' concern and introduces the trial lamps.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-gapped-4",
          "prompt": "Which paragraph fits gap [4]?",
          "answer": "B",
          "why": "The temporary changes enable the later comparison.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "kind": "text",
          "level": "B1–B2"
        }
      ]
    },
    {
      "id": "evidence",
      "title": "True / False / Not Given & Summary",
      "study": "True = stated or equivalent; False = contradicted; Not Given = insufficient evidence. For summary, copy no more than two words from the text.",
      "context": "In April, a neighbourhood seed library opened in a disused ticket office. Visitors could borrow small packets of seeds without paying. In return, the organisers encouraged them to bring back seeds after harvesting, but this was optional. The first workshop focused on plants that can grow in limited space. By July, volunteers had lent 240 packets and recorded requests for more herbs. The organisers planned to add a waterproof cabinet outside the office in autumn, so visitors could collect seeds even when the office was closed. They had not decided which days the next workshop would run.",
      "items": [
        {
          "id": "rw26-evidence-1",
          "prompt": "The seed packets were free to borrow.",
          "answer": "True",
          "why": "'Without paying' expresses exactly the same meaning.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-evidence-2",
          "prompt": "Every borrower had to return seeds.",
          "answer": "False",
          "why": "Returning seeds was optional.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-evidence-3",
          "prompt": "Most visitors were under eighteen.",
          "answer": "Not Given",
          "why": "The passage does not mention visitors' ages.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-evidence-4",
          "prompt": "Complete: The seed library occupied a former _____. (UP TO TWO WORDS)",
          "answer": "ticket office",
          "why": "The opening sentence supplies this location.",
          "options": null,
          "kind": "summary",
          "level": "B1–B2"
        },
        {
          "id": "rw26-evidence-5",
          "prompt": "Complete: By July, people requested more _____. (UP TO TWO WORDS)",
          "answer": "herbs",
          "why": "The volunteers recorded requests for more herbs.",
          "options": null,
          "kind": "summary",
          "level": "B1–B2"
        },
        {
          "id": "rw26-evidence-6",
          "prompt": "Complete: The planned outdoor storage was a _____. (UP TO TWO WORDS)",
          "answer": "waterproof cabinet",
          "why": "These are the two words used in the passage.",
          "options": null,
          "kind": "summary",
          "level": "B1–B2"
        }
      ]
    },
    {
      "id": "forms",
      "title": "Word Formation & Error Correction",
      "study": "Identify the part of speech before changing the base word. Check number, tense and negative meaning. For correction, type the replacement for the marked word only.",
      "context": "Each sentence is an independent task. In Word Formation, use the word in brackets. In Error Correction, only the word in square brackets is incorrect.",
      "items": [
        {
          "id": "rw26-forms-1",
          "prompt": "The instructions were surprisingly _____, so everyone finished on time. (HELP)",
          "answer": "helpful",
          "why": "An adjective follows 'were'; helpful means useful.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-forms-2",
          "prompt": "The team celebrated the _____ of its first prototype. (COMPLETE)",
          "answer": "completion",
          "why": "The article and 'of' require a noun.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-forms-3",
          "prompt": "The repeated delays made the schedule increasingly _____. (PREDICT)",
          "answer": "unpredictable",
          "why": "The delays make the schedule harder to predict, requiring the negative adjective.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-forms-4",
          "prompt": "Correct the marked word: Each of the volunteers [have] a different task.",
          "answer": "has",
          "why": "'Each' is singular, so the verb is has.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-forms-5",
          "prompt": "Correct the marked word: She is interested [on] learning how to repair the bag.",
          "answer": "in",
          "why": "The fixed pattern is interested in + noun or gerund.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        },
        {
          "id": "rw26-forms-6",
          "prompt": "Correct the marked word: The club has been active [since] three months.",
          "answer": "for",
          "why": "Use for with a duration; since takes a starting point.",
          "options": null,
          "kind": "text",
          "level": "B1–B2"
        }
      ]
    },
    {
      "id": "transform",
      "title": "Sentence Transformation",
      "study": "Keep the original meaning and the key word unchanged. Fill only the gap with 3–8 words, including that word. Alternative valid answers may need human review.",
      "context": "Each item contains an original sentence, a key word and a second sentence with a gap. Write only the missing words.",
      "items": [
        {
          "id": "rw26-transform-1",
          "prompt": "Noel began collecting stamps three years ago. (BEEN)\nNoel _____ for three years.",
          "answer": "has been collecting stamps",
          "why": "Present perfect continuous expresses an activity continuing until now.",
          "options": null,
          "kind": "key",
          "level": "B1–B2"
        },
        {
          "id": "rw26-transform-2",
          "prompt": "The box is too heavy for me to lift. (ENOUGH)\nI am _____ the box.",
          "answer": "not strong enough to lift",
          "why": "'Not strong enough' preserves the meaning of 'too heavy'.",
          "options": null,
          "kind": "key",
          "level": "B1–B2"
        },
        {
          "id": "rw26-transform-3",
          "prompt": "We will miss the train if we do not hurry. (UNLESS)\nWe will miss the train _____.",
          "answer": "unless we hurry",
          "why": "Unless means if not; no additional negative is required.",
          "options": null,
          "kind": "key",
          "level": "B1–B2"
        },
        {
          "id": "rw26-transform-4",
          "prompt": "I regret telling her about the surprise. (WISH)\nI _____ her about the surprise.",
          "answer": "wish I had not told",
          "why": "Wish + past perfect expresses regret about a past action.",
          "options": null,
          "kind": "key",
          "level": "B1–B2",
          "alternatives": [
            "wish I hadn't told"
          ]
        },
        {
          "id": "rw26-transform-5",
          "prompt": "The last time Leo saw the sea was in May. (SINCE)\nLeo _____ May.",
          "answer": "has not seen the sea since",
          "why": "Present perfect with since links May to the present.",
          "options": null,
          "kind": "key",
          "level": "B1–B2",
          "alternatives": [
            "hasn't seen the sea since"
          ]
        }
      ]
    }
  ],
  "ela": {
    "id": "language",
    "title": "ELA · Language Use",
    "study": "Check grammar in context, collocations and phrasal verbs. Read the entire sentence before selecting an answer.",
    "context": "Choose or type the missing word. These independent tasks complement Traveller's reading and writing.",
    "items": [
      {
        "id": "rw26-language-1",
        "prompt": "The team _____ a decision after listening to everyone.",
        "answer": "made",
        "why": "Make a decision is the standard collocation.",
        "options": [
          "did",
          "made",
          "took up",
          "set"
        ],
        "kind": "text",
        "level": "B1–B2"
      },
      {
        "id": "rw26-language-2",
        "prompt": "I have lived here _____ 2022.",
        "answer": "since",
        "why": "Since introduces the starting point.",
        "options": [
          "during",
          "for",
          "since",
          "until"
        ],
        "kind": "text",
        "level": "B1–B2"
      },
      {
        "id": "rw26-language-3",
        "prompt": "The curious student looked _____ the unfamiliar word.",
        "answer": "up",
        "why": "Look up means consult a reference.",
        "options": [
          "after",
          "up",
          "out",
          "over"
        ],
        "kind": "text",
        "level": "B1–B2"
      },
      {
        "id": "rw26-language-4",
        "prompt": "If I _____ more time, I would join the club.",
        "answer": "had",
        "why": "Second conditional: if + past simple, would + infinitive.",
        "options": [
          "have",
          "will have",
          "had",
          "had had"
        ],
        "kind": "text",
        "level": "B1–B2"
      },
      {
        "id": "rw26-language-5",
        "prompt": "The meeting was put _____ until Monday.",
        "answer": "off",
        "why": "Put off means postpone.",
        "options": [
          "up",
          "out",
          "off",
          "on"
        ],
        "kind": "text",
        "level": "B1–B2"
      },
      {
        "id": "rw26-language-6",
        "prompt": "Although it was raining, the match went _____.",
        "answer": "ahead",
        "why": "Go ahead means proceed as planned.",
        "options": [
          "away",
          "ahead",
          "down",
          "out"
        ],
        "kind": "text",
        "level": "B1–B2"
      }
    ]
  }
};
