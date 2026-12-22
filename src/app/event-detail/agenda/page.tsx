// 'use client';

// import { Download } from 'lucide-react';
// import { useState } from 'react';

// const agendaHighlights = [
//   'Keynote',
//   'Partner Session',
//   'Power Panel',
//   'Workshop',
//   'Recognition',
//   'Break',
// ] as const;

// type AgendaCategory = (typeof agendaHighlights)[number];

// type AgendaItem = {
//   time: string;
//   title: string;
//   description?: string;
// };

// const agendaData: Record<AgendaCategory, AgendaItem[]> = {
//   Keynote: [
//     {
//       time: '2:00 PM - 2:15 PM',
//       title: 'Welcome Note',
//       description: 'Anoop Mathur, Founder, CORE Media',
//     },
//     {
//       time: '2:45 PM - 3:15 PM',
//       title: 'Guest Keynote - AI and the Future of Work',
//       description: 'Saurabh Mukherjea, Author',
//     },
//   ],

//   'Partner Session': [
//     {
//       time: '2:15 PM - 2:30 PM',
//       title:
//         'From Data Chaos to Cognitive Scale: Building the Intelligent Fabric for Enterprise AI',
//       description:
//         'Kunal Mathuria, Head of Sales, Data Analytics & ML Services, Google Cloud India',
//     },
//     {
//       time: '2:30 PM - 2:45 PM',
//       title: 'Google Cloud Demo Session',
//       description: 'Omkar Sawant, Customer Engineer, Data Analytics, Google Cloud India',
//     },
//     {
//       time: '3:15 PM - 3:30 PM',
//       title: 'Experience the Future of Enterprise Connectivity: Built for AI Era',
//       description: 'Lalit Chowdhary, Group Chief Technology & Innovation Officer, Lightstorm',
//     },
//     {
//       time: '3:30 PM - 3:45 PM',
//       title: 'Scaling Hybrid AI: Building the Intelligent Enterprise Across Cloud & Data Center',
//       description: 'Divya Kumar Ramesh Jotwani, Senior Pre-Sales Solution Architect, Lenovo',
//     },
//     {
//       time: '4:00 PM - 4:15 PM',
//       title: 'Rubrik Agent Cloud – Unleash Agents, Not Risk',
//       description: 'Uday Chaddha, Sr. Sales Engineer, Rubrik',
//     },
//     {
//       time: '4:55 PM - 5:15 PM',
//       title: 'Rittal Edge & AI Ready Data Center Solutions',
//       description: 'Vinay HP, Director – IT Business, Rittal India',
//     },
//     {
//       time: '5:35 PM - 5:55 PM',
//       title: 'AI in Enterprise - Simplify, Streamline and Succeed',
//       description: 'Rohan Padhi, Partner, KPMG',
//     },
//   ],

//   // 'Power Panel': [
//   //   {
//   //     time: '3:45 PM - 4:00 PM',
//   //     title: 'Power Panel: Building AI-Ready Enterprise Infrastructure',
//   //     description:
//   //       'Enterprise technology leaders discuss scalable infrastructure, cloud strategy and AI adoption.',
//   //   },
//   //   {
//   //     time: '5:15 PM - 5:35 PM',
//   //     title: 'Power Panel: The Future of Data Centers, Cloud and AI',
//   //     description:
//   //       'Industry leaders share perspectives on intelligent operations, sustainability and innovation.',
//   //   },
//   // ],

//   'Power Panel': [
//     {
//       time: '3:45 PM - 4:00 PM',
//       title: 'Quick-Fire Chat - Data to Decisions: Intelligence in the Age of AI',
//       description:
//         'Ramesh Narayanaswamy, Group President - Digital and Data Intelligence, Hinduja Group | Moderator: Anoop Mathur, Founder, CORE Media',
//     },
//     {
//       time: '4:15 PM - 4:30 PM',
//       title: 'Quick-Fire Chat - The Unified Platform Experience with Hybrid Cloud',
//       description:
//         'Mayank Chaturvedi, Director - Hybrid Cloud Solutions, Hewlett Packard Enterprise, India | Moderator: Anoop Mathur, Founder, CORE Media',
//     },
//     {
//       time: '4:45 PM - 4:55 PM',
//       title: 'Quick-Fire Chat - The Intersection: AI-Powered FinOps and Intelligent Infrastructure',
//       description: 'Pavan Agrawal, CTO, Yes Bank | Moderator: Anoop Mathur, Founder, CORE Media',
//     },
//     {
//       time: '5:15 PM - 5:35 PM',
//       title: 'Power Panel - From Pilot to Platform: Industrializing Enterprise AI',
//       description:
//         'Udit Pahwa, CIO, BlueStar | Rupesh Mehta, Senior Vice President Information Technology, Tata AIA Life Insurance | Ananth Subramanian, Sr. EVP & Head IT, Kotak Mahindra AMC | Session Chair: Rahul Chopra, Sr. Director & Head of Digital & Innovation CoE, PNB MetLife India Insurance',
//     },
//   ],

//   Workshop: [
//     {
//       time: '11:00 AM - 11:30 AM',
//       title: 'Workshop: Enterprise AI Best Practices',
//       description: 'Dr. Nitin Paranjape, Productivity Maverick',
//     },
//     {
//       time: '11:30 AM - 12:00 PM',
//       title: 'Workshop: Notion of Architectural Thinking in the AI and Cloud Era',
//       description:
//         'Prof. Pradeep Pendse, Professor Dean General Mgmt & CTO, Prin. L.N. Welingkar Institute of Management Development and Research',
//     },
//     {
//       time: '12:00 PM - 1:00 PM',
//       title: 'Workshop: AI Risk, Compliance, and Governance',
//       description: 'Vikas Gadre, Consultant & Visiting Faculty, NMIMS',
//     },
//   ],

//   Recognition: [
//     {
//       time: '6:55 PM - 7:40 PM',
//       title: 'LeaderNext 2026 Recognitions',
//     },
//   ],

//   Break: [
//     {
//       time: '10:00 AM - 11:00 AM',
//       title: 'Registration & Walkthrough Experience Zone',
//     },
//     {
//       time: '1:00 PM - 2:00 PM',
//       title: 'Networking Lunch',
//     },
//     {
//       time: '4:30 PM - 4:45 PM',
//       title: 'Coffee Break',
//     },
//     {
//       time: '5:55 PM - 6:55 PM',
//       title: 'Walkthrough Experience Zone',
//     },
//   ],
// };

// export default function EventAgendaPage() {
//   // const [activeHighlight, setActiveHighlight] = useState<AgendaCategory>('Keynote');

//   // const activeAgendaItems = agendaData[activeHighlight];

//   const [activeHighlight, setActiveHighlight] = useState<AgendaCategory | 'All'>('All');

//   const activeAgendaItems =
//     activeHighlight === 'All'
//       ? agendaHighlights.flatMap((category) =>
//           agendaData[category].map((item) => ({
//             ...item,
//             category,
//           })),
//         )
//       : agendaData[activeHighlight].map((item) => ({
//           ...item,
//           category: activeHighlight,
//         }));

