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
  ,"adaptive":{
  "reading": [
    {
      "id": "adaptive-reading-a",
      "skill": "reading",
      "level": "B1",
      "context": "At a small coastal museum, volunteers noticed that visitors often hurried past the display of fishing tools. They created a short activity in which visitors matched objects to stories told by local fishers. Most visitors stayed longer after the change. The museum did not replace the tools; instead, it changed how people interacted with them. The volunteers plan to ask visitors for suggestions before designing the next activity.",
      "items": [
        {
          "prompt": "What problem did the volunteers notice?",
          "answer": "Visitors hurried past the display.",
          "why": "The first sentence describes this problem.",
          "options": [
            "Visitors hurried past the display.",
            "The tools were missing.",
            "The museum was closed.",
            "The stories were too long."
          ],
          "kind": "text",
          "id": "adaptive-reading-a-1",
          "level": "B1"
        },
        {
          "prompt": "What did visitors match?",
          "answer": "Objects and stories",
          "why": "The activity links the tools to fishers' stories.",
          "options": [
            "Objects and stories",
            "Maps and tickets",
            "Photos and coins",
            "Books and dates"
          ],
          "kind": "text",
          "id": "adaptive-reading-a-2",
          "level": "B1"
        },
        {
          "prompt": "What happened after the change?",
          "answer": "Most visitors stayed longer.",
          "why": "This is directly stated.",
          "options": [
            "The museum closed.",
            "Most visitors stayed longer.",
            "Volunteers stopped working.",
            "Visitors bought tools."
          ],
          "kind": "text",
          "id": "adaptive-reading-a-3",
          "level": "B1"
        },
        {
          "prompt": "What is the main idea?",
          "answer": "A new activity made an existing display more engaging.",
          "why": "The objects remained but the experience changed.",
          "options": [
            "The tools needed replacement.",
            "A new activity made an existing display more engaging.",
            "Fishers stopped visiting.",
            "Museums should avoid activities."
          ],
          "kind": "text",
          "id": "adaptive-reading-a-4",
          "level": "B1"
        },
        {
          "prompt": "What will the volunteers do next?",
          "answer": "Ask visitors for suggestions",
          "why": "The final sentence explains the plan.",
          "options": [
            "Hire fishers",
            "Sell tools",
            "Ask visitors for suggestions",
            "Move the museum"
          ],
          "kind": "text",
          "id": "adaptive-reading-a-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Reading comprehension"
    },
    {
      "id": "adaptive-reading-b",
      "skill": "reading",
      "level": "B1",
      "context": "A community garden had a water shortage during summer. The gardeners collected rainwater from the shed roof and covered the soil with dry leaves to keep it moist. They agreed to water plants early in the morning rather than at midday. Within weeks, they used less tap water, although the weather remained hot. The group decided to share these practical ideas at a neighbourhood meeting.",
      "items": [
        {
          "prompt": "What was the initial problem?",
          "answer": "A water shortage",
          "why": "The first sentence names it.",
          "options": [
            "A water shortage",
            "Too much rain",
            "Broken fences",
            "Lack of gardeners"
          ],
          "kind": "text",
          "id": "adaptive-reading-b-1",
          "level": "B1"
        },
        {
          "prompt": "Why cover the soil with leaves?",
          "answer": "To keep it moist",
          "why": "The passage gives the purpose.",
          "options": [
            "To hide seeds",
            "To keep it moist",
            "To feed birds",
            "To change its colour"
          ],
          "kind": "text",
          "id": "adaptive-reading-b-2",
          "level": "B1"
        },
        {
          "prompt": "When did they water plants?",
          "answer": "Early in the morning",
          "why": "They replaced midday watering.",
          "options": [
            "At noon",
            "At sunset",
            "Early in the morning",
            "At midnight"
          ],
          "kind": "text",
          "id": "adaptive-reading-b-3",
          "level": "B1"
        },
        {
          "prompt": "What remained unchanged?",
          "answer": "The hot weather",
          "why": "Although introduces the contrast.",
          "options": [
            "Tap water use",
            "The hot weather",
            "The watering time",
            "The garden rules"
          ],
          "kind": "text",
          "id": "adaptive-reading-b-4",
          "level": "B1"
        },
        {
          "prompt": "What can be inferred?",
          "answer": "Several small changes reduced water use.",
          "why": "The combination reduced tap water without cooler weather.",
          "options": [
            "Rain stopped completely.",
            "The group abandoned the garden.",
            "Several small changes reduced water use.",
            "The gardeners bought a new shed."
          ],
          "kind": "text",
          "id": "adaptive-reading-b-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Reading comprehension"
    },
    {
      "id": "adaptive-reading-c",
      "skill": "reading",
      "level": "B2",
      "context": "A town introduced free repair workshops to reduce waste. Early attendance figures suggested the scheme was successful, but researchers found that many participants were already skilled at repair. The people who discarded the most appliances rarely attended. Rather than ending the programme, organisers moved sessions to neighbourhood centres and offered childcare. The subsequent rise in first-time participants suggested that convenience, not merely environmental awareness, had been a barrier. The researchers cautioned that the scheme's environmental impact could only be established by tracking whether repaired appliances remained in use.",
      "items": [
        {
          "prompt": "Why was the initial attendance figure an incomplete measure?",
          "answer": "It did not show whether the intended audience attended.",
          "why": "Experienced participants were already repairing objects.",
          "options": [
            "It was calculated incorrectly.",
            "It did not show whether the intended audience attended.",
            "The scheme had no attendance records.",
            "All appliances were new."
          ],
          "kind": "text",
          "id": "adaptive-reading-c-1",
          "level": "B2"
        },
        {
          "prompt": "What is implied by the move to neighbourhood centres?",
          "answer": "Accessibility affected participation.",
          "why": "Location and childcare addressed practical barriers.",
          "options": [
            "Participants disliked repairing objects.",
            "Accessibility affected participation.",
            "The researchers rejected recycling.",
            "The workshops became commercial."
          ],
          "kind": "text",
          "id": "adaptive-reading-c-2",
          "level": "B2"
        },
        {
          "prompt": "What evidence is needed to establish environmental impact?",
          "answer": "Whether repaired appliances stay in use",
          "why": "The final sentence specifies sustained use.",
          "options": [
            "Number of flyers printed",
            "Whether repaired appliances stay in use",
            "Cost of childcare",
            "Number of researchers"
          ],
          "kind": "text",
          "id": "adaptive-reading-c-3",
          "level": "B2"
        },
        {
          "prompt": "What is the writer's stance?",
          "answer": "Cautiously positive",
          "why": "The writer reports improvements but notes a remaining evidence gap.",
          "options": [
            "Entirely dismissive",
            "Cautiously positive",
            "Unconditionally enthusiastic",
            "Indifferent"
          ],
          "kind": "text",
          "id": "adaptive-reading-c-4",
          "level": "B2"
        },
        {
          "prompt": "What does 'merely' signal?",
          "answer": "Environmental awareness alone was insufficient.",
          "why": "Practical obstacles also mattered.",
          "options": [
            "Awareness was irrelevant.",
            "Environmental awareness alone was insufficient.",
            "Convenience was the only possible factor.",
            "Researchers were unaware of the issue."
          ],
          "kind": "text",
          "id": "adaptive-reading-c-5",
          "level": "B2"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Reading comprehension"
    },
    {
      "id": "adaptive-reading-d",
      "skill": "reading",
      "level": "B1",
      "title": "Reading comprehension",
      "context": "A student orchestra moved its rehearsals to a community hall because its school room was being repaired. The hall had better acoustics but was farther from the bus stop. The conductor arranged shared rides and shortened each rehearsal by fifteen minutes. Attendance remained stable. When the school room reopened, members voted to return mainly because it was easier to reach.",
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "items": [
        {
          "id": "adaptive-reading-d-1",
          "prompt": "Why did the orchestra move?",
          "answer": "The school room was being repaired.",
          "why": "This is the reason in the first sentence.",
          "options": [
            "The school room was being repaired.",
            "The conductor left.",
            "The hall was free.",
            "Students preferred long rehearsals."
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-reading-d-2",
          "prompt": "What was better in the hall?",
          "answer": "Acoustics",
          "why": "The hall sounded better.",
          "options": [
            "Transport",
            "Acoustics",
            "Attendance",
            "Lighting"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-reading-d-3",
          "prompt": "What did the conductor arrange?",
          "answer": "Shared rides",
          "why": "This helped solve the travel problem.",
          "options": [
            "Shared rides",
            "New instruments",
            "Extra concerts",
            "Bus tickets"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-reading-d-4",
          "prompt": "What happened to attendance?",
          "answer": "It remained stable.",
          "why": "The passage says it did not change.",
          "options": [
            "It doubled.",
            "It fell sharply.",
            "It remained stable.",
            "It disappeared."
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-reading-d-5",
          "prompt": "Why return to school?",
          "answer": "It was easier to reach.",
          "why": "Accessibility outweighed the hall's acoustics.",
          "options": [
            "It was larger.",
            "It was easier to reach.",
            "It was quieter.",
            "It was new."
          ],
          "kind": "text",
          "level": "B1"
        }
      ]
    }
  ],
  "gapped": [
    {
      "id": "adaptive-gapped-a",
      "skill": "gapped",
      "level": "B1",
      "context": "A school wanted to start a seed library. [1] The science teacher offered a cupboard in the laboratory. [2] Each packet was labelled with planting instructions. [3] At the end of the season, students brought back some seeds. [4] The library now has more varieties than when it began.\n\nOptions:\nA. The students first needed somewhere to store the seeds.\nB. They collected seeds from families and local gardeners.\nC. Students could take a packet without paying.\nD. This allowed next year's students to borrow them.\nE. The cupboard was used only for sports equipment.",
      "items": [
        {
          "prompt": "Choose the paragraph for gap 1.",
          "answer": "A",
          "why": "The next sentence answers where to store the seeds.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-a-1",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 2.",
          "answer": "B",
          "why": "The collection supplies the packets mentioned next.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-a-2",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 3.",
          "answer": "C",
          "why": "Borrowing leads to returning seeds later.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-a-3",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 4.",
          "answer": "D",
          "why": "This refers to seeds brought back and explains growth.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-a-4",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Gapped Text"
    },
    {
      "id": "adaptive-gapped-b",
      "skill": "gapped",
      "level": "B1",
      "context": "A mountain village organised a night walk. [1] Clouds hid the stars at first. [2] The guide showed everyone how to find the North Star. [3] The group then drew the patterns in their notebooks. [4] Back in the village, they compared their drawings.\n\nOptions:\nA. The visitors met just after sunset.\nB. Luckily the clouds gradually cleared.\nC. Once they had located it, they looked for nearby constellations.\nD. The sketches helped them remember what they had seen.\nE. They decided never to look at the sky again.",
      "items": [
        {
          "prompt": "Choose the paragraph for gap 1.",
          "answer": "A",
          "why": "Introduces the evening event.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-b-1",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 2.",
          "answer": "B",
          "why": "Explains how they could see the stars after clouds.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-b-2",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 3.",
          "answer": "C",
          "why": "'It' refers to the North Star and introduces patterns.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-b-3",
          "level": "B1"
        },
        {
          "prompt": "Choose the paragraph for gap 4.",
          "answer": "D",
          "why": "The sketches are the drawings they later compare.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-b-4",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Gapped Text"
    },
    {
      "id": "adaptive-gapped-c",
      "skill": "gapped",
      "level": "B2",
      "context": "A library tested a quiet hour for visitors sensitive to noise. [1] Initially, staff worried that reducing announcements would confuse visitors. [2] Instead, staff supplied clear signs and a printed schedule. [3] Surveys revealed that visitors who had previously avoided the building began returning. [4] The pilot was therefore extended, although staff continued monitoring accessibility.\n\nOptions:\nA. The initiative responded to complaints about the busy atmosphere.\nB. This concern was reasonable because announcements had guided people through the building.\nC. The alternative provided the same information without additional sound.\nD. The result suggested that changes in communication could remove a barrier.\nE. The library announced that all books were to be destroyed.",
      "items": [
        {
          "prompt": "Choose the paragraph for gap 1.",
          "answer": "A",
          "why": "Explains why the trial was introduced.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-c-1",
          "level": "B2"
        },
        {
          "prompt": "Choose the paragraph for gap 2.",
          "answer": "B",
          "why": "Refers to staff's stated concern about announcements.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-c-2",
          "level": "B2"
        },
        {
          "prompt": "Choose the paragraph for gap 3.",
          "answer": "C",
          "why": "'The alternative' is signs and a printed schedule.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-c-3",
          "level": "B2"
        },
        {
          "prompt": "Choose the paragraph for gap 4.",
          "answer": "D",
          "why": "Links the survey outcome to the rationale for extending the pilot.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "id": "adaptive-gapped-c-4",
          "level": "B2"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Gapped Text"
    },
    {
      "id": "adaptive-gapped-d",
      "skill": "gapped",
      "level": "B1",
      "title": "Gapped Text",
      "context": "A group of pupils built a weather station. [1] They attached a thermometer and rain gauge. [2] Every morning someone entered the readings in a notebook. [3] At the end of the month they drew a graph. [4] They showed it to their classmates.\n\nOptions:\nA. First, they chose an open spot in the playground.\nB. The instruments were then ready to collect data.\nC. The regular entries helped them compare days.\nD. It revealed which week had been wettest.\nE. They stopped using the instruments before recording anything.",
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "items": [
        {
          "id": "adaptive-gapped-d-1",
          "prompt": "Choose the paragraph for gap 1.",
          "answer": "A",
          "why": "The open spot provides the location for the instruments.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-gapped-d-2",
          "prompt": "Choose the paragraph for gap 2.",
          "answer": "B",
          "why": "The instruments are ready before daily measurements.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-gapped-d-3",
          "prompt": "Choose the paragraph for gap 3.",
          "answer": "C",
          "why": "The regular entries connect the records to comparing days.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-gapped-d-4",
          "prompt": "Choose the paragraph for gap 4.",
          "answer": "D",
          "why": "It refers to the graph.",
          "options": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "kind": "text",
          "level": "B1"
        }
      ]
    }
  ],
  "evidence": [
    {
      "id": "adaptive-evidence-a",
      "skill": "evidence",
      "level": "B1",
      "context": "The town's night market opens every Friday from April to September. It moved to Riverside Square in May because the old road was too narrow. Over forty stalls sell food and crafts. A free shuttle connects the square with the railway station. The organiser said the market would remain in Riverside Square next year, but no opening hours have been announced for that year.",
      "items": [
        {
          "prompt": "The market is open every Friday in July.",
          "answer": "True",
          "why": "July falls between April and September.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-a-1",
          "level": "B1"
        },
        {
          "prompt": "The old location was wider than Riverside Square.",
          "answer": "Not Given",
          "why": "The old road was narrow but no comparison is given.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-a-2",
          "level": "B1"
        },
        {
          "prompt": "Visitors must pay for the shuttle.",
          "answer": "False",
          "why": "The shuttle is free.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-a-3",
          "level": "B1"
        },
        {
          "prompt": "Complete: The market moved in _____.",
          "answer": "May",
          "why": "The passage states May.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-a-4",
          "level": "B1"
        },
        {
          "prompt": "Complete: The shuttle links the square to the _____.",
          "answer": "railway station",
          "why": "These are the two exact words.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-a-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "True / False / Not Given & Summary"
    },
    {
      "id": "adaptive-evidence-b",
      "skill": "evidence",
      "level": "B1",
      "context": "A bird-counting project began at Lake Willow in 2022. Participants visit the same path once a month and record the birds they see. New volunteers receive a short training session. The project publishes overall counts but not the names of volunteers. Last winter, the team observed fewer ducks than in the previous winter. They have not identified the cause.",
      "items": [
        {
          "prompt": "Volunteers walk different paths each month.",
          "answer": "False",
          "why": "They visit the same path.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-b-1",
          "level": "B1"
        },
        {
          "prompt": "All new volunteers are trained.",
          "answer": "True",
          "why": "The passage states they receive a training session.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-b-2",
          "level": "B1"
        },
        {
          "prompt": "The decline in ducks was caused by pollution.",
          "answer": "Not Given",
          "why": "The cause is unknown.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-b-3",
          "level": "B1"
        },
        {
          "prompt": "Complete: The project began in _____.",
          "answer": "2022",
          "why": "The first sentence states the year.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-b-4",
          "level": "B1"
        },
        {
          "prompt": "Complete: The team counted fewer _____ last winter.",
          "answer": "ducks",
          "why": "The passage specifies ducks.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-b-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "True / False / Not Given & Summary"
    },
    {
      "id": "adaptive-evidence-c",
      "skill": "evidence",
      "level": "B2",
      "context": "Researchers examined the effects of shaded schoolyards on students' comfort. They compared two schools with similar enrolment and timetable patterns but different amounts of tree cover. Students in the more shaded yard reported feeling more comfortable during midday breaks. The researchers did not measure academic achievement. They stressed that their findings concerned perceived comfort rather than all possible effects of shade. A later project will measure surface temperatures and investigate whether patterns differ across seasons.",
      "items": [
        {
          "prompt": "The two schools had identical numbers of students.",
          "answer": "Not Given",
          "why": "Similar enrolment does not establish identical numbers.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-c-1",
          "level": "B2"
        },
        {
          "prompt": "Students in the more shaded yard reported greater comfort.",
          "answer": "True",
          "why": "This is the stated finding.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-c-2",
          "level": "B2"
        },
        {
          "prompt": "The researchers measured exam performance.",
          "answer": "False",
          "why": "Academic achievement was not measured.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "id": "adaptive-evidence-c-3",
          "level": "B2"
        },
        {
          "prompt": "Complete: The initial findings concerned perceived _____.",
          "answer": "comfort",
          "why": "The text explicitly limits the claim to comfort.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-c-4",
          "level": "B2"
        },
        {
          "prompt": "Complete: The later project will measure surface _____.",
          "answer": "temperatures",
          "why": "The final sentence names this measure.",
          "options": null,
          "kind": "text",
          "id": "adaptive-evidence-c-5",
          "level": "B2"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "True / False / Not Given & Summary"
    },
    {
      "id": "adaptive-evidence-d",
      "skill": "evidence",
      "level": "B1",
      "title": "True / False / Not Given & Summary",
      "context": "A travelling bookshop visits four villages each week. It began as a summer project, but demand encouraged the owners to continue throughout the year. Children can exchange one book for another at no cost. The van also carries a small selection of new books for sale. The owners hope to add a fifth village next spring; they have not chosen the village.",
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "items": [
        {
          "id": "adaptive-evidence-d-1",
          "prompt": "The bookshop operates only in summer.",
          "answer": "False",
          "why": "It now continues throughout the year.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-evidence-d-2",
          "prompt": "Children can exchange books for free.",
          "answer": "True",
          "why": "The text says at no cost.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-evidence-d-3",
          "prompt": "The fifth village is near the sea.",
          "answer": "Not Given",
          "why": "No village has been chosen.",
          "options": [
            "True",
            "False",
            "Not Given"
          ],
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-evidence-d-4",
          "prompt": "Complete: The van visits _____ villages each week.",
          "answer": "four",
          "why": "The number is stated in the first sentence.",
          "options": null,
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-evidence-d-5",
          "prompt": "Complete: The owners hope to expand next _____.",
          "answer": "spring",
          "why": "The final sentence supplies the season.",
          "options": null,
          "kind": "text",
          "level": "B1"
        }
      ]
    }
  ],
  "forms": [
    {
      "id": "adaptive-forms-a",
      "skill": "forms",
      "level": "B1",
      "context": "Complete each sentence with the correct form of the capitalised word, or replace the incorrect word indicated.",
      "items": [
        {
          "prompt": "The museum has an impressive _____ of old maps. (COLLECT)",
          "answer": "collection",
          "why": "A noun is needed after 'an impressive'.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-a-1",
          "level": "B1"
        },
        {
          "prompt": "The instructions were clear and _____. (HELP)",
          "answer": "helpful",
          "why": "An adjective describes the instructions.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-a-2",
          "level": "B1"
        },
        {
          "prompt": "He _____ checked the route before leaving. (CARE)",
          "answer": "carefully",
          "why": "An adverb modifies checked.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-a-3",
          "level": "B1"
        },
        {
          "prompt": "Correct ONLY 'go' in: She go to school by bus.",
          "answer": "goes",
          "why": "Third-person singular present requires goes.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-a-4",
          "level": "B1"
        },
        {
          "prompt": "Correct ONLY 'many' in: We do not have many information.",
          "answer": "much",
          "why": "Information is uncountable.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-a-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Word Formation & Error Correction"
    },
    {
      "id": "adaptive-forms-b",
      "skill": "forms",
      "level": "B1",
      "context": "Complete each sentence with the correct form or replace the quoted incorrect word.",
      "items": [
        {
          "prompt": "The garden's _____ surprised everyone. (BEAUTIFUL)",
          "answer": "beauty",
          "why": "A noun is needed as subject.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-b-1",
          "level": "B1"
        },
        {
          "prompt": "It is _____ to swim here after heavy rain. (DANGER)",
          "answer": "dangerous",
          "why": "Adjective after 'is'.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-b-2",
          "level": "B1"
        },
        {
          "prompt": "We received an _____ to the opening. (INVITE)",
          "answer": "invitation",
          "why": "An invitation is the noun.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-b-3",
          "level": "B1"
        },
        {
          "prompt": "Correct ONLY 'were': The box of tools were heavy.",
          "answer": "was",
          "why": "The head noun box is singular.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-b-4",
          "level": "B1"
        },
        {
          "prompt": "Correct ONLY 'good': She speaks English good.",
          "answer": "well",
          "why": "The adverb well modifies speaks.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-b-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Word Formation & Error Correction"
    },
    {
      "id": "adaptive-forms-c",
      "skill": "forms",
      "level": "B2",
      "context": "Use a suitable derived form, or correct the single quoted word.",
      "items": [
        {
          "prompt": "The report questioned the _____ of the measurements. (RELY)",
          "answer": "reliability",
          "why": "The noun of reliable specifies consistency.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-c-1",
          "level": "B2"
        },
        {
          "prompt": "The decision was _____ criticised by experts. (WIDE)",
          "answer": "widely",
          "why": "Widely refers to broad extent.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-c-2",
          "level": "B2"
        },
        {
          "prompt": "The plan would be financially _____ without support. (SUSTAIN)",
          "answer": "unsustainable",
          "why": "The sentence indicates inability to continue.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-c-3",
          "level": "B2"
        },
        {
          "prompt": "Correct ONLY 'less': Fewer mistakes mean less delays.",
          "answer": "fewer",
          "why": "Delays are countable plural.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-c-4",
          "level": "B2"
        },
        {
          "prompt": "Correct ONLY 'are': Neither of the explanations are convincing.",
          "answer": "is",
          "why": "Neither is singular in this formal construction.",
          "options": null,
          "kind": "text",
          "id": "adaptive-forms-c-5",
          "level": "B2"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Word Formation & Error Correction"
    },
    {
      "id": "adaptive-forms-d",
      "skill": "forms",
      "level": "B1",
      "title": "Word Formation & Error Correction",
      "context": "Complete each sentence with the capitalised word's correct form, or replace the quoted incorrect word.",
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "items": [
        {
          "id": "adaptive-forms-d-1",
          "prompt": "The _____ of the building took six months. (CONSTRUCT)",
          "answer": "construction",
          "why": "The noun describes the process.",
          "options": null,
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-forms-d-2",
          "prompt": "The child was _____ by the magic trick. (AMAZE)",
          "answer": "amazed",
          "why": "The past participle describes the child's feeling.",
          "options": null,
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-forms-d-3",
          "prompt": "Please drive _____ near the school. (SAFE)",
          "answer": "safely",
          "why": "An adverb modifies drive.",
          "options": null,
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-forms-d-4",
          "prompt": "Correct ONLY 'has': The students has finished.",
          "answer": "have",
          "why": "Students is plural.",
          "options": null,
          "kind": "text",
          "level": "B1"
        },
        {
          "id": "adaptive-forms-d-5",
          "prompt": "Correct ONLY 'childs': The childs are playing outside.",
          "answer": "children",
          "why": "Children is the irregular plural.",
          "options": null,
          "kind": "text",
          "level": "B1"
        }
      ]
    }
  ],
  "transform": [
    {
      "id": "adaptive-transform-a",
      "skill": "transform",
      "level": "B1",
      "context": "Complete the second sentence using the key word unchanged. Enter only the missing words. Write 3–8 words, counting contractions as two words.",
      "items": [
        {
          "prompt": "I started learning French two years ago. (BEEN) I _____ French for two years.",
          "answer": "have been learning",
          "why": "Present perfect continuous expresses an ongoing activity.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-a-1",
          "level": "B1"
        },
        {
          "prompt": "The bag is too heavy for me to lift. (ENOUGH) I am _____ to lift the bag.",
          "answer": "not strong enough",
          "why": "Not strong enough expresses the limit.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-a-2",
          "level": "B1"
        },
        {
          "prompt": "You should take a map. (WERE) If I _____ take a map.",
          "answer": "were you I would",
          "why": "Second conditional advice.",
          "options": null,
          "kind": "key",
          "alternatives": [
            "were you, I would"
          ],
          "id": "adaptive-transform-a-3",
          "level": "B1"
        },
        {
          "prompt": "The library is closed on Sundays. (OPEN) The library _____ on Sundays.",
          "answer": "is not open",
          "why": "A negative adjective expresses the same meaning.",
          "options": null,
          "kind": "key",
          "alternatives": [
            "isn't open"
          ],
          "id": "adaptive-transform-a-4",
          "level": "B1"
        },
        {
          "prompt": "We arrived before the match began. (TIME) We arrived _____ the start of the match.",
          "answer": "in time for",
          "why": "In time for means before it is too late.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-a-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Sentence Transformation"
    },
    {
      "id": "adaptive-transform-b",
      "skill": "transform",
      "level": "B1",
      "context": "Use the given key word unchanged. Enter the missing words only. Write 3–8 words, counting contractions as two words.",
      "items": [
        {
          "prompt": "This is my first visit to Rome. (NEVER) I _____ Rome before.",
          "answer": "have never visited",
          "why": "Present perfect indicates no prior experience.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-b-1",
          "level": "B1"
        },
        {
          "prompt": "You must not feed the animals. (ALLOWED) You _____ feed the animals.",
          "answer": "are not allowed to",
          "why": "Not allowed to expresses prohibition.",
          "options": null,
          "kind": "key",
          "alternatives": [
            "aren't allowed to"
          ],
          "id": "adaptive-transform-b-2",
          "level": "B1"
        },
        {
          "prompt": "I prefer walking to taking the bus. (RATHER) I _____ than take the bus.",
          "answer": "would rather walk",
          "why": "Would rather takes the bare infinitive.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-b-3",
          "level": "B1"
        },
        {
          "prompt": "The test was so easy that everyone passed. (ENOUGH) The test _____ everyone to pass.",
          "answer": "was easy enough for",
          "why": "Enough follows an adjective.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-b-4",
          "level": "B1"
        },
        {
          "prompt": "She has a bike like mine. (SIMILAR) Her bike _____ mine.",
          "answer": "is similar to",
          "why": "Similar is followed by to.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-b-5",
          "level": "B1"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Sentence Transformation"
    },
    {
      "id": "adaptive-transform-c",
      "skill": "transform",
      "level": "B2",
      "context": "Complete each sentence with the keyword unchanged, preserving meaning. Write 3–8 words, counting contractions as two words.",
      "items": [
        {
          "prompt": "We did not expect the train to be cancelled. (TAKEN) We _____ by the cancellation.",
          "answer": "were taken by surprise",
          "why": "Taken by surprise means unexpectedly surprised.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-c-1",
          "level": "B2"
        },
        {
          "prompt": "I regret not saving the document. (WISH) I _____ the document.",
          "answer": "wish I had saved",
          "why": "Wish + past perfect expresses past regret.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-c-2",
          "level": "B2"
        },
        {
          "prompt": "He managed to finish despite the noise. (SUCCEEDED) He _____ despite the noise.",
          "answer": "succeeded in finishing",
          "why": "Succeed in + gerund.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-c-3",
          "level": "B2"
        },
        {
          "prompt": "It is possible that Maya missed the bus. (MIGHT) Maya _____ the bus.",
          "answer": "might have missed",
          "why": "Modal perfect expresses a possibility about the past.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-c-4",
          "level": "B2"
        },
        {
          "prompt": "They postponed the meeting until Monday. (PUT) The meeting _____ until Monday.",
          "answer": "was put off",
          "why": "Passive of put off means postponed.",
          "options": null,
          "kind": "key",
          "alternatives": [],
          "id": "adaptive-transform-c-5",
          "level": "B2"
        }
      ],
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "title": "Sentence Transformation"
    },
    {
      "id": "adaptive-transform-d",
      "skill": "transform",
      "level": "B1",
      "title": "Sentence Transformation",
      "context": "Use the key word unchanged. Write the missing words only. Write 3–8 words, counting contractions as two words.",
      "study": "Read the full context, identify the evidence or rule, then check the explanation after submitting.",
      "items": [
        {
          "id": "adaptive-transform-d-1",
          "prompt": "I last saw Ben on Monday. (SINCE) I _____ Monday.",
          "answer": "have not seen Ben since",
          "why": "Present perfect with since marks the last time.",
          "options": null,
          "kind": "key",
          "level": "B1"
        },
        {
          "id": "adaptive-transform-d-2",
          "prompt": "It is necessary to bring your ticket. (HAVE) You _____ your ticket.",
          "answer": "have to bring",
          "why": "Have to expresses obligation.",
          "options": null,
          "kind": "key",
          "level": "B1"
        },
        {
          "id": "adaptive-transform-d-3",
          "prompt": "The film was not as long as the book. (SHORTER) The film _____ the book.",
          "answer": "was shorter than",
          "why": "Comparative expresses the same relation.",
          "options": null,
          "kind": "key",
          "level": "B1"
        },
        {
          "id": "adaptive-transform-d-4",
          "prompt": "I want to learn to paint. (LIKE) I _____ to paint.",
          "answer": "would like to learn",
          "why": "Would like to learn expresses the same wish.",
          "options": null,
          "kind": "key",
          "level": "B1"
        },
        {
          "id": "adaptive-transform-d-5",
          "prompt": "Someone cleaned the room yesterday. (WAS) The room _____ yesterday.",
          "answer": "was cleaned by someone",
          "why": "The passive preserves the action and unspecified agent.",
          "options": null,
          "kind": "key",
          "level": "B1"
        }
      ]
    }
  ]
}
};
