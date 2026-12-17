// 'use client';

// import Image from 'next/image';
// import { ArrowUpRight } from 'lucide-react';
// import { useEffect, useRef, useState } from 'react';
// import { submitWebsiteContact } from '@/services/contacts.service';
// import NominationSelect from '@/components/NominationSelect';

// const SERVICE_OPTIONS = [
//   'Business Strategy',
//   'Customer Experience',
//   'CIO Events & Conferences',
//   'Brand Recognition',
//   'Video Content',
// ];

// const SERVICE_SELECT_OPTIONS = SERVICE_OPTIONS.map((option) => ({
//   label: option,
//   value: option,
// }));

// const TURNSTILE_SCRIPT_SRC =
//   'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// declare global {
//   interface Window {
//     turnstile?: {
//       render: (
//         element: HTMLElement,
//         options: {
//           sitekey: string;
//           theme?: 'light' | 'dark' | 'auto';
//           size?: 'normal' | 'compact' | 'flexible' | 'invisible';
//           callback?: (token: string) => void;
//           'expired-callback'?: () => void;
//           'error-callback'?: (errorCode?: string) => void;
//           'timeout-callback'?: () => void;
//         },
//       ) => string;

//       reset: (widgetId?: string) => void;

//       remove: (widgetId?: string) => void;
//     };
//   }
// }

// type CaptchaStatus = 'loading' | 'ready' | 'verified' | 'error';

// export default function ContactSection() {
//   /* =========================================================
//      FORM STATE
//   ========================================================= */

//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [service, setService] = useState('');
//   const [message, setMessage] = useState('');

//   /* =========================================================
//      CLOUDFLARE TURNSTILE STATE
//   ========================================================= */

//   const [captchaToken, setCaptchaToken] = useState('');

//   const [captchaStatus, setCaptchaStatus] = useState<CaptchaStatus>('loading');

//   const turnstileContainerRef = useRef<HTMLDivElement | null>(null);

//   const turnstileWidgetIdRef = useRef<string | null>(null);

//   const domainErrorNotifiedRef = useRef(false);

//   /* =========================================================
//      UI STATE
//   ========================================================= */

//   const [popupMessage, setPopupMessage] = useState<string | null>(null);

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   /* =========================================================
//      CLOUDFLARE SITE KEY
//   ========================================================= */

//   const turnstileSiteKey = process.env.NEXT_PUBLIC_SITEKEY?.trim() || '';

//   /* =========================================================
//      FORM COMPLETION CHECK
//   ========================================================= */

//   const isFormComplete =
//     fullName.trim().length > 0 &&
//     email.trim().length > 0 &&
//     phone.trim().length > 0 &&
//     service.trim().length > 0 &&
//     message.trim().length > 0;

//   /* =========================================================
//      LOAD CLOUDFLARE TURNSTILE
//   ========================================================= */

//   useEffect(() => {
//     if (!turnstileSiteKey) {
//       setCaptchaStatus('error');

//       setPopupMessage('CAPTCHA configuration is missing. Please try again later.');

//       return;
//     }

//     let cancelled = false;

//     const initializeTurnstile = () => {
//       if (cancelled) {
//         return;
//       }

//       if (!window.turnstile) {
//         setCaptchaStatus('error');

//         setPopupMessage('Unable to load CAPTCHA verification. Please try again later.');

//         return;
//       }

//       if (!turnstileContainerRef.current) {
//         setCaptchaStatus('error');

//         return;
//       }

//       /*
//        * Prevent duplicate Turnstile widgets.
//        */
//       if (turnstileWidgetIdRef.current) {
//         return;
//       }

//       try {
//         const widgetId = window.turnstile.render(turnstileContainerRef.current, {
//           /*
//            * PUBLIC CLOUDFLARE SITE KEY
//            */
//           sitekey: turnstileSiteKey,

//           size: 'normal',

//           theme: 'light',

//           /*
//            * Cloudflare verification successful.
//            */
//           callback: (token: string) => {
//             if (cancelled) {
//               return;
//             }

//             setCaptchaToken(token);

//             setCaptchaStatus('verified');