//   return (
//     <main className="agenda-page">
//       <section className="agenda-section">
//         <div className="agenda-container">
//           <div className="agenda-brand-row">
//             <div className="agenda-event-information">
//               <p className="agenda-event-name">Data Center, Cloud & AI World</p>
//               <p className="agenda-event-date">May 15, 2026 • ITC Maratha, Mumbai</p>
//             </div>
//           </div>

//           <div className="agenda-heading">
//             <span className="agenda-heading-label">Event Schedule</span>

//             <h1>Agenda</h1>

//             <div className="agenda-heading-line" />
//           </div>

//           <div className="agenda-mobile-download">
//             <a
//               href="/DCCAI_Agenda.pdf"
//               download="DCCAI_Agenda.pdf"
//               className="agenda-download-button"
//             >
//               <Download size={16} strokeWidth={2.4} />
//               Download PDF
//             </a>
//           </div>

//           <div className="agenda-layout">
//             <aside className="agenda-sidebar">
//               <div className="agenda-sidebar-card">
//                 {/* <span className="agenda-sidebar-title">Highlights</span> */}

//                 <div className="agenda-sidebar-heading">
//                   <span className="agenda-sidebar-title">Highlights</span>

//                   <button
//                     type="button"
//                     className={`agenda-all-button ${activeHighlight === 'All' ? 'active' : ''}`}
//                     onClick={() => setActiveHighlight('All')}
//                   >
//                     All
//                   </button>
//                 </div>

//                 {/* {agendaHighlights.map((highlight, index) => (
//                   <button
//                     key={highlight}
//                     type="button"
//                     className={`agenda-sidebar-item ${
//                       activeHighlight === highlight ? 'active' : ''
//                     }`}
//                     onClick={() => setActiveHighlight(highlight)}
//                   >
//                     <span className="agenda-sidebar-number">
//                       {String(index + 1).padStart(2, '0')}
//                     </span>

//                     <span>{highlight}</span>
//                   </button>
//                 ))} */}

//                 {agendaHighlights.map((highlight, index) => (
//                   <button
//                     key={highlight}
//                     type="button"
//                     className={`agenda-sidebar-item ${
//                       activeHighlight === highlight ? 'active' : ''
//                     }`}
//                     onClick={() => setActiveHighlight(highlight)}
//                   >
//                     <span className="agenda-sidebar-number">
//                       {String(index + 1).padStart(2, '0')}
//                     </span>

//                     <span>{highlight}</span>
//                   </button>
//                 ))}
//               </div>
//             </aside>

//             <div className="agenda-content">
//               <div className="agenda-content-top">
//                 <a
//                   href="/DCCAI_Agenda.pdf"
//                   download="DCCAI_Agenda.pdf"
//                   className="agenda-download-button"
//                 >
//                   <Download size={16} strokeWidth={2.4} />
//                   Download PDF
//                 </a>
//               </div>

//               <div className="agenda-table-wrapper">
//                 <div className="agenda-table">
//                   <div className="agenda-table-header">
//                     <div className="agenda-table-time-column">Timing</div>

//                     <div className="agenda-table-details-column">Agenda</div>
//                   </div>

//                   <div className="agenda-table-body">
//                     {activeAgendaItems.map((item) => (
//                       <article
//                         // key={`${activeHighlight}-${item.time}-${item.title}`}
//                         key={`${item.category}-${item.time}-${item.title}`}
//                         className="agenda-table-row"
//                       >
//                         <div className="agenda-time">
//                           <span>{item.time}</span>
//                         </div>

//                         <div className="agenda-details">
//                           {/* <span className="agenda-item-type">{activeHighlight}</span> */}
//                           <span className="agenda-item-type">{item.category}</span>

//                           <h2>{item.title}</h2>

//                           {item.description && <p>{item.description}</p>}
//                         </div>
//                       </article>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="agenda-mobile-list">
//                 {activeAgendaItems.map((item) => (
//                   <article
//                     key={`mobile-${activeHighlight}-${item.time}-${item.title}`}
//                     className="agenda-mobile-card"
//                   >
//                     <div className="agenda-mobile-time">{item.time}</div>

//                     <div className="agenda-mobile-content">
//                       {/* <span>{activeHighlight}</span> */}
//                       <span>{item.category}</span>
//                       <h2>{item.title}</h2>

//                       {item.description && <p>{item.description}</p>}
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// 'use client';

// import { Download } from 'lucide-react';
// import { useEffect, useState } from 'react';
// import { fetchWebsitePageBySlug } from '@/services/pages.service';

// const agendaHighlights = [
//   'Keynote',
//   'Partner Session',
//   'Power Panel',
//   'Workshop',
//   'Recognition',
//   'Break',
// ] as const;

// type AgendaCategory = (typeof agendaHighlights)[number];

// type AgendaItem = {
//   time: string;
//   title: string;
//   description?: string;
// };

// type AgendaTestimonial = {
//   author?: string;
//   role?: string;
//   quote?: string;
//   avatar?: string;
// };

// type AgendaSection = {
//   type?: string;
//   data?: {
//     testimonials?: AgendaTestimonial[];
//   };
// };

// type AgendaPageData = {
//   sections?: AgendaSection[];
//   content?: {
//     blocks?: AgendaSection[];
//   };
// };

// type AgendaResponse = {
//   success?: boolean;
//   data?: AgendaPageData;
// };

// type PdfTextItem = {
//   str?: string;
//   transform?: number[];
// };

// const emptyAgenda = (): Record<AgendaCategory, AgendaItem[]> => ({
//   Keynote: [],
//   'Partner Session': [],
//   'Power Panel': [],
//   Workshop: [],
//   Recognition: [],
//   Break: [],
// });

// function normalizePdfUrl(value: string): string {
//   const trimmed = value.trim();

//   const markdownMatch = trimmed.match(
//     /\]\((https?:\/\/[^)]+)\)/i,
//   );

//   const url = markdownMatch?.[1] ?? trimmed;
//   const parsedUrl = new URL(url);

//   if (parsedUrl.protocol !== 'https:') {
//     throw new Error('Invalid PDF URL');
//   }

//   return parsedUrl.href;
// }

// function getAgendaCategory(text: string): AgendaCategory {
//   const value = text.toLowerCase();

//   if (/workshop|hands-on session|masterclass/.test(value)) {
//     return 'Workshop';
//   }

//   if (
//     /power panel|panel discussion|quick-fire|quick fire|fireside chat/.test(
//       value,
//     )
//   ) {
//     return 'Power Panel';
//   }

//   if (/recognition|award ceremony|awards|leadernext/.test(value)) {
//     return 'Recognition';
//   }

//   if (
//     /registration|networking lunch|lunch break|coffee break|tea break|refreshment|walkthrough experience zone/.test(
//       value,
//     )
//   ) {
//     return 'Break';
//   }