//             /*
//              * Clear old CAPTCHA-related messages.
//              */
//             setPopupMessage(null);
//           },

//           /*
//            * Token expired.
//            */
//           'expired-callback': () => {
//             if (cancelled) {
//               return;
//             }

//             setCaptchaToken('');

//             setCaptchaStatus('ready');

//             setPopupMessage('CAPTCHA verification expired. Please verify again.');
//           },

//           /*
//            * Turnstile error.
//            */
//           'error-callback': (errorCode) => {
//             if (cancelled) {
//               return;
//             }

//             setCaptchaToken('');

//             setCaptchaStatus('error');

//             if (errorCode === '110200') {
//               if (domainErrorNotifiedRef.current) {
//                 return;
//               }

//               domainErrorNotifiedRef.current = true;
//               setPopupMessage(
//                 'We’re unable to verify your submission right now. Please try again later.',
//               );
//             } else {
//               setPopupMessage('CAPTCHA verification failed. Please try again.');
//             }
//           },

//           /*
//            * Verification timeout.
//            */
//           'timeout-callback': () => {
//             if (cancelled) {
//               return;
//             }

//             setCaptchaToken('');

//             setCaptchaStatus('ready');

//             setPopupMessage('CAPTCHA verification timed out. Please try again.');
//           },
//         });

//         if (cancelled) {
//           try {
//             window.turnstile.remove(widgetId);
//           } catch {
//             // Ignore cleanup error.
//           }

//           return;
//         }

//         turnstileWidgetIdRef.current = widgetId;

//         setCaptchaStatus('ready');
//       } catch {
//         setCaptchaStatus('error');

//         setPopupMessage('Unable to load CAPTCHA. Please try again later.');
//       }
//     };

//     /*
//      * Check whether Turnstile script already exists.
//      */
//     const existingScript = document.querySelector('script[data-cloudflare-turnstile="true"]');

//     if (existingScript) {
//       if (window.turnstile) {
//         initializeTurnstile();
//       } else {
//         existingScript.addEventListener('load', initializeTurnstile);
//       }

//       return () => {
//         cancelled = true;

//         existingScript.removeEventListener('load', initializeTurnstile);
//       };
//     }

//     /*
//      * Create Cloudflare Turnstile script.
//      */
//     const script = document.createElement('script');

//     script.src = TURNSTILE_SCRIPT_SRC;

//     script.async = true;

//     script.defer = true;

//     script.setAttribute('data-cloudflare-turnstile', 'true');

//     script.addEventListener('load', initializeTurnstile);

//     script.addEventListener('error', () => {
//       if (cancelled) {
//         return;
//       }

//       setCaptchaStatus('error');

//       setPopupMessage('Unable to connect to CAPTCHA service. Please try again later.');
//     });

//     document.head.appendChild(script);

//     return () => {
//       cancelled = true;

//       script.removeEventListener('load', initializeTurnstile);
//     };
//   }, [turnstileSiteKey]);

//   /* =========================================================
//      CLEANUP TURNSTILE
//   ========================================================= */

//   useEffect(() => {
//     return () => {
//       if (window.turnstile && turnstileWidgetIdRef.current) {
//         try {
//           window.turnstile.remove(turnstileWidgetIdRef.current);
//         } catch {
//           // Ignore cleanup error.
//         }
//       }

//       turnstileWidgetIdRef.current = null;
//     };
//   }, []);

//   /* =========================================================
//      POPUP AUTO CLOSE
//   ========================================================= */

//   useEffect(() => {
//     if (!popupMessage) {
//       return;
//     }

//     const timer = window.setTimeout(() => {
//       setPopupMessage(null);
//     }, 3000);

//     return () => {
//       window.clearTimeout(timer);
//     };
//   }, [popupMessage]);

//   /* =========================================================
//      REFRESH / RESET TURNSTILE

//      IMPORTANT:
//      This function intentionally does NOT clear popupMessage.

//      This means:

//      setPopupMessage('Thank you!');
//      resetTurnstile();

//      will keep the success message visible.
//   ========================================================= */

//   function resetTurnstile() {
//     /*
//      * Remove current token.
//      */
//     setCaptchaToken('');