//   if (
//     /keynote|welcome note|welcome address|inaugural address/.test(value)
//   ) {
//     return 'Keynote';
//   }

//   return 'Partner Session';
// }

// function parseAgendaText(
//   pdfText: string,
// ): Record<AgendaCategory, AgendaItem[]> {
//   const agenda = emptyAgenda();

//   const timeToken = String.raw`\d{1,2}\s*[:.]?\s*\d{2}\s*(?:AM|PM)`;
//   const timeRegex = new RegExp(
//     String.raw`\b${timeToken}\s*(?:-|–|—|to)\s*${timeToken}\b`,
//     'gi',
//   );
//   const categoryRegex =
//     /\b(KEYNOTE|PART[NM]ER\s+SESSION|POWER\s+PANEL|WORKSHOP|RECOGNITION|BREAK)\b/g;

//   const matches = [...pdfText.matchAll(timeRegex)];

//   matches.forEach((match, index) => {
//     if (match.index === undefined) return;

//     const start = match.index + match[0].length;
//     const nextMatch = matches[index + 1];

//     const end =
//       nextMatch?.index !== undefined
//         ? nextMatch.index
//         : pdfText.length;

//     const content = pdfText.slice(start, end).trim();
//     const categoryMarkers = [...content.matchAll(categoryRegex)];
//     const segments: {
//       text: string;
//       category?: AgendaCategory;
//     }[] = [];
//     let segmentStart = 0;
//     let segmentCategory: AgendaCategory | undefined;

//     for (const marker of categoryMarkers) {
//       if (marker.index === undefined) continue;

//       const segmentText = content.slice(segmentStart, marker.index).trim();
//       if (segmentText) {
//         segments.push({
//           text: segmentText,
//           category: segmentCategory,
//         });
//       }

//       const normalizedMarker = marker[0].replace(/\s+/g, ' ').toUpperCase();
//       segmentCategory =
//         normalizedMarker === 'KEYNOTE'
//           ? 'Keynote'
//           : normalizedMarker.startsWith('PART')
//             ? 'Partner Session'
//             : normalizedMarker === 'POWER PANEL'
//               ? 'Power Panel'
//               : normalizedMarker === 'WORKSHOP'
//                 ? 'Workshop'
//                 : normalizedMarker === 'RECOGNITION'
//                   ? 'Recognition'
//                   : 'Break';
//       segmentStart = marker.index + marker[0].length;
//     }

//     const finalSegment = content.slice(segmentStart).trim();
//     if (finalSegment) {
//       segments.push({
//         text: finalSegment,
//         category: segmentCategory,
//       });
//     }

//     let timeAssigned = false;

//     for (const segment of segments) {
//       const lines = segment.text
//         .split('\n')
//         .map((line) => line.replace(/\s+/g, ' ').trim())
//         .filter(Boolean);

//       const title = lines[0]?.replace(/^[-–—:]+\s*/, '');
//       if (!title) continue;

//       const description = lines
//         .slice(1)
//         .join(' ')
//         .replace(/\s+/g, ' ')
//         .trim();

//       const category =
//         segment.category ??
//         getAgendaCategory(`${title} ${description}`);

//       const time = timeAssigned
//         ? ''
//         : match[0]
//             .replace(
//               /(\d{1,2})\s*[:.]?\s*(\d{2})\s*(AM|PM)/gi,
//               '$1:$2 $3',
//             )
//             .replace(/\s*(?:-|–|—|to)\s*/gi, ' - ')
//             .replace(/\s+/g, ' ')
//             .trim();

//       agenda[category].push({
//         time,
//         title,
//         description: description || undefined,
//       });
//       timeAssigned = true;
//     }
//   });

//   return agenda;
// }

// async function extractPdfText(pdfUrl: string): Promise<string> {
//   const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');

//   console.log('PDF.js version:', pdfjs.version);

//   // Load the worker from the current Next.js application.
//   pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//     '/pdf.worker.min.mjs',
//     window.location.origin,
//   ).toString();

//   console.log(
//     'PDF.js worker URL:',
//     pdfjs.GlobalWorkerOptions.workerSrc,
//   );

//   // Load the PDF through the Next.js same-origin proxy.
//   const proxyUrl = `/api/agenda-pdf?url=${encodeURIComponent(pdfUrl)}`;

//   console.log('Loading agenda PDF through proxy:', proxyUrl);

//   const loadingTask = pdfjs.getDocument({
//     url: proxyUrl,
//     withCredentials: false,
//   });

//   let ocrWorker: import('tesseract.js').Worker | undefined;

//   try {
//     const pdf = await loadingTask.promise;

//     console.log('Agenda PDF loaded. Total pages:', pdf.numPages);

//     let completeText = '';

//     for (
//       let pageNumber = 1;
//       pageNumber <= pdf.numPages;
//       pageNumber++
//     ) {
//       const page = await pdf.getPage(pageNumber);

//       try {
//         const textContent = await page.getTextContent();

//         const lines = new Map<
//           number,
//           { x: number; text: string }[]
//         >();

//         for (const rawItem of textContent.items) {
//           const item = rawItem as PdfTextItem;

//           if (
//             typeof item.str !== 'string' ||
//             !item.str.trim() ||
//             !item.transform ||
//             item.transform.length < 6
//           ) {
//             continue;
//           }

//           const x = item.transform[4];
//           const y = item.transform[5];

//           if (
//             typeof x !== 'number' ||
//             typeof y !== 'number' ||
//             !Number.isFinite(x) ||
//             !Number.isFinite(y)
//           ) {
//             continue;
//           }

//           const lineKey = Math.round(y * 2) / 2;

//           if (!lines.has(lineKey)) {
//             lines.set(lineKey, []);
//           }

//           lines.get(lineKey)?.push({
//             x,
//             text: item.str,
//           });
//         }

//         const pageLines = [...lines.entries()]
//           .sort((a, b) => b[0] - a[0])
//           .map(([, items]) =>
//             items
//               .sort((a, b) => a.x - b.x)
//               .map((item) => item.text)
//               .join(' ')
//               .replace(/\s+/g, ' ')
//               .trim(),
//           )
//           .filter(Boolean);

//         const pageText = pageLines.join('\n').trim();

//         console.log(
//           `Agenda PDF page ${pageNumber}:`,
//           pageText.length,
//           'characters extracted',
//         );

//         if (pageText.length >= 80) {
//           completeText += `${pageText}\n`;
//           continue;
//         }

//         // Use OCR when the page contains very little selectable text.
//         console.log(`Starting OCR for page ${pageNumber}`);

//         const { createWorker } = await import('tesseract.js');

//         ocrWorker ??= await createWorker('eng');

//         const canvas = document.createElement('canvas');
//         const viewport = page.getViewport({ scale: 3 });

//         canvas.width = Math.ceil(viewport.width);
//         canvas.height = Math.ceil(viewport.height);

//         try {
//           await page.render({
//             canvas,
//             viewport,
//           }).promise;