//     /*
//      * Reset status.
//      */
//     setCaptchaStatus('loading');

//     /*
//      * IMPORTANT:
//      * Do NOT call setPopupMessage(null) here.
//      */

//     if (window.turnstile && turnstileWidgetIdRef.current) {
//       try {
//         window.turnstile.reset(turnstileWidgetIdRef.current);
//         setCaptchaStatus('ready');
//       } catch {
//         setCaptchaStatus('error');
//         setPopupMessage('Unable to refresh CAPTCHA. Please try again.');
//       }
//     } else {
//       setCaptchaStatus('error');
//       setPopupMessage('CAPTCHA is not available. Please refresh the page.');
//     }
//   }

//   /* =========================================================
//      FORM SUBMIT
//   ========================================================= */

//   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     const trimmedName = fullName.trim();

//     const trimmedEmail = email.trim();

//     const trimmedPhone = phone.trim();

//     const trimmedService = service.trim();

//     const trimmedMessage = message.trim();

//     /* =======================================================
//        FORM VALIDATION
//     ======================================================= */

//     if (!trimmedName) {
//       setPopupMessage('Please enter your full name.');

//       return;
//     }

//     if (!trimmedEmail) {
//       setPopupMessage('Please enter your email address.');

//       return;
//     }

//     if (!trimmedPhone) {
//       setPopupMessage('Please enter your phone number.');

//       return;
//     }

//     if (!trimmedService) {
//       setPopupMessage('Please select a service.');

//       return;
//     }

//     if (!trimmedMessage) {
//       setPopupMessage('Please enter your message.');

//       return;
//     }

//     /* =======================================================
//        CLOUDFLARE TURNSTILE VALIDATION
//     ======================================================= */

//     if (!captchaToken) {
//       setPopupMessage('Please complete the CAPTCHA verification.');

//       return;
//     }

//     /* =======================================================
//        SUBMIT
//     ======================================================= */

//     setIsSubmitting(true);

//     setPopupMessage(null);

//     try {
//       /*
//        * Send contact form data together with
//        * the real Cloudflare Turnstile token.
//        */
//       await submitWebsiteContact({
//         fullName: trimmedName,
//         email: trimmedEmail,
//         phone: trimmedPhone,
//         service: trimmedService,
//         message: trimmedMessage,
//         captchaToken,
//       });

//       /* =====================================================
//          SUCCESS
//       ===================================================== */

//       setPopupMessage('Thank you! Your message has been received.');

//       /* =====================================================
//          CLEAR FORM
//       ===================================================== */

//       setFullName('');

//       setEmail('');

//       setPhone('');

//       setService('');

//       setMessage('');

//       /* =====================================================
//          RESET CAPTCHA

//          resetTurnstile() intentionally does not clear
//          popupMessage, so the success message remains.
//       ===================================================== */

//       resetTurnstile();
//     } catch (error) {
//       /*
//        * Show API/backend error.
//        */
//       setPopupMessage(error instanceof Error ? error.message : 'Failed to send your message.');

//       /*
//        * Turnstile tokens are single-use.
//        *
//        * Always create a fresh token after a failed
//        * submission.
//        *
//        * resetTurnstile() does not clear the error message.
//        */
//       resetTurnstile();
//     } finally {
//       setIsSubmitting(false);
//     }
//   }

//   /* =========================================================
//      RENDER
//   ========================================================= */

//   return (
//     <section className="contact-section" id="contact-section">
//       <div className="contact-container">
//         {/* ===================================================
//             LEFT SIDE - MAP
//         ==================================================== */}

//         <div className="contact-map-area">
//           <div className="contact-map">
//             <Image
//               src="/assets/map3.png"
//               alt="Global Map"
//               width={700}
//               height={500}
//               className="contact-map-img"
//               priority
//             />

//             {/* INDIA */}

//             <span className="map-dot dot-1" aria-hidden="true" />

//             <span className="map-label label-1">India</span>

//             {/* DUBAI */}

//             <span className="map-dot dot-2" aria-hidden="true" />

//             <span className="map-label label-2">Dubai</span>

//             {/* SINGAPORE */}

//             <span className="map-dot dot-3" aria-hidden="true" />

//             <span className="map-label label-3">Singapore</span>
//           </div>
//         </div>

//         {/* ===================================================
//             RIGHT SIDE - CONTACT FORM
//         ==================================================== */}

//         <div className="contact-form-area">
//           <div className="contact-header-row">
//             <div className="contact-badge">⬢ GET IN TOUCH</div>

//             {popupMessage && (
//               <div className="contact-popup" role="alert" aria-live="assertive">
//                 <span className="contact-popup-dot" aria-hidden="true" />

//                 <p>{popupMessage}</p>

//                 <button
//                   type="button"
//                   onClick={() => setPopupMessage(null)}
//                   aria-label="Close message"
//                 >
//                   ×
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* =================================================
//               FORM
//           ================================================== */}

//           <form className="contact-form" onSubmit={handleSubmit}>
//             {/* =================================================
//                 INPUT GRID
//             ================================================== */}

//             <div className="contact-grid">
//               {/* FULL NAME */}

//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name *"
//                 value={fullName}
//                 required
//                 pattern="^[A-Za-z\s]+$"
//                 title="Only alphabets are allowed"
//                 autoComplete="name"
//                 onInput={(event) => {
//                   event.currentTarget.value = event.currentTarget.value.replace(/[^A-Za-z\s]/g, '');
//                 }}
//                 onChange={(event) => setFullName(event.target.value)}
//               />

//               {/* EMAIL */}

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address *"
//                 value={email}
//                 required
//                 pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
//                 title="Enter a valid email address"
//                 autoComplete="email"
//                 onChange={(event) => setEmail(event.target.value)}
//               />

//               {/* PHONE */}

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Phone Number *"
//                 value={phone}
//                 required
//                 maxLength={10}
//                 pattern="[0-9]{10}"
//                 title="Enter a valid 10-digit phone number"
//                 autoComplete="tel"
//                 onInput={(event) => {
//                   event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, '');
//                 }}
//                 onChange={(event) => setPhone(event.target.value)}
//               />

//               {/* SERVICE */}

//               <NominationSelect
//                 id="contact-service"
//                 ariaLabel="Select a service"
//                 value={service}
//                 options={SERVICE_SELECT_OPTIONS}
//                 placeholder="Select a Service *"
//                 required
//                 onChange={setService}
//               />
//             </div>

//             {/* =================================================
//                 MESSAGE
//             ================================================== */}

//             <textarea
//               name="message"
//               rows={6}
//               placeholder="Your Message *"
//               required
//               value={message}
//               onChange={(event) => setMessage(event.target.value)}
//             />

//             <div className="contact-captcha">
//               <div ref={turnstileContainerRef} className="turnstile-widget" />
//               {captchaStatus === 'loading' ? (
//                 <p className="captcha-status-message" role="status">
//                   Loading CAPTCHA...
//                 </p>
//               ) : null}
//               {captchaStatus === 'error' ? (
//                 <p className="captcha-status-message captcha-status-error" role="alert">
//                   CAPTCHA verification is unavailable. Please try again later.
//                 </p>
//               ) : null}
//             </div>

//             {/* =================================================
//                 SUBMIT BUTTON
//             ================================================== */}

//             <button
//               type="submit"
//               className="contact-btn"
//               disabled={isSubmitting || !isFormComplete || !captchaToken}
//             >
//               <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>

//               <span className="contact-btn-icon">
//                 <ArrowUpRight size={18} />
//               </span>
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import Image from 'next/image';
import { ArrowUpRight, Check, RefreshCw, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { submitWebsiteContact } from '@/services/contacts.service';
import NominationSelect from '@/components/NominationSelect';

const SERVICE_OPTIONS = [
  'Business Strategy',
  'Customer Experience',
  'CIO Events & Conferences',
  'Brand Recognition',
  'Video Content',
];

const SERVICE_SELECT_OPTIONS = SERVICE_OPTIONS.map((option) => ({
  label: option,
  value: option,
}));

const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type CaptchaStatus = 'loading' | 'ready' | 'verifying' | 'verified' | 'error';

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'compact' | 'flexible' | 'invisible';
          execution?: 'render' | 'execute';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: (errorCode?: string) => void;
          'timeout-callback'?: () => void;
        },
      ) => string;
      execute: (widgetId?: string) => void;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