//           const result = await ocrWorker.recognize(canvas);
//           const ocrText = result.data.text.trim();

//           console.log(
//             `OCR page ${pageNumber}:`,
//             ocrText.length,
//             'characters extracted',
//           );

//           completeText +=
//             [pageText, ocrText].filter(Boolean).join('\n') + '\n';
//         } finally {
//           canvas.width = 0;
//           canvas.height = 0;
//         }
//       } finally {
//         page.cleanup();
//       }
//     }

//     console.log('Complete extracted agenda text:', completeText);

//     return completeText;
//   } finally {
//     await ocrWorker?.terminate();
//     await loadingTask.destroy();
//   }
// }

// export default function EventAgendaPage() {
//   const [pdfUrl, setPdfUrl] = useState('');
//   const [loading, setLoading] = useState(true);

//   const [agendaData, setAgendaData] =
//     useState<Record<AgendaCategory, AgendaItem[]>>(
//       emptyAgenda,
//     );

//   const [activeHighlight, setActiveHighlight] =
//     useState<AgendaCategory | 'All'>('All');

//   const [errorMessage, setErrorMessage] = useState('');

//   useEffect(() => {
//     let isMounted = true;

//     const fetchAgendaPdf = async () => {
//       try {
//         setLoading(true);
//         setErrorMessage('');
//         setAgendaData(emptyAgenda());

//         const response = (await fetchWebsitePageBySlug(
//           'event-agenda',
//         )) as AgendaResponse;

//         if (!response?.success || !response?.data) {
//           throw new Error('Unable to fetch agenda API data');
//         }

//         const page = response.data;

//         const sections = [
//           ...(Array.isArray(page.sections) ? page.sections : []),
//           ...(Array.isArray(page.content?.blocks)
//             ? page.content.blocks
//             : []),
//         ];

//         const testimonialSection = sections.find((section) =>
//           section.type?.toLowerCase().includes('testimonial'),
//         );

//         const testimonials =
//           testimonialSection?.data?.testimonials ?? [];

//         const agendaPdf = testimonials.find(
//           (testimonial) =>
//             typeof testimonial.author === 'string' &&
//             /\.pdf(?:[?#)]|$)/i.test(
//               testimonial.author.trim(),
//             ),
//         );

//         if (!agendaPdf?.author) {
//           throw new Error('Agenda PDF not found in API response');
//         }

//         const originalPdfUrl = normalizePdfUrl(agendaPdf.author);

//         console.log('Agenda PDF URL:', originalPdfUrl);

//         if (isMounted) {
//           setPdfUrl(originalPdfUrl);
//         }

//         const extractedText = await extractPdfText(originalPdfUrl);

//         if (!extractedText.trim()) {
//           throw new Error(
//             'No readable text found in the uploaded PDF',
//           );
//         }

//         const parsedAgenda = parseAgendaText(extractedText);

//         const totalItems = Object.values(parsedAgenda).reduce(
//           (total, items) => total + items.length,
//           0,
//         );

//         console.log('Parsed agenda:', parsedAgenda);
//         console.log('Total agenda sessions:', totalItems);

//         if (totalItems === 0) {
//           throw new Error(
//             'PDF loaded successfully, but no agenda time slots were detected. Please check the PDF time format.',
//           );
//         }

//         if (isMounted) {
//           setAgendaData(parsedAgenda);
//         }
//       } catch (error) {
//         console.error('Error loading agenda:', error);

//         if (isMounted) {
//           setErrorMessage(
//             error instanceof Error
//               ? error.message
//               : 'Unable to load agenda PDF',
//           );
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchAgendaPdf();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   const activeAgendaItems =
//     activeHighlight === 'All'
//       ? agendaHighlights.flatMap((category) =>
//           agendaData[category].map((item) => ({
//             ...item,
//             category,
//           })),
//         )
//       : agendaData[activeHighlight].map((item) => ({
//           ...item,
//           category: activeHighlight,
//         }));

//   return (
//     <main className="agenda-page">
//       <section className="agenda-section">
//         <div className="agenda-container">
//           <div className="agenda-brand-row">
//             <div className="agenda-event-information">
//               <p className="agenda-event-name">
//                 Data Center, Cloud & AI World
//               </p>

//               <p className="agenda-event-date">
//                 May 15, 2026 • ITC Maratha, Mumbai
//               </p>
//             </div>
//           </div>

//           <div className="agenda-heading">
//             <span className="agenda-heading-label">
//               Event Schedule
//             </span>

//             <h1>Agenda</h1>

//             <div className="agenda-heading-line" />
//           </div>

//           {/* Mobile Download */}
//           <div className="agenda-mobile-download">
//             {pdfUrl && (
//               <a
//                 href={pdfUrl}
//                 download="DCCAI_Agenda.pdf"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="agenda-download-button"
//               >
//                 <Download size={16} strokeWidth={2.4} />
//                 Download PDF
//               </a>
//             )}
//           </div>

//           <div className="agenda-layout">
//             {/* Sidebar */}
//             <aside className="agenda-sidebar">
//               <div className="agenda-sidebar-card">
//                 <div className="agenda-sidebar-heading">
//                   <span className="agenda-sidebar-title">
//                     Highlights
//                   </span>

//                   <button
//                     type="button"
//                     className={`agenda-all-button ${
//                       activeHighlight === 'All' ? 'active' : ''
//                     }`}
//                     onClick={() => setActiveHighlight('All')}
//                   >
//                     All
//                   </button>
//                 </div>

//                 {agendaHighlights.map((highlight, index) => (
//                   <button
//                     key={highlight}
//                     type="button"
//                     className={`agenda-sidebar-item ${
//                       activeHighlight === highlight ? 'active' : ''
//                     }`}
//                     onClick={() => setActiveHighlight(highlight)}
//                   >
//                     <span className="agenda-sidebar-number">
//                       {String(index + 1).padStart(2, '0')}
//                     </span>

//                     <span>{highlight}</span>
//                   </button>
//                 ))}
//               </div>
//             </aside>

//             {/* Agenda Content */}
//             <div className="agenda-content">
//               <div className="agenda-content-top">
//                 {pdfUrl && (
//                   <a
//                     href={pdfUrl}
//                     download="DCCAI_Agenda.pdf"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="agenda-download-button"
//                   >
//                     <Download size={16} strokeWidth={2.4} />
//                     Download PDF
//                   </a>
//                 )}
//               </div>

//               <div className="agenda-table-wrapper">
//                 <div className="agenda-table">
//                   <div className="agenda-table-header">
//                     <div className="agenda-table-time-column">
//                       Timing
//                     </div>

//                     <div className="agenda-table-details-column">
//                       Agenda
//                     </div>
//                   </div>