export default function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaStatus, setCaptchaStatus] = useState<CaptchaStatus>('loading');
  const [isRefreshingCaptcha, setIsRefreshingCaptcha] = useState(false);

  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const captchaAttemptRef = useRef(false);
  const domainErrorNotifiedRef = useRef(false);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_SITEKEY?.trim() || '';

  const isFormComplete =
    fullName.trim().length > 0 &&
    email.trim().length > 0 &&
    phone.trim().length > 0 &&
    service.trim().length > 0 &&
    message.trim().length > 0;

  /* =========================================================
     LOAD CLOUDFLARE TURNSTILE
  ========================================================= */

  useEffect(() => {
    if (!turnstileSiteKey) {
      setCaptchaStatus('error');
      setPopupMessage('CAPTCHA configuration is missing. Please try again later.');
      return;
    }

    let cancelled = false;

    const initializeTurnstile = () => {
      if (cancelled) return;

      if (!window.turnstile || !turnstileContainerRef.current) {
        setCaptchaStatus('error');
        return;
      }

      if (turnstileWidgetIdRef.current) return;

      try {
        const widgetId = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: turnstileSiteKey,
          size: 'invisible',
          execution: 'execute',
          theme: 'light',

          callback: (token: string) => {
            if (cancelled) return;

            if (!captchaAttemptRef.current) {
              setCaptchaToken('');
              setCaptchaStatus('ready');
              return;
            }

            captchaAttemptRef.current = false;
            setCaptchaToken(token);
            setCaptchaStatus('verified');
            setIsRefreshingCaptcha(false);
            setPopupMessage(null);
          },

          'expired-callback': () => {
            if (cancelled) return;

            captchaAttemptRef.current = false;
            setCaptchaToken('');
            setCaptchaStatus('ready');
            setIsRefreshingCaptcha(false);
            setPopupMessage('CAPTCHA verification expired. Please verify again.');
          },

          'error-callback': (errorCode) => {
            if (cancelled) return;

            captchaAttemptRef.current = false;
            setCaptchaToken('');
            setCaptchaStatus('error');
            setIsRefreshingCaptcha(false);

            if (errorCode === '110200') {
              if (domainErrorNotifiedRef.current) return;

              domainErrorNotifiedRef.current = true;

              setPopupMessage(
                'We’re unable to verify your submission right now. Please try again later.',
              );
            } else {
              setPopupMessage('CAPTCHA verification failed. Please try again.');
            }
          },

          'timeout-callback': () => {
            if (cancelled) return;

            captchaAttemptRef.current = false;
            setCaptchaToken('');
            setCaptchaStatus('ready');
            setIsRefreshingCaptcha(false);
            setPopupMessage('CAPTCHA verification timed out. Please try again.');
          },
        });

        if (cancelled) {
          window.turnstile.remove(widgetId);
          return;
        }

        turnstileWidgetIdRef.current = widgetId;
        setCaptchaStatus('ready');
      } catch {
        setCaptchaStatus('error');
        setPopupMessage('Unable to load CAPTCHA. Please try again later.');
      }
    };

    const existingScript = document.querySelector('script[data-cloudflare-turnstile="true"]');

    if (existingScript) {
      if (window.turnstile) {
        initializeTurnstile();
      } else {
        existingScript.addEventListener('load', initializeTurnstile);
      }

      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', initializeTurnstile);
      };
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.setAttribute('data-cloudflare-turnstile', 'true');

    script.addEventListener('load', initializeTurnstile);

    script.addEventListener('error', () => {
      if (cancelled) return;

      setCaptchaStatus('error');
      setPopupMessage('Unable to connect to CAPTCHA service. Please try again later.');
    });

    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', initializeTurnstile);
    };
  }, [turnstileSiteKey]);

  /* =========================================================
     CLEANUP
  ========================================================= */

  useEffect(() => {
    return () => {
      if (window.turnstile && turnstileWidgetIdRef.current) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // Ignore cleanup error.
        }
      }

      turnstileWidgetIdRef.current = null;
    };
  }, []);

  /* =========================================================
     POPUP AUTO CLOSE
  ========================================================= */

  useEffect(() => {
    if (!popupMessage) return;

    const timer = window.setTimeout(() => {
      setPopupMessage(null);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [popupMessage]);

  /* =========================================================
     START CAPTCHA
  ========================================================= */

  function startCaptchaVerification() {
    if (isSubmitting || !isFormComplete) {
      if (!isFormComplete) {
        setPopupMessage('Complete all fields above first.');
      }
      return;
    }

    if (captchaStatus === 'verified' || captchaStatus === 'verifying') return;

    if (!window.turnstile || !turnstileWidgetIdRef.current) {
      setCaptchaStatus('error');
      setPopupMessage('CAPTCHA is not ready. Please refresh the page and try again.');
      return;
    }

    try {
      captchaAttemptRef.current = true;
      setCaptchaStatus('verifying');
      setPopupMessage(null);

      window.turnstile.execute(turnstileWidgetIdRef.current);
    } catch {
      captchaAttemptRef.current = false;
      setCaptchaStatus('error');
      setPopupMessage('CAPTCHA verification failed. Please try again.');
    }
  }

  /* =========================================================
     RESET CAPTCHA
  ========================================================= */

  function resetTurnstile() {
    captchaAttemptRef.current = false;

    setCaptchaToken('');
    setCaptchaStatus('loading');
    setIsRefreshingCaptcha(true);

    if (window.turnstile && turnstileWidgetIdRef.current) {
      try {
        window.turnstile.reset(turnstileWidgetIdRef.current);

        window.setTimeout(() => {
          setCaptchaStatus('ready');
          setIsRefreshingCaptcha(false);
        }, 250);
      } catch {
        setCaptchaStatus('error');
        setIsRefreshingCaptcha(false);
        setPopupMessage('Unable to refresh CAPTCHA. Please try again.');
      }
    } else {
      setCaptchaStatus('error');
      setIsRefreshingCaptcha(false);
      setPopupMessage('CAPTCHA is not available. Please refresh the page.');
    }
  }

  /* =========================================================
     FORM SUBMIT
  ========================================================= */

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedService = service.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setPopupMessage('Please enter your full name.');
      return;
    }

    if (!trimmedEmail) {
      setPopupMessage('Please enter your email address.');
      return;
    }

    if (!trimmedPhone) {
      setPopupMessage('Please enter your phone number.');
      return;
    }

    if (!trimmedService) {
      setPopupMessage('Please select a service.');
      return;
    }

    if (!trimmedMessage) {
      setPopupMessage('Please enter your message.');
      return;
    }

    if (!captchaToken) {
      setPopupMessage('Please complete the CAPTCHA verification.');
      return;
    }

    setIsSubmitting(true);
    setPopupMessage(null);

    try {
      await submitWebsiteContact({
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        service: trimmedService,
        message: trimmedMessage,
        captchaToken,
      });

      setPopupMessage('Thank you! Your message has been received.');

      setFullName('');
      setEmail('');
      setPhone('');
      setService('');
      setMessage('');

      resetTurnstile();
    } catch (error) {
      setPopupMessage(error instanceof Error ? error.message : 'Failed to send your message.');

      resetTurnstile();
    } finally {
      setIsSubmitting(false);
    }
  }

  /* =========================================================
     RENDER
  ========================================================= */

  const captchaDisabled =
    !isFormComplete ||
    captchaStatus === 'loading' ||
    captchaStatus === 'verifying' ||
    isRefreshingCaptcha ||
    isSubmitting;

  return (
    <section className="contact-section" id="contact-section">
      <div className="contact-container">
        {/* LEFT SIDE - MAP */}

        <div className="contact-map-area">
          <div className="contact-map">
            <Image
              src="/assets/map3.png"
              alt="Global Map"
              width={700}
              height={500}
              className="contact-map-img"
              priority
            />

            <span className="map-dot dot-1" aria-hidden="true" />
            <span className="map-label label-1">India</span>

            <span className="map-dot dot-2" aria-hidden="true" />
            <span className="map-label label-2">Dubai</span>

            <span className="map-dot dot-3" aria-hidden="true" />
            <span className="map-label label-3">Singapore</span>
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}

        <div className="contact-form-area">
          <div className="contact-header-row">
            <div className="contact-badge">⬢ GET IN TOUCH</div>

            {popupMessage && (
              <div className="contact-popup" role="alert" aria-live="assertive">
                <span className="contact-popup-dot" aria-hidden="true" />
                <p>{popupMessage}</p>

                <button
                  type="button"
                  onClick={() => setPopupMessage(null)}
                  aria-label="Close message"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {/* INPUT GRID */}

            <div className="contact-grid">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name *"
                value={fullName}
                required
                pattern="^[A-Za-z\s]+$"
                title="Only alphabets are allowed"
                autoComplete="name"
                onInput={(event) => {
                  event.currentTarget.value = event.currentTarget.value.replace(/[^A-Za-z\s]/g, '');
                }}
                onChange={(event) => setFullName(event.target.value)}
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={email}
                required
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                title="Enter a valid email address"
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={phone}
                required
                maxLength={10}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                autoComplete="tel"
                onInput={(event) => {
                  event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, '');
                }}
                onChange={(event) => setPhone(event.target.value)}
              />

              <NominationSelect
                id="contact-service"
                ariaLabel="Select a service"
                value={service}
                options={SERVICE_SELECT_OPTIONS}
                placeholder="Select a Service *"
                required
                onChange={setService}
              />
            </div>

            {/* MESSAGE */}

            <textarea
              name="message"
              rows={6}
              placeholder="Your Message *"
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />

            {/* CUSTOM CAPTCHA DESIGN */}

            <div className="custom-captcha-wrapper">
              <button
                type="button"
                className={`custom-captcha ${
                  captchaStatus === 'verified' ? 'captcha-verified' : ''
                }`}
                disabled={captchaDisabled || captchaStatus === 'verified'}
                onClick={startCaptchaVerification}
                aria-label="Verify that you are human"
                aria-pressed={captchaStatus === 'verified'}
              >
                <span className="captcha-checkbox">
                  {captchaStatus === 'verified' ? (
                    <Check size={19} strokeWidth={3} />
                  ) : captchaStatus === 'verifying' ||
                    captchaStatus === 'loading' ||
                    isRefreshingCaptcha ? (
                    <span className="captcha-spinner" />
                  ) : null}
                </span>

                <span className="captcha-text">
                  {captchaStatus === 'verified'
                    ? 'Verification successful'
                    : captchaStatus === 'verifying'
                      ? 'Verifying...'
                      : captchaStatus === 'loading' || isRefreshingCaptcha
                        ? 'Loading CAPTCHA...'
                        : captchaStatus === 'error'
                          ? 'Verification unavailable'
                          : 'I am not a robot'}
                </span>

                <span className="captcha-brand">
                  <ShieldCheck size={25} />
                  <small>Privacy - Terms</small>
                </span>
              </button>

              {captchaStatus === 'verified' && (
                <button
                  type="button"
                  className="captcha-refresh"
                  onClick={resetTurnstile}
                  disabled={isSubmitting}
                  aria-label="Refresh CAPTCHA"
                >
                  <RefreshCw size={15} />
                </button>
              )}

              {captchaStatus === 'error' && (
                <button
                  type="button"
                  className="captcha-refresh"
                  onClick={resetTurnstile}
                  disabled={isSubmitting}
                >
                  <RefreshCw size={15} />
                  Retry
                </button>
              )}

              {!isFormComplete && (
                <p className="captcha-hint">Complete all fields to enable verification.</p>
              )}

              <div ref={turnstileContainerRef} className="turnstile-invisible" aria-hidden="true" />
            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="contact-btn"
              disabled={isSubmitting || !isFormComplete || !captchaToken}
            >
              <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>

              <span className="contact-btn-icon">
                <ArrowUpRight size={18} />
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