//                   <div className="agenda-table-body">
//                     {loading ? (
//                       <article className="agenda-table-row">
//                         <div className="agenda-details">
//                           <h2>Loading Agenda...</h2>
//                           <p>
//                             Extracting agenda details from PDF.
//                           </p>
//                         </div>
//                       </article>
//                     ) : activeAgendaItems.length > 0 ? (
//                       activeAgendaItems.map((item, index) => (
//                         <article
//                           key={`${item.category}-${item.time}-${index}`}
//                           className="agenda-table-row"
//                         >
//                           <div className="agenda-time">
//                             <span>{item.time}</span>
//                           </div>

//                           <div className="agenda-details">
//                             <span className="agenda-item-type">
//                               {item.category}
//                             </span>

//                             <h2>{item.title}</h2>

//                             {item.description && (
//                               <p>{item.description}</p>
//                             )}
//                           </div>
//                         </article>
//                       ))
//                     ) : (
//                       <article className="agenda-table-row">
//                         <div className="agenda-details">
//                           <h2>
//                             {errorMessage
//                               ? 'Agenda Currently Unavailable'
//                               : activeHighlight === 'All'
//                                 ? 'Agenda Currently Unavailable'
//                                 : `No ${activeHighlight} Sessions Found`}
//                           </h2>

//                           <p>
//                             {errorMessage ||
//                               'No matching agenda information was found in the uploaded PDF.'}
//                           </p>
//                         </div>
//                       </article>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Mobile Agenda */}
//               <div className="agenda-mobile-list">
//                 {loading ? (
//                   <article className="agenda-mobile-card">
//                     <div className="agenda-mobile-content">
//                       <h2>Loading Agenda...</h2>
//                     </div>
//                   </article>
//                 ) : activeAgendaItems.length > 0 ? (
//                   activeAgendaItems.map((item, index) => (
//                     <article
//                       key={`mobile-${item.category}-${item.time}-${index}`}
//                       className="agenda-mobile-card"
//                     >
//                       <div className="agenda-mobile-time">
//                         {item.time}
//                       </div>

//                       <div className="agenda-mobile-content">
//                         <span>{item.category}</span>

//                         <h2>{item.title}</h2>

//                         {item.description && (
//                           <p>{item.description}</p>
//                         )}
//                       </div>
//                     </article>
//                   ))
//                 ) : (
//                   <article className="agenda-mobile-card">
//                     <div className="agenda-mobile-content">
//                       <h2>Agenda Currently Unavailable</h2>

//                       <p>
//                         {errorMessage ||
//                           'No matching agenda information was found.'}
//                       </p>
//                     </div>
//                   </article>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

'use client';

import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchWebsitePageBySlug } from '@/services/pages.service';

const agendaHighlights = [
  'Keynote',
  'Partner Session',
  'Power Panel',
  'Workshop',
  'Recognition',
  'Break',
] as const;

type AgendaCategory = (typeof agendaHighlights)[number];

type AgendaItem = {
  time: string;
  title: string;
  description?: string;
};

type AgendaTestimonial = {
  author?: string;
  role?: string;
  quote?: string;
  avatar?: string;
};

type AgendaSection = {
  type?: string;
  data?: {
    testimonials?: AgendaTestimonial[];
  };
};

type AgendaPageData = {
  sections?: AgendaSection[];
  content?: {
    blocks?: AgendaSection[];
  };
};

type AgendaResponse = {
  success?: boolean;
  data?: AgendaPageData;
};

function getAgendaTestimonials(page: AgendaPageData): AgendaTestimonial[] {
  const sections = [
    ...(Array.isArray(page.sections) ? page.sections : []),
    ...(Array.isArray(page.content?.blocks) ? page.content.blocks : []),
  ];

  const testimonialSection = sections.find((section) =>
    section.type?.toLowerCase().includes('testimonial'),
  );

  return testimonialSection?.data?.testimonials ?? [];
}

type PdfTextItem = {
  str?: string;
  transform?: number[];
};

const emptyAgenda = (): Record<AgendaCategory, AgendaItem[]> => ({
  Keynote: [],
  'Partner Session': [],
  'Power Panel': [],
  Workshop: [],
  Recognition: [],
  Break: [],
});

function getAgendaStartTimeValue(time: string): number {
  const match = time.match(/(\d{1,2})\s*[:.]?\s*(\d{2})\s*(AM|PM)/i);
  if (!match) return Number.MAX_SAFE_INTEGER;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3]?.toUpperCase() ?? '';

  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

function sortAgendaItems<T extends AgendaItem>(items: T[]): T[] {
  return [...items].sort((first, second) => {
    const timeDifference =
      getAgendaStartTimeValue(first.time) - getAgendaStartTimeValue(second.time);
    return timeDifference !== 0 ? timeDifference : first.title.localeCompare(second.title);
  });
}

function normalizePdfUrl(value: string): string {
  const trimmed = value.trim();

  const markdownMatch = trimmed.match(/\]\((https?:\/\/[^)]+)\)/i);

  const url = markdownMatch?.[1] ?? trimmed;
  const parsedUrl = new URL(url);

  if (parsedUrl.protocol !== 'https:') {
    throw new Error('Invalid PDF URL');
  }

  return parsedUrl.href;
}

/* Correct common PDF/OCR extraction errors */
function normalizeAgendaText(text: string): string {
  return text
    .replace(/\b12\s*:\s*00\s*FM\b/gi, '12:00 PM')
    .replace(/\bAl\b/g, 'AI')
    .replace(/\bL\.M\.\s*Welingkar\b/gi, 'L.N. Welingkar')
    .replace(/\bInsfitute\b/gi, 'Institute')
    .replace(/\s+/g, ' ')
    .trim();
}

/* Clean workshop titles without changing other categories */
function normalizeAgendaTitle(title: string, category: AgendaCategory): string {
  let cleanedTitle = normalizeAgendaText(title);

  if (category === 'Workshop') {
    // Remove OCR noise appearing before the actual workshop heading.
    const workshopMatch = cleanedTitle.match(/\bWorkshop\s*:\s*(.+)$/i);

    if (workshopMatch?.[1]) {
      cleanedTitle = `Workshop: ${workshopMatch[1].trim()}`;
    }

    cleanedTitle = cleanedTitle
      .replace(/\bEnterprise\s+Al\b/gi, 'Enterprise AI')
      .replace(/\bthe\s+Al\s+and\b/gi, 'the AI and')
      .trim();
  }

  return cleanedTitle;
}

function getAgendaCategory(text: string): AgendaCategory {
  const value = text.toLowerCase();

  if (/workshop|hands-on session|masterclass/.test(value)) {
    return 'Workshop';
  }

  if (/power panel|panel discussion|quick-fire|quick fire|fireside chat/.test(value)) {
    return 'Power Panel';
  }

  if (/recognition|award ceremony|awards|leadernext/.test(value)) {
    return 'Recognition';
  }

  if (
    /registration|networking lunch|lunch break|coffee break|tea break|refreshment|walkthrough experience zone/.test(
      value,
    )
  ) {
    return 'Break';
  }

  if (/keynote|welcome note|welcome address|inaugural address/.test(value)) {
    return 'Keynote';
  }

  return 'Partner Session';
}

function parseAgendaText(pdfText: string): Record<AgendaCategory, AgendaItem[]> {
  const agenda = emptyAgenda();

  // Normalize known PDF extraction errors before parsing time slots.
  const normalizedPdfText = pdfText.replace(/\b12\s*:\s*00\s*FM\b/gi, '12:00 PM');

  const timeToken = String.raw`\d{1,2}\s*[:.]?\s*\d{2}\s*(?:AM|PM)`;

  const timeRegex = new RegExp(String.raw`\b${timeToken}\s*(?:-|–|—|to)\s*${timeToken}\b`, 'gi');

  const categoryRegex =
    /\b(KEYNOTE|PART[NM]ER\s+SESSION|POWER\s+PANEL|WORKSHOP|RECOGNITION|BREAK)\b/g;

  const matches = [...normalizedPdfText.matchAll(timeRegex)];

  matches.forEach((match, index) => {
    if (match.index === undefined) return;

    const start = match.index + match[0].length;
    const nextMatch = matches[index + 1];

    const end = nextMatch?.index !== undefined ? nextMatch.index : normalizedPdfText.length;

    const content = normalizedPdfText.slice(start, end).trim();

    const categoryMarkers = [...content.matchAll(categoryRegex)];

    const segments: {
      text: string;
      category?: AgendaCategory;
    }[] = [];

    let segmentStart = 0;
    let segmentCategory: AgendaCategory | undefined;

    for (const marker of categoryMarkers) {
      if (marker.index === undefined) continue;

      const segmentText = content.slice(segmentStart, marker.index).trim();

      if (segmentText) {
        segments.push({
          text: segmentText,
          category: segmentCategory,
        });
      }

      const normalizedMarker = marker[0].replace(/\s+/g, ' ').toUpperCase();

      segmentCategory =
        normalizedMarker === 'KEYNOTE'
          ? 'Keynote'
          : normalizedMarker.startsWith('PART')
            ? 'Partner Session'
            : normalizedMarker === 'POWER PANEL'
              ? 'Power Panel'
              : normalizedMarker === 'WORKSHOP'
                ? 'Workshop'
                : normalizedMarker === 'RECOGNITION'
                  ? 'Recognition'
                  : 'Break';

      segmentStart = marker.index + marker[0].length;
    }

    const finalSegment = content.slice(segmentStart).trim();

    if (finalSegment) {
      segments.push({
        text: finalSegment,
        category: segmentCategory,
      });
    }

    let timeAssigned = false;

    for (const segment of segments) {
      const lines = segment.text
        .split('\n')
        .map((line) => normalizeAgendaText(line))
        .filter(Boolean);

      let title = lines[0]?.replace(/^[-–—:]+\s*/, '');

      if (!title) continue;

      let description = normalizeAgendaText(lines.slice(1).join(' '));

      if (title && /Building the$/i.test(title)) {
        const fabricTitleMatch = description.match(
          /^Intelligent Fabric for Enterprise AI\b\s*(.*)$/i,
        );
        const fabricSpeaker = fabricTitleMatch?.[1] ?? '';

        if (fabricTitleMatch && /^Kunal\b/i.test(fabricSpeaker)) {
          title = `${title} Intelligent Fabric for Enterprise AI`;
          description = fabricSpeaker;
        }
      }

      if (title && /Experience the future of enterprise connectivity:\s*$/i.test(title)) {
        const aiEraMatch = description.match(/^Built for AI era\b\s*(.*)$/i);
        const aiEraSpeaker = aiEraMatch?.[1] ?? '';

        if (aiEraMatch) {
          title = `${title} Built for AI era`;
          description = aiEraSpeaker;
        }
      }

      if (title && /Scaling Hybrid AI:\s*Building the Intelligent\s*$/i.test(title)) {
        const enterpriseMatch = description.match(
          /^Enterprise Across Cloud & Data Center\b\s*(.*)$/i,
        );
        const enterpriseSpeaker = enterpriseMatch?.[1] ?? '';

        if (enterpriseMatch) {
          title = `${title} Enterprise Across Cloud & Data Center`;
          description = enterpriseSpeaker;
        }
      }

      const category = segment.category ?? getAgendaCategory(`${title} ${description}`);

      // Apply title corrections only to Workshop sessions.
      title = normalizeAgendaTitle(title, category);

      const time = timeAssigned
        ? ''
        : match[0]
            .replace(/(\d{1,2})\s*[:.]?\s*(\d{2})\s*(AM|PM)/gi, '$1:$2 $3')
            .replace(/\s*(?:-|–|—|to)\s*/gi, ' - ')
            .replace(/\s+/g, ' ')
            .trim();

      agenda[category].push({
        time,
        title,
        description: description || undefined,
      });

      timeAssigned = true;
    }
  });

  return agenda;
}

async function extractPdfText(pdfUrl: string): Promise<string> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');

  // console.log('PDF.js version:', pdfjs.version);

  // Load the worker from the current Next.js application.
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    '/pdf.worker.min.mjs',
    window.location.origin,
  ).toString();

  // console.log('PDF.js worker URL:', pdfjs.GlobalWorkerOptions.workerSrc);

  // Load the PDF through the Next.js same-origin proxy.
  const proxyUrl = `/api/agenda-pdf?url=${encodeURIComponent(pdfUrl)}`;

  // console.log('Loading agenda PDF through proxy:', proxyUrl);

  const loadingTask = pdfjs.getDocument({
    url: proxyUrl,
    withCredentials: false,
  });

  let ocrWorker: import('tesseract.js').Worker | undefined;

  try {
    const pdf = await loadingTask.promise;

    // console.log('Agenda PDF loaded. Total pages:', pdf.numPages);

    let completeText = '';

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);

      try {
        const textContent = await page.getTextContent();

        const lines = new Map<number, { x: number; text: string }[]>();

        for (const rawItem of textContent.items) {
          const item = rawItem as PdfTextItem;

          if (
            typeof item.str !== 'string' ||
            !item.str.trim() ||
            !item.transform ||
            item.transform.length < 6
          ) {
            continue;
          }

          const x = item.transform[4];
          const y = item.transform[5];

          if (
            typeof x !== 'number' ||
            typeof y !== 'number' ||
            !Number.isFinite(x) ||
            !Number.isFinite(y)
          ) {
            continue;
          }

          const lineKey = Math.round(y * 2) / 2;

          if (!lines.has(lineKey)) {
            lines.set(lineKey, []);
          }

          lines.get(lineKey)?.push({
            x,
            text: item.str,
          });
        }

        const pageLines = [...lines.entries()]
          .sort((a, b) => b[0] - a[0])
          .map(([, items]) =>
            items
              .sort((a, b) => a.x - b.x)
              .map((item) => item.text)
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim(),
          )
          .filter(Boolean);

        const pageText = pageLines.join('\n').trim();

        // console.log(`Agenda PDF page ${pageNumber}:`, pageText.length, 'characters extracted');

        if (pageText.length >= 80) {
          completeText += `${pageText}\n`;
          continue;
        }

        // Use OCR when the page contains very little selectable text.
        // console.log(`Starting OCR for page ${pageNumber}`);

        const { createWorker } = await import('tesseract.js');

        ocrWorker ??= await createWorker('eng');

        const canvas = document.createElement('canvas');
        const viewport = page.getViewport({ scale: 3 });

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        try {
          await page.render({
            canvas,
            viewport,
          }).promise;

          const result = await ocrWorker.recognize(canvas);
          const ocrText = result.data.text.trim();

          // console.log(`OCR page ${pageNumber}:`, ocrText.length, 'characters extracted');

          completeText += [pageText, ocrText].filter(Boolean).join('\n') + '\n';
        } finally {
          canvas.width = 0;
          canvas.height = 0;
        }
      } finally {
        page.cleanup();
      }
    }

    // console.log('Complete extracted agenda text:', completeText);

    return completeText;
  } finally {
    await ocrWorker?.terminate();
    await loadingTask.destroy();
  }
}

export default function EventAgendaPage() {
  const [pdfUrl, setPdfUrl] = useState('');
  const [loading, setLoading] = useState(true);

  const [agendaData, setAgendaData] = useState<Record<AgendaCategory, AgendaItem[]>>(emptyAgenda);

  const [activeHighlight, setActiveHighlight] = useState<AgendaCategory | 'All'>('All');

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchAgendaPdf = async () => {
      try {
        const cachedAgenda = window.sessionStorage.getItem('event-agenda-data');
        if (cachedAgenda) {
          try {
            const parsedCache = JSON.parse(cachedAgenda) as Record<AgendaCategory, AgendaItem[]>;
            if (isMounted) {
              setAgendaData(parsedCache);
              setLoading(false);
            }
          } catch {
            window.sessionStorage.removeItem('event-agenda-data');
          }
        }

        if (!cachedAgenda) setLoading(true);
        setErrorMessage('');
        if (!cachedAgenda) setAgendaData(emptyAgenda());

        const loadCmsCategories = async (): Promise<Record<AgendaCategory, AgendaItem[]>> => {
          const cmsAgenda = emptyAgenda();
          const categorySlugs: Record<AgendaCategory, string> = {
            Keynote: 'agenda-keynote',
            'Partner Session': 'agenda-partner-session',
            'Power Panel': 'agenda-power-panel',
            Workshop: 'agenda-workshop',
            Recognition: 'agenda-recognition',
            Break: 'agenda-break',
          };

          await Promise.all(
            agendaHighlights.map(async (category) => {
              try {
                const response = (await fetchWebsitePageBySlug(
                  categorySlugs[category],
                )) as AgendaResponse;

                if (!response?.success || !response.data) return;

                const items = getAgendaTestimonials(response.data)
                  .filter(
                    (testimonial) =>
                      typeof testimonial.author === 'string' &&
                      typeof testimonial.role === 'string',
                  )
                  .map((testimonial) => ({
                    time: testimonial.author?.trim() ?? '',
                    title: testimonial.role?.trim() ?? '',
                    description: testimonial.quote?.trim() || undefined,
                  }));

                if (items.length > 0) cmsAgenda[category] = items;
              } catch {
                // Keep other category data when one CMS page is unavailable.
              }
            }),
          );

          return cmsAgenda;
        };

        const response = (await fetchWebsitePageBySlug('event-agenda')) as AgendaResponse;

        if (!response?.success || !response?.data) {
          const cmsAgenda = await loadCmsCategories();
          if (isMounted) setAgendaData(cmsAgenda);
          return;
        }

        const page = response.data;

        const sections = [
          ...(Array.isArray(page.sections) ? page.sections : []),
          ...(Array.isArray(page.content?.blocks) ? page.content.blocks : []),
        ];

        const testimonialSection = sections.find((section) =>
          section.type?.toLowerCase().includes('testimonial'),
        );

        const testimonials = testimonialSection?.data?.testimonials ?? [];

        const agendaPdf = testimonials.find(
          (testimonial) =>
            typeof testimonial.author === 'string' &&
            /\.pdf(?:[?#)]|$)/i.test(testimonial.author.trim()),
        );

        if (!agendaPdf?.author) {
          const cmsAgenda = await loadCmsCategories();
          if (isMounted) setAgendaData(cmsAgenda);
          return;
        }

        const originalPdfUrl = normalizePdfUrl(agendaPdf.author);

        // console.log('Agenda PDF URL:', originalPdfUrl);

        if (isMounted) {
          setPdfUrl(originalPdfUrl);
        }

        const earlyCmsAgenda = await loadCmsCategories();
        if (isMounted) {
          setAgendaData(earlyCmsAgenda);
          setLoading(false);
          window.sessionStorage.setItem('event-agenda-data', JSON.stringify(earlyCmsAgenda));
        }

        const extractedText = await extractPdfText(originalPdfUrl);

        if (!extractedText.trim()) {
          throw new Error('No readable text found in the uploaded PDF');
        }

        const parsedAgenda = parseAgendaText(extractedText);

        const totalItems = Object.values(parsedAgenda).reduce(
          (total, items) => total + items.length,
          0,
        );

        // console.log('Parsed agenda:', parsedAgenda);
        // console.log('Total agenda sessions:', totalItems);

        // Debug Workshop category separately.
        // console.log('Parsed Workshop sessions:', parsedAgenda.Workshop);

        if (totalItems === 0) {
          throw new Error(
            'PDF loaded successfully, but no agenda time slots were detected. Please check the PDF time format.',
          );
        }

        try {
          const keynoteResponse = (await fetchWebsitePageBySlug(
            'agenda-keynote',
          )) as AgendaResponse;

          if (keynoteResponse?.success && keynoteResponse.data) {
            const keynoteItems = getAgendaTestimonials(keynoteResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            parsedAgenda.Keynote = keynoteItems;
          }
        } catch {
          // Keep PDF keynote data when the keynote CMS page is unavailable.
        }

        try {
          const partnerSessionResponse = (await fetchWebsitePageBySlug(
            'agenda-partner-session',
          )) as AgendaResponse;

          if (partnerSessionResponse?.success && partnerSessionResponse.data) {
            const partnerSessionItems = getAgendaTestimonials(partnerSessionResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            parsedAgenda['Partner Session'] = partnerSessionItems;
          }
        } catch {
          // Keep PDF partner-session data when the partner-session CMS page is unavailable.
        }

        try {
          const powerPanelResponse = (await fetchWebsitePageBySlug(
            'agenda-power-panel',
          )) as AgendaResponse;

          if (powerPanelResponse?.success && powerPanelResponse.data) {
            const powerPanelItems = getAgendaTestimonials(powerPanelResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            parsedAgenda['Power Panel'] = powerPanelItems;
          }
        } catch {
          // Keep PDF power-panel data when the power-panel CMS page is unavailable.
        }

        try {
          const workshopResponse = (await fetchWebsitePageBySlug(
            'agenda-workshop',
          )) as AgendaResponse;

          if (workshopResponse?.success && workshopResponse.data) {
            const workshopItems = getAgendaTestimonials(workshopResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            if (workshopItems.length > 0) {
              parsedAgenda.Workshop = workshopItems;
            }
          }
        } catch {
          // Keep PDF workshop data when the workshop CMS page is unavailable.
        }

        try {
          const recognitionResponse = (await fetchWebsitePageBySlug(
            'agenda-recognition',
          )) as AgendaResponse;

          if (recognitionResponse?.success && recognitionResponse.data) {
            const recognitionItems = getAgendaTestimonials(recognitionResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            if (recognitionItems.length > 0) {
              parsedAgenda.Recognition = recognitionItems;
            }
          }
        } catch {
          // Keep PDF recognition data when the recognition CMS page is unavailable.
        }

        try {
          const breakResponse = (await fetchWebsitePageBySlug('agenda-break')) as AgendaResponse;

          if (breakResponse?.success && breakResponse.data) {
            const breakItems = getAgendaTestimonials(breakResponse.data)
              .filter(
                (testimonial) =>
                  typeof testimonial.author === 'string' && typeof testimonial.role === 'string',
              )
              .map((testimonial) => ({
                time: testimonial.author?.trim() ?? '',
                title: testimonial.role?.trim() ?? '',
                description: testimonial.quote?.trim() || undefined,
              }));

            if (breakItems.length > 0) {
              parsedAgenda.Break = breakItems;
            }
          }
        } catch {
          // Keep PDF break data when the break CMS page is unavailable.
        }

        const cmsAgenda = await loadCmsCategories();

        agendaHighlights.forEach((category) => {
          if (cmsAgenda[category].length > 0) {
            parsedAgenda[category] = cmsAgenda[category];
          }
        });

        if (isMounted) {
          setAgendaData(parsedAgenda);
          setLoading(false);
          window.sessionStorage.setItem('event-agenda-data', JSON.stringify(parsedAgenda));
        }
      } catch {
        setErrorMessage('');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAgendaPdf();

    return () => {
      isMounted = false;
    };
  }, []);

  const activeAgendaItems =
    activeHighlight === 'All'
      ? sortAgendaItems(
          agendaHighlights.flatMap((category) =>
            agendaData[category].map((item) => ({
              ...item,
              category,
            })),
          ),
        )
      : sortAgendaItems(
          agendaData[activeHighlight].map((item) => ({
            ...item,
            category: activeHighlight,
          })),
        );

  if (loading) {
    return (
      <main className="agenda-page" role="status" aria-live="polite">
        <section className="agenda-loading-section" aria-label="Loading agenda">
          <div className="agenda-loading-card" />
          <div className="agenda-loading-card" />
          <div className="agenda-loading-card" />
        </section>
      </main>
    );
  }

  return (
    <main className="agenda-page">
      <section className="agenda-section">
        <div className="agenda-container">
          <div className="agenda-brand-row">
            <div className="agenda-event-information">
              <p className="agenda-event-name">Data Center, Cloud & AI World</p>

              <p className="agenda-event-date">May 15, 2026 • ITC Maratha, Mumbai</p>
            </div>
          </div>

          <div className="agenda-heading">
            <span className="agenda-heading-label">Event Schedule</span>

            <h1>Agenda</h1>

            <div className="agenda-heading-line" />
          </div>

          {/* Mobile Download */}
          <div className="agenda-mobile-download">
            {pdfUrl && (
              <a
                href={pdfUrl}
                download="DCCAI_Agenda.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="agenda-download-button"
              >
                <Download size={16} strokeWidth={2.4} />
                Download PDF
              </a>
            )}
          </div>

          <div className="agenda-layout">
            {/* Sidebar */}
            <aside className="agenda-sidebar">
              <div className="agenda-sidebar-card">
                <div className="agenda-sidebar-heading">
                  <span className="agenda-sidebar-title">Highlights</span>

                  <button
                    type="button"
                    className={`agenda-all-button ${activeHighlight === 'All' ? 'active' : ''}`}
                    onClick={() => setActiveHighlight('All')}
                  >
                    All
                  </button>
                </div>

                {agendaHighlights.map((highlight, index) => (
                  <button
                    key={highlight}
                    type="button"
                    className={`agenda-sidebar-item ${
                      activeHighlight === highlight ? 'active' : ''
                    }`}
                    onClick={() => setActiveHighlight(highlight)}
                  >
                    <span className="agenda-sidebar-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span>{highlight}</span>
                  </button>
                ))}
              </div>
            </aside>

            {/* Agenda Content */}
            <div className="agenda-content">
              <div className="agenda-content-top">
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    download="DCCAI_Agenda.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="agenda-download-button"
                  >
                    <Download size={16} strokeWidth={2.4} />
                    Download PDF
                  </a>
                )}
              </div>

              <div className="agenda-table-wrapper">
                <div className="agenda-table">
                  <div className="agenda-table-header">
                    <div className="agenda-table-time-column">Timing</div>

                    <div className="agenda-table-details-column">Agenda</div>
                  </div>

                  <div className="agenda-table-body">
                    {activeAgendaItems.length > 0 ? (
                      activeAgendaItems.map((item, index) => (
                        <article
                          key={`${item.category}-${item.time}-${index}`}
                          className="agenda-table-row"
                        >
                          <div className="agenda-time">
                            <span>{item.time}</span>
                          </div>

                          <div className="agenda-details">
                            <h2>{item.title}</h2>

                            {item.description && <p>{item.description}</p>}
                          </div>
                        </article>
                      ))
                    ) : (
                      <article className="agenda-table-row">
                        <div className="agenda-details">
                          <h2>
                            {errorMessage
                              ? 'Agenda Currently Unavailable'
                              : activeHighlight === 'All'
                                ? 'Agenda Currently Unavailable'
                                : `No ${activeHighlight} Sessions Found`}
                          </h2>

                          <p>
                            {errorMessage ||
                              'No matching agenda information was found in the uploaded PDF.'}
                          </p>
                        </div>
                      </article>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Agenda */}
              <div className="agenda-mobile-list">
                {activeAgendaItems.length > 0 ? (
                  activeAgendaItems.map((item, index) => (
                    <article
                      key={`mobile-${item.category}-${item.time}-${index}`}
                      className="agenda-mobile-card"
                    >
                      <div className="agenda-mobile-time">{item.time}</div>

                      <div className="agenda-mobile-content">
                        <h2>{item.title}</h2>

                        {item.description && <p>{item.description}</p>}
                      </div>
                    </article>
                  ))
                ) : (
                  <article className="agenda-mobile-card">
                    <div className="agenda-mobile-content">
                      <h2>Agenda Currently Unavailable</h2>

                      <p>{errorMessage || 'No matching agenda information was found.'}</p>
                    </div>
                  </article>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
