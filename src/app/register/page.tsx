// 'use client';

// import { useEffect, useState } from 'react';
// import { getCountries, type Country } from 'react-phone-number-input';
// import en from 'react-phone-number-input/locale/en.json';
// import CountryCodeSelect, { getDialCodeFromCountry } from '@/components/CountryCodeSelect';
// import RegistrationClosedPage from '@/components/RegistrationClosedPage';
// import { submitAttendeeRegistration } from '@/services/attendees.service';
// import {
//   fetchWebsiteEvents,
//   getWebsiteEventTitle,
//   isDccaiEvent,
//   WebsiteEvent,
// } from '@/services/events.service';

// type EventItem = WebsiteEvent;

// const cioCrownInformationOptions = [
//   'Event details',
//   'Registration assistance',
//   'Sponsorship information',
//   'Other',
// ];

// const cioCrownIndustryOptions = [
//   'Banking & Financial Services',
//   'Education',
//   'Government',
//   'Healthcare',
//   'Information Technology',
//   'Manufacturing',
//   'Retail',
//   'Telecommunications',
//   'Other',
// ];

// const cioCrownCountries = getCountries().map((country) => ({
//   code: country,
//   name: (en as Record<string, string>)[country] ?? country,
// }));

// const indiaStates = [
//   'Andhra Pradesh',
//   'Assam',
//   'Bihar',
//   'Chhattisgarh',
//   'Delhi',
//   'Goa',
//   'Gujarat',
//   'Haryana',
//   'Himachal Pradesh',
//   'Jharkhand',
//   'Karnataka',
//   'Kerala',
//   'Madhya Pradesh',
//   'Maharashtra',
//   'Odisha',
//   'Punjab',
//   'Rajasthan',
//   'Tamil Nadu',
//   'Telangana',
//   'Uttar Pradesh',
//   'Uttarakhand',
//   'West Bengal',
// ];

// export default function RegisterPage() {
//   const [events, setEvents] = useState<EventItem[]>([]);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [country, setCountry] = useState<Country>('IN');
//   const [phone, setPhone] = useState('');
//   const [organization, setOrganization] = useState('');
//   const [needMoreInformation, setNeedMoreInformation] = useState('');
//   const [industryVertical, setIndustryVertical] = useState('');
//   const [jobTitle, setJobTitle] = useState('');
//   const [personalEmail, setPersonalEmail] = useState('');
//   const [officialEmail, setOfficialEmail] = useState('');
//   const [registrationCountry, setRegistrationCountry] = useState<Country | ''>('');
//   const [state, setState] = useState('');
//   const [city, setCity] = useState('');
//   const [landlineNumber, setLandlineNumber] = useState('');
//   const [message, setMessage] = useState('');
//   const [sponsorFollowUpConsent, setSponsorFollowUpConsent] = useState(false);
//   const [selectedEvent, setSelectedEvent] = useState<string | ''>('');
//   const [isEventsLoading, setIsEventsLoading] = useState(true);
//   const [popupMessage, setPopupMessage] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const [errors, setErrors] = useState<{
//     name?: string;
//     email?: string;
//     countryCode?: string;
//     phone?: string;
//     organization?: string;
//     selectedEvent?: string;
//     needMoreInformation?: string;
//     industryVertical?: string;
//     jobTitle?: string;
//     personalEmail?: string;
//     officialEmail?: string;
//     registrationCountry?: string;
//     state?: string;
//     city?: string;
//     message?: string;
//     sponsorFollowUpConsent?: string;
//   }>({});

//   // Get the selected event name for the registration heading.
//   const selectedEventName = events.find((event) => {
//     const eventWithFallbackId = event as WebsiteEvent & { _id?: string };

//     const eventId = String(eventWithFallbackId.id ?? eventWithFallbackId._id ?? '');

//     return eventId === selectedEvent;
//   });

//   const selectedEventTitle = selectedEventName ? getWebsiteEventTitle(selectedEventName) : '';
//   const isCioCrownRegistration = `${selectedEventTitle} ${selectedEventName?.slug ?? ''}`
//     .toLowerCase()
//     .replace(/[-_]/g, ' ')
//     .includes('cio crown');

//   // Load events and select the requested event or DCCAI by default.
//   useEffect(() => {
//     let isMounted = true;

//     fetchWebsiteEvents()
//       .then((data: WebsiteEvent[]) => {
//         if (!isMounted) return;

//         const availableEvents = Array.isArray(data) ? data : [];
//         setEvents(availableEvents);

//         // Supports /register?eventId=... and /register?event=...
//         const params = new URLSearchParams(window.location.search);
//         const requestedEventId = params.get('eventId')?.trim() || params.get('event')?.trim() || '';

//         const getEventId = (event: WebsiteEvent): string => {
//           const eventWithFallbackId = event as WebsiteEvent & { _id?: string };
//           return String(eventWithFallbackId.id ?? eventWithFallbackId._id ?? '');
//         };

//         // A specific event from its detail page takes priority.
//         const requestedEvent = requestedEventId
//           ? availableEvents.find((event) => getEventId(event) === requestedEventId)
//           : undefined;

//         // Otherwise, select the DCCAI / DCCAI World event by default.
//         const defaultEvent = availableEvents.find(isDccaiEvent);
//         const eventToSelect = requestedEvent ?? defaultEvent;

//         setSelectedEvent(eventToSelect ? getEventId(eventToSelect) : '');
//       })
//       .catch(() => {
//         if (isMounted) setEvents([]);
//       })
//       .finally(() => {
//         if (isMounted) setIsEventsLoading(false);
//       });

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (!popupMessage) return;

//     const timer = window.setTimeout(() => {
//       setPopupMessage(null);
//     }, 3200);

//     return () => window.clearTimeout(timer);
//   }, [popupMessage]);

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();

//     const nextErrors: typeof errors = {};

//     if (isCioCrownRegistration) {
//       const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//       if (!name.trim()) nextErrors.name = 'Full name is required.';
//       if (!jobTitle.trim()) nextErrors.jobTitle = 'Job title is required.';
//       if (!organization.trim()) nextErrors.organization = 'Company name is required.';
//       if (!needMoreInformation) {
//         nextErrors.needMoreInformation = 'Please select an option.';
//       }
//       if (!industryVertical) nextErrors.industryVertical = 'Please select an industry.';
//       if (!personalEmail.trim()) {
//         nextErrors.personalEmail = 'Personal email is required.';
//       } else if (!emailPattern.test(personalEmail)) {
//         nextErrors.personalEmail = 'Enter a valid personal email.';
//       }
//       if (!officialEmail.trim()) {
//         nextErrors.officialEmail = 'Official email is required.';
//       } else if (!emailPattern.test(officialEmail)) {
//         nextErrors.officialEmail = 'Enter a valid official email.';
//       }
//       if (!registrationCountry) {
//         nextErrors.registrationCountry = 'Please select a country.';
//       }
//       if (!state.trim()) nextErrors.state = 'State is required.';
//       if (!city.trim()) nextErrors.city = 'City is required.';
//       if (!message.trim()) nextErrors.message = 'Message or suggestion is required.';
//       if (!sponsorFollowUpConsent) {
//         nextErrors.sponsorFollowUpConsent = 'Please confirm your consent.';
//       }
//     } else {
//       if (!name.trim()) {
//         nextErrors.name = 'Name is required.';
//       } else if (!/^[A-Za-z\s]+$/.test(name)) {
//         nextErrors.name = 'Only alphabets are allowed.';
//       }

//       if (!email.trim()) {
//         nextErrors.email = 'Email is required.';
//       } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//         nextErrors.email = 'Enter a valid email.';
//       }

//       if (!organization.trim()) {
//         nextErrors.organization = 'Organization is required.';
//       }
//     }

//     const dialCode = getDialCodeFromCountry(country);
//     if (!country || !dialCode) {
//       nextErrors.countryCode = 'Please select a country code.';
//     }

//     const trimmedPhone = phone.trim();

//     if (!trimmedPhone) {
//       nextErrors.phone = 'Phone number is required.';
//     } else if (!/^\d{10}$/.test(trimmedPhone)) {
//       nextErrors.phone = 'Phone number must be exactly 10 digits.';
//     }

//     if (!selectedEvent) {
//       nextErrors.selectedEvent = 'Please select an event.';
//     }

//     setErrors(nextErrors);

//     if (Object.keys(nextErrors).length) {
//       setPopupMessage('Please fix the errors above.');
//       return;
//     }

//     setLoading(true);
//     setPopupMessage(null);

//     try {
//       const response = await submitAttendeeRegistration({
//         eventId: selectedEvent as string,
//         name: name.trim(),
//         email: (isCioCrownRegistration ? officialEmail : email).trim(),
//         phoneNumber: phone.trim(),
//         countryCode: getDialCodeFromCountry(country),
//         organization: organization.trim(),
//         ...(isCioCrownRegistration
//           ? {
//               needMoreInformation,
//               industryVertical,
//               jobTitle: jobTitle.trim(),
//               personalEmail: personalEmail.trim(),
//               officialEmail: officialEmail.trim(),
//               state: state.trim(),
//               city: city.trim(),
//               landlineNumber: landlineNumber.trim(),
//               message: message.trim(),
//             }
//           : {}),
//       });

//       const apiMessage =
//         response && typeof response === 'object' && 'message' in response
//           ? String((response as { message?: string }).message)
//           : '';

//       setPopupMessage(apiMessage || 'Registration successful — thank you!');

//       setName('');
//       setEmail('');
//       setCountry('IN');
//       setPhone('');
//       setOrganization('');
//       setNeedMoreInformation('');
//       setIndustryVertical('');
//       setJobTitle('');
//       setPersonalEmail('');
//       setOfficialEmail('');
//       setRegistrationCountry('');
//       setState('');
//       setCity('');
//       setLandlineNumber('');
//       setMessage('');
//       setSponsorFollowUpConsent(false);
//       if (!isCioCrownRegistration) setSelectedEvent('');
//       setErrors({});
//     } catch (err) {
//       setPopupMessage(err instanceof Error ? err.message : 'Network error. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   }

//   function clearRegistrationError(field: keyof typeof errors) {
//     setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
//   }

//   if (isEventsLoading) {
//     return (
//       <section className="registration-section" aria-label="Loading registration events">
//         <div
//           className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
//           role="status"
//           aria-label="Loading events"
//         />
//       </section>
//     );
//   }

//   if (events.length === 0) {
//     return <RegistrationClosedPage />;
//   }

//   return (
//     <section className="registration-section">
//       <div className="registration-container">
//         <div
//           className={`registration-wrapper ${
//             isCioCrownRegistration ? 'registration-wrapper--cio-crown' : ''
//           }`}
//         >
//           {popupMessage ? (
//             <div className="registration-popup" role="status" aria-live="polite">
//               <span className="registration-popup-dot" aria-hidden="true" />
//               <p>{popupMessage}</p>
//               <button
//                 type="button"
//                 onClick={() => setPopupMessage(null)}
//                 aria-label="Close message"
//               >
//                 ×
//               </button>
//             </div>
//           ) : null}

//           <h2 className="registration-title">
//             {(selectedEventName
//               ? getWebsiteEventTitle(selectedEventName)
//               : 'DCCAI WORLD'
//             ).toUpperCase()}{' '}
//             REGISTRATION
//           </h2>

//           <form
//             onSubmit={handleSubmit}
//             className={`registration-form ${
//               isCioCrownRegistration ? 'registration-form--cio-crown' : ''
//             }`}
//           >
//             {isCioCrownRegistration ? (
//               <>
//                 <label className="registration-label registration-cio-label">
//                   <span>Need More Information *</span>
//                   <select
//                     value={needMoreInformation}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setNeedMoreInformation(e.target.value);
//                       clearRegistrationError('needMoreInformation');
//                     }}
//                   >
//                     <option value="" disabled>
//                       Need More Information
//                     </option>
//                     {cioCrownInformationOptions.map((option) => (
//                       <option key={option} value={option}>
//                         {option}
//                       </option>
//                     ))}
//                   </select>
//                   {errors.needMoreInformation && (
//                     <div className="registration-error">{errors.needMoreInformation}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Full Name *</span>
//                   <input
//                     type="text"
//                     placeholder="Enter your full name"
//                     value={name}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setName(e.target.value);
//                       clearRegistrationError('name');
//                     }}
//                   />
//                   {errors.name && <div className="registration-error">{errors.name}</div>}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Company Name *</span>
//                   <input
//                     type="text"
//                     placeholder="Enter your company name"
//                     value={organization}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setOrganization(e.target.value);
//                       clearRegistrationError('organization');
//                     }}
//                   />
//                   {errors.organization && (
//                     <div className="registration-error">{errors.organization}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Industry Verticals *</span>
//                   <select
//                     value={industryVertical}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setIndustryVertical(e.target.value);
//                       clearRegistrationError('industryVertical');
//                     }}
//                   >
//                     <option value="" disabled>
//                       Industry Verticals
//                     </option>
//                     {cioCrownIndustryOptions.map((option) => (
//                       <option key={option} value={option}>
//                         {option}
//                       </option>
//                     ))}
//                   </select>
//                   {errors.industryVertical && (
//                     <div className="registration-error">{errors.industryVertical}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Job Title *</span>
//                   <input
//                     type="text"
//                     placeholder="Enter your job title"
//                     value={jobTitle}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setJobTitle(e.target.value);
//                       clearRegistrationError('jobTitle');
//                     }}
//                   />
//                   {errors.jobTitle && <div className="registration-error">{errors.jobTitle}</div>}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Personal Email Id *</span>
//                   <input
//                     type="email"
//                     placeholder="Enter your personal email"
//                     value={personalEmail}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setPersonalEmail(e.target.value);
//                       clearRegistrationError('personalEmail');
//                     }}
//                   />
//                   {errors.personalEmail && (
//                     <div className="registration-error">{errors.personalEmail}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Official Email Id *</span>
//                   <input
//                     type="email"
//                     placeholder="Enter your official email"
//                     value={officialEmail}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setOfficialEmail(e.target.value);
//                       clearRegistrationError('officialEmail');
//                     }}
//                   />
//                   {errors.officialEmail && (
//                     <div className="registration-error">{errors.officialEmail}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Country *</span>
//                   <select
//                     value={registrationCountry}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setRegistrationCountry(e.target.value as Country | '');
//                       setState('');
//                       setCity('');
//                       clearRegistrationError('registrationCountry');
//                     }}
//                   >
//                     <option value="" disabled>
//                       Country
//                     </option>
//                     {cioCrownCountries.map(({ code, name: countryName }) => (
//                       <option key={code} value={code}>
//                         {countryName}
//                       </option>
//                     ))}
//                   </select>
//                   {errors.registrationCountry && (
//                     <div className="registration-error">{errors.registrationCountry}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>State *</span>
//                   {registrationCountry === 'IN' ? (
//                     <select
//                       value={state}
//                       required
//                       disabled={loading || !registrationCountry}
//                       onChange={(e) => {
//                         setState(e.target.value);
//                         setCity('');
//                         clearRegistrationError('state');
//                       }}
//                     >
//                       <option value="" disabled>
//                         {registrationCountry ? 'Select state' : 'First select country'}
//                       </option>
//                       {indiaStates.map((indiaState) => (
//                         <option key={indiaState} value={indiaState}>
//                           {indiaState}
//                         </option>
//                       ))}
//                     </select>
//                   ) : (
//                     <input
//                       type="text"
//                       placeholder={registrationCountry ? 'Enter state' : 'First select country'}
//                       value={state}
//                       required
//                       disabled={loading || !registrationCountry}
//                       onChange={(e) => {
//                         setState(e.target.value);
//                         setCity('');
//                         clearRegistrationError('state');
//                       }}
//                     />
//                   )}
//                   {errors.state && <div className="registration-error">{errors.state}</div>}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>City *</span>
//                   <input
//                     type="text"
//                     placeholder={state ? 'Enter city' : 'First select state'}
//                     value={city}
//                     required
//                     disabled={loading || !state}
//                     onChange={(e) => {
//                       setCity(e.target.value);
//                       clearRegistrationError('city');
//                     }}
//                   />
//                   {errors.city && <div className="registration-error">{errors.city}</div>}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Mobile Number *</span>
//                   <div className="registration-cio-phone-field">
//                     <CountryCodeSelect
//                       id="cio-crown-mobile-country-code"
//                       value={country}
//                       disabled={loading}
//                       onChange={(nextCountry) => {
//                         setCountry(nextCountry ?? 'IN');
//                         clearRegistrationError('countryCode');
//                       }}
//                     />
//                     <input
//                       type="tel"
//                       name="phoneNumber"
//                       placeholder="Enter mobile number"
//                       value={phone}
//                       inputMode="numeric"
//                       maxLength={10}
//                       pattern="[0-9]{10}"
//                       required
//                       disabled={loading}
//                       onInput={(e) => {
//                         e.currentTarget.value = e.currentTarget.value
//                           .replace(/[^0-9]/g, '')
//                           .slice(0, 10);
//                       }}
//                       onChange={(e) => {
//                         setPhone(e.target.value);
//                         clearRegistrationError('phone');
//                       }}
//                     />
//                   </div>
//                   {(errors.phone || errors.countryCode) && (
//                     <div className="registration-error">{errors.phone || errors.countryCode}</div>
//                   )}
//                 </label>

//                 <label className="registration-label registration-cio-label">
//                   <span>Your Landline Number</span>
//                   <input
//                     type="tel"
//                     placeholder="Enter landline number"
//                     value={landlineNumber}
//                     disabled={loading}
//                     onChange={(e) => setLandlineNumber(e.target.value)}
//                   />
//                 </label>

//                 <label className="registration-label registration-cio-label registration-cio-full-width">
//                   <span>Your Message / Suggestion *</span>
//                   <textarea
//                     placeholder="Enter your message or suggestion"
//                     value={message}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setMessage(e.target.value);
//                       clearRegistrationError('message');
//                     }}
//                   />
//                   {errors.message && <div className="registration-error">{errors.message}</div>}
//                 </label>

//                 <label className="registration-cio-consent registration-cio-full-width">
//                   <input
//                     type="checkbox"
//                     checked={sponsorFollowUpConsent}
//                     required
//                     disabled={loading}
//                     onChange={(e) => {
//                       setSponsorFollowUpConsent(e.target.checked);
//                       clearRegistrationError('sponsorFollowUpConsent');
//                     }}
//                   />
//                   <span>
//                     I agree to my contact data being passed to sponsors to contact me as follow-up
//                     from my attendance of {selectedEventTitle} *
//                   </span>
//                   {errors.sponsorFollowUpConsent && (
//                     <div className="registration-error">{errors.sponsorFollowUpConsent}</div>
//                   )}
//                 </label>
//               </>
//             ) : (
//               <>
//                 <label className="registration-label">
//                   Name*
//                   <input
//                     type="text"
//                     placeholder="Full name"
//                     value={name}
//                     pattern="^[A-Za-z\s]+$"
//                     title="Only alphabets are allowed"
//                     onInput={(e) => {
//                       e.currentTarget.value = e.currentTarget.value.replace(/[^A-Za-z\s]/g, '');
//                     }}
//                     onChange={(e) => {
//                       setName(e.target.value);

//                       if (errors.name) {
//                         setErrors({
//                           ...errors,
//                           name: undefined,
//                         });
//                       }
//                     }}
//                   />
//                   {errors.name && <div className="registration-error">{errors.name}</div>}
//                 </label>

//                 <label className="registration-label">
//                   Email*
//                   <input
//                     type="email"
//                     placeholder="your@company.com"
//                     value={email}
//                     pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
//                     title="Enter a valid email address"
//                     onChange={(e) => {
//                       setEmail(e.target.value);

//                       if (errors.email) {
//                         setErrors({
//                           ...errors,
//                           email: undefined,
//                         });
//                       }
//                     }}
//                   />
//                   {errors.email && <div className="registration-error">{errors.email}</div>}
//                 </label>

//                 <label className="registration-label" htmlFor="registration-country-code">
//                   Country Code*
//                   <CountryCodeSelect
//                     id="registration-country-code"
//                     value={country}
//                     disabled={loading}
//                     onChange={(nextCountry) => {
//                       setCountry(nextCountry ?? 'IN');

//                       if (errors.countryCode) {
//                         setErrors({
//                           ...errors,
//                           countryCode: undefined,
//                         });
//                       }
//                     }}
//                   />
//                   {errors.countryCode && (
//                     <div className="registration-error">{errors.countryCode}</div>
//                   )}
//                 </label>

//                 <label className="registration-label">
//                   Phone Number*
//                   <input
//                     type="tel"
//                     name="phoneNumber"
//                     placeholder="9XXXXXXXXX"
//                     value={phone}
//                     inputMode="numeric"
//                     maxLength={10}
//                     pattern="[0-9]{10}"
//                     title="Enter exactly 10 digit phone number"
//                     onInput={(e) => {
//                       e.currentTarget.value = e.currentTarget.value
//                         .replace(/[^0-9]/g, '')
//                         .slice(0, 10);
//                     }}
//                     onChange={(e) => {
//                       setPhone(e.target.value);

//                       if (errors.phone) {
//                         setErrors({
//                           ...errors,
//                           phone: undefined,
//                         });
//                       }
//                     }}
//                   />
//                   {errors.phone && <div className="registration-error">{errors.phone}</div>}
//                 </label>

//                 <label className="registration-label">
//                   Organization*
//                   <input
//                     type="text"
//                     placeholder="Company name"
//                     value={organization}
//                     required
//                     onChange={(e) => {
//                       setOrganization(e.target.value);

//                       if (errors.organization) {
//                         setErrors({
//                           ...errors,
//                           organization: undefined,
//                         });
//                       }
//                     }}
//                   />
//                   {errors.organization && (
//                     <div className="registration-error">{errors.organization}</div>
//                   )}
//                 </label>
//               </>
//             )}

//             <div className="registration-button-wrap">
//               <button
//                 type="submit"
//                 className="registration-btn"
//                 disabled={
//                   loading ||
//                   Object.values(errors).some(Boolean) ||
//                   !country ||
//                   !getDialCodeFromCountry(country) ||
//                   phone.length !== 10 ||
//                   !selectedEvent ||
//                   (isCioCrownRegistration
//                     ? !name.trim() ||
//                       !needMoreInformation ||
//                       !organization.trim() ||
//                       !industryVertical ||
//                       !jobTitle.trim() ||
//                       !personalEmail.trim() ||
//                       !officialEmail.trim() ||
//                       !registrationCountry ||
//                       !state.trim() ||
//                       !city.trim() ||
//                       !message.trim() ||
//                       !sponsorFollowUpConsent
//                     : !name || !email || !organization.trim())
//                 }
//               >
//                 {loading ? 'Submitting...' : 'Submit'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCountries, type Country } from 'react-phone-number-input';
import { State as CountryState, City as CountryCity } from 'country-state-city';
import en from 'react-phone-number-input/locale/en.json';
import CountryCodeSelect, { getDialCodeFromCountry } from '@/components/CountryCodeSelect';
import RegistrationClosedPage from '@/components/RegistrationClosedPage';
import { submitAttendeeRegistration } from '@/services/attendees.service';
import {
  fetchWebsiteEvents,
  getWebsiteEventTitle,
  isDccaiEvent,
  WebsiteEvent,
} from '@/services/events.service';

type EventItem = WebsiteEvent;

const cioCrownInformationOptions = [
  'Event details',
  'Registration assistance',
  'Sponsorship information',
  'Other',
];

const cioCrownIndustryOptions = [
  'Banking & Financial Services',
  'Education',
  'Government',
  'Healthcare',
  'Information Technology',
  'Manufacturing',
  'Retail',
  'Telecommunications',
  'Other',
];

const cioCrownCountries = getCountries().map((country) => ({
  code: country,
  name: (en as Record<string, string>)[country] ?? country,
}));

export default function RegisterPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState<Country>('IN');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [needMoreInformation, setNeedMoreInformation] = useState('');
  const [industryVertical, setIndustryVertical] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [registrationCountry, setRegistrationCountry] = useState<Country | ''>('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [landlineNumber, setLandlineNumber] = useState('');
  const [message, setMessage] = useState('');
  const [sponsorFollowUpConsent, setSponsorFollowUpConsent] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | ''>('');
  const [isEventsLoading, setIsEventsLoading] = useState(true);
  const [eventsLoadError, setEventsLoadError] = useState<string | null>(null);
  const [eventsRetryCount, setEventsRetryCount] = useState(0);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const availableStates = registrationCountry
    ? CountryState.getStatesOfCountry(registrationCountry)
    : [];

  const selectedState = availableStates.find((item) => item.name === state);

  const availableCities =
    registrationCountry && selectedState
      ? CountryCity.getCitiesOfState(registrationCountry, selectedState.isoCode)
      : [];

  const isStateRequired = availableStates.length > 0;
  const isCityRequired = availableCities.length > 0;

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    countryCode?: string;
    phone?: string;
    organization?: string;
    selectedEvent?: string;
    needMoreInformation?: string;
    industryVertical?: string;
    jobTitle?: string;
    personalEmail?: string;
    officialEmail?: string;
    registrationCountry?: string;
    state?: string;
    city?: string;
    message?: string;
    sponsorFollowUpConsent?: string;
  }>({});

  const hasValidationErrors = Object.values(errors).some(Boolean);

  const selectedEventName = events.find((event) => {
    const eventWithFallbackId = event as WebsiteEvent & { _id?: string };

    const eventId = String(eventWithFallbackId.id ?? eventWithFallbackId._id ?? '');

    return eventId === selectedEvent;
  });

  const selectedEventTitle = selectedEventName ? getWebsiteEventTitle(selectedEventName) : '';

  const isCioCrownRegistration = `${selectedEventTitle} ${selectedEventName?.slug ?? ''}`
    .toLowerCase()
    .replace(/[-_]/g, ' ')
    .includes('cio crown');

  useEffect(() => {
    let isMounted = true;
    setIsEventsLoading(true);
    setEventsLoadError(null);

    fetchWebsiteEvents()
      .then((data: WebsiteEvent[]) => {
        if (!isMounted) return;

        const availableEvents = Array.isArray(data) ? data : [];
        setEvents(availableEvents);

        const params = new URLSearchParams(window.location.search);
        const requestedEventId = params.get('eventId')?.trim() || params.get('event')?.trim() || '';

        const getEventId = (event: WebsiteEvent): string => {
          const eventWithFallbackId = event as WebsiteEvent & {
            _id?: string;
          };

          return String(eventWithFallbackId.id ?? eventWithFallbackId._id ?? '');
        };

        const requestedEvent = requestedEventId
          ? availableEvents.find((event) => getEventId(event) === requestedEventId)
          : undefined;

        const defaultEvent = availableEvents.find(isDccaiEvent);
        const eventToSelect = requestedEvent ?? defaultEvent;

        setSelectedEvent(eventToSelect ? getEventId(eventToSelect) : '');
      })
      .catch((error: unknown) => {
        if (isMounted) {
          setEvents([]);
          setEventsLoadError(
            error instanceof Error ? error.message : 'Unable to load registration events.',
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsEventsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [eventsRetryCount]);

  useEffect(() => {
    if (!popupMessage) return;

    const timer = window.setTimeout(() => {
      setPopupMessage(null);
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [popupMessage]);

  function clearRegistrationError(field: keyof typeof errors) {
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nextErrors: typeof errors = {};

    if (isCioCrownRegistration) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name.trim()) nextErrors.name = 'Full name is required.';

      if (!jobTitle.trim()) {
        nextErrors.jobTitle = 'Job title is required.';
      }

      if (!organization.trim()) {
        nextErrors.organization = 'Company name is required.';
      }

      if (!needMoreInformation) {
        nextErrors.needMoreInformation = 'Please select an option.';
      }

      if (!industryVertical) {
        nextErrors.industryVertical = 'Please select an industry.';
      }

      if (!personalEmail.trim()) {
        nextErrors.personalEmail = 'Personal email is required.';
      } else if (!emailPattern.test(personalEmail)) {
        nextErrors.personalEmail = 'Enter a valid personal email.';
      }

      if (!officialEmail.trim()) {
        nextErrors.officialEmail = 'Official email is required.';
      } else if (!emailPattern.test(officialEmail)) {
        nextErrors.officialEmail = 'Enter a valid official email.';
      }

      if (!registrationCountry) {
        nextErrors.registrationCountry = 'Please select a country.';
      }

      if (isStateRequired && !state.trim()) {
        nextErrors.state = 'Please select a state.';
      }

      if (isCityRequired && !city.trim()) {
        nextErrors.city = 'Please select a city.';
      }

      if (!message.trim()) {
        nextErrors.message = 'Message or suggestion is required.';
      }

      if (!sponsorFollowUpConsent) {
        nextErrors.sponsorFollowUpConsent = 'Please confirm your consent.';
      }
    } else {
      if (!name.trim()) {
        nextErrors.name = 'Name is required.';
      } else if (!/^[A-Za-z\s]+$/.test(name)) {
        nextErrors.name = 'Only alphabets are allowed.';
      }

      if (!email.trim()) {
        nextErrors.email = 'Email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        nextErrors.email = 'Enter a valid email.';
      }

      if (!organization.trim()) {
        nextErrors.organization = 'Organization is required.';
      }
    }

    const dialCode = getDialCodeFromCountry(country);

    if (!country || !dialCode) {
      nextErrors.countryCode = 'Please select a country code.';
    }

    const trimmedPhone = phone.trim();

    if (!trimmedPhone) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!selectedEvent) {
      nextErrors.selectedEvent = 'Please select an event.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPopupMessage(null);
      return;
    }

    setLoading(true);
    setPopupMessage(null);

    try {
      const response = await submitAttendeeRegistration({
        eventId: selectedEvent as string,
        name: name.trim(),
        email: (isCioCrownRegistration ? officialEmail : email).trim(),
        phoneNumber: phone.trim(),
        countryCode: getDialCodeFromCountry(country),
        organization: organization.trim(),
        ...(isCioCrownRegistration
          ? {
              needMoreInformation,
              industryVertical,
              jobTitle: jobTitle.trim(),
              personalEmail: personalEmail.trim(),
              officialEmail: officialEmail.trim(),
              state: state.trim(),
              city: city.trim(),
              landlineNumber: landlineNumber.trim(),
              message: message.trim(),
            }
          : {}),
      });

      const apiMessage =
        response && typeof response === 'object' && 'message' in response
          ? String((response as { message?: string }).message)
          : '';

      setPopupMessage(apiMessage || 'Registration successful — thank you!');

      setName('');
      setEmail('');
      setCountry('IN');
      setPhone('');
      setOrganization('');
      setNeedMoreInformation('');
      setIndustryVertical('');
      setJobTitle('');
      setPersonalEmail('');
      setOfficialEmail('');
      setRegistrationCountry('');
      setState('');
      setCity('');
      setLandlineNumber('');
      setMessage('');
      setSponsorFollowUpConsent(false);

      if (!isCioCrownRegistration) setSelectedEvent('');

      setErrors({});
    } catch (err) {
      setPopupMessage(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (isEventsLoading) {
    return (
      <section className="registration-section" aria-label="Loading registration events">
        <div
          className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
          role="status"
          aria-label="Loading events"
        />
      </section>
    );
  }

  if (eventsLoadError) {
    return (
      <section className="registration-section" role="alert">
        <div className="registration-container">
          <div className="registration-load-error">
            <h1>Unable to load registration</h1>
            <p>{eventsLoadError}</p>
            <div className="registration-load-error-actions">
              <button type="button" onClick={() => setEventsRetryCount((count) => count + 1)}>
                Retry
              </button>
              <button type="button" onClick={() => window.location.reload()}>
                Reload
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (events.length === 0) {
    return <RegistrationClosedPage />;
  }

  return (
    <section className="registration-section">
      <div className="registration-container">
        <div
          className={`registration-wrapper ${
            isCioCrownRegistration ? 'registration-wrapper--cio-crown' : ''
          }`}
        >
          {popupMessage ? (
            <div className="registration-popup" role="status" aria-live="polite">
              <span className="registration-popup-dot" aria-hidden="true" />
              <p>{popupMessage}</p>
              <button
                type="button"
                onClick={() => setPopupMessage(null)}
                aria-label="Close message"
              >
                ×
              </button>
            </div>
          ) : null}

          <h2 className="registration-title">
            {(selectedEventName
              ? getWebsiteEventTitle(selectedEventName)
              : 'DCCAI WORLD'
            ).toUpperCase()}{' '}
            REGISTRATION
          </h2>

          <form
            onSubmit={handleSubmit}
            noValidate
            className={`registration-form ${
              isCioCrownRegistration ? 'registration-form--cio-crown' : ''
            }`}
          >
            {isCioCrownRegistration ? (
              <>
                <label className="registration-label registration-cio-label">
                  <span>Need More Information *</span>
                  <select
                    className={errors.needMoreInformation ? 'registration-invalid' : ''}
                    value={needMoreInformation}
                    disabled={loading}
                    onChange={(e) => {
                      setNeedMoreInformation(e.target.value);
                      clearRegistrationError('needMoreInformation');
                    }}
                  >
                    <option value="" disabled>
                      Need More Information
                    </option>
                    {cioCrownInformationOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.needMoreInformation && (
                    <div className="registration-error">{errors.needMoreInformation}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Full Name *</span>
                  <input
                    className={errors.name ? 'registration-invalid' : ''}
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    disabled={loading}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearRegistrationError('name');
                    }}
                  />
                  {errors.name && <div className="registration-error">{errors.name}</div>}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Company Name *</span>
                  <input
                    className={errors.organization ? 'registration-invalid' : ''}
                    type="text"
                    placeholder="Enter your company name"
                    value={organization}
                    disabled={loading}
                    onChange={(e) => {
                      setOrganization(e.target.value);
                      clearRegistrationError('organization');
                    }}
                  />
                  {errors.organization && (
                    <div className="registration-error">{errors.organization}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Industry Verticals *</span>
                  <select
                    className={errors.industryVertical ? 'registration-invalid' : ''}
                    value={industryVertical}
                    disabled={loading}
                    onChange={(e) => {
                      setIndustryVertical(e.target.value);
                      clearRegistrationError('industryVertical');
                    }}
                  >
                    <option value="" disabled>
                      Industry Verticals
                    </option>
                    {cioCrownIndustryOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.industryVertical && (
                    <div className="registration-error">{errors.industryVertical}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Job Title *</span>
                  <input
                    className={errors.jobTitle ? 'registration-invalid' : ''}
                    type="text"
                    placeholder="Enter your job title"
                    value={jobTitle}
                    disabled={loading}
                    onChange={(e) => {
                      setJobTitle(e.target.value);
                      clearRegistrationError('jobTitle');
                    }}
                  />
                  {errors.jobTitle && <div className="registration-error">{errors.jobTitle}</div>}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Personal Email Id *</span>
                  <input
                    className={errors.personalEmail ? 'registration-invalid' : ''}
                    type="email"
                    placeholder="Enter your personal email"
                    value={personalEmail}
                    disabled={loading}
                    onChange={(e) => {
                      setPersonalEmail(e.target.value);
                      clearRegistrationError('personalEmail');
                    }}
                  />
                  {errors.personalEmail && (
                    <div className="registration-error">{errors.personalEmail}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Official Email Id *</span>
                  <input
                    className={errors.officialEmail ? 'registration-invalid' : ''}
                    type="email"
                    placeholder="Enter your official email"
                    value={officialEmail}
                    disabled={loading}
                    onChange={(e) => {
                      setOfficialEmail(e.target.value);
                      clearRegistrationError('officialEmail');
                    }}
                  />
                  {errors.officialEmail && (
                    <div className="registration-error">{errors.officialEmail}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Country *</span>
                  <select
                    className={errors.registrationCountry ? 'registration-invalid' : ''}
                    value={registrationCountry}
                    disabled={loading}
                    onChange={(e) => {
                      setRegistrationCountry(e.target.value as Country | '');
                      setState('');
                      setCity('');
                      clearRegistrationError('registrationCountry');
                      clearRegistrationError('state');
                      clearRegistrationError('city');
                    }}
                  >
                    <option value="" disabled>
                      Country
                    </option>
                    {cioCrownCountries.map(({ code, name: countryName }) => (
                      <option key={code} value={code}>
                        {countryName}
                      </option>
                    ))}
                  </select>
                  {errors.registrationCountry && (
                    <div className="registration-error">{errors.registrationCountry}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>State{isStateRequired ? ' *' : ''}</span>
                  {availableStates.length > 0 ? (
                    <select
                      className={errors.state ? 'registration-invalid' : ''}
                      value={state}
                      disabled={loading || !registrationCountry}
                      onChange={(e) => {
                        setState(e.target.value);
                        setCity('');
                        clearRegistrationError('state');
                        clearRegistrationError('city');
                      }}
                    >
                      <option value="" disabled>
                        Select state
                      </option>
                      {availableStates.map((item) => (
                        <option key={item.isoCode} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className={errors.state ? 'registration-invalid' : ''}
                      type="text"
                      placeholder={
                        registrationCountry ? 'Enter state (optional)' : 'First select country'
                      }
                      value={state}
                      disabled={loading || !registrationCountry}
                      onChange={(e) => {
                        setState(e.target.value);
                        setCity('');
                        clearRegistrationError('state');
                        clearRegistrationError('city');
                      }}
                    />
                  )}
                  {errors.state && <div className="registration-error">{errors.state}</div>}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>City{isCityRequired ? ' *' : ''}</span>
                  {availableCities.length > 0 ? (
                    <select
                      className={errors.city ? 'registration-invalid' : ''}
                      value={city}
                      disabled={loading || !state}
                      onChange={(e) => {
                        setCity(e.target.value);
                        clearRegistrationError('city');
                      }}
                    >
                      <option value="" disabled>
                        Select city
                      </option>
                      {availableCities.map((item, index) => (
                        <option key={`${item.name}-${index}`} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className={errors.city ? 'registration-invalid' : ''}
                      type="text"
                      placeholder={state ? 'Enter city (optional)' : 'First select state'}
                      value={city}
                      disabled={loading || !registrationCountry}
                      onChange={(e) => {
                        setCity(e.target.value);
                        clearRegistrationError('city');
                      }}
                    />
                  )}
                  {errors.city && <div className="registration-error">{errors.city}</div>}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Mobile Number *</span>
                  <div className="registration-cio-phone-field">
                    <CountryCodeSelect
                      id="cio-crown-mobile-country-code"
                      value={country}
                      disabled={loading}
                      onChange={(nextCountry) => {
                        setCountry(nextCountry ?? 'IN');
                        clearRegistrationError('countryCode');
                      }}
                    />
                    <input
                      className={errors.phone ? 'registration-invalid' : ''}
                      type="tel"
                      name="phoneNumber"
                      placeholder="Enter mobile number"
                      value={phone}
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      disabled={loading}
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value
                          .replace(/[^0-9]/g, '')
                          .slice(0, 10);
                      }}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearRegistrationError('phone');
                      }}
                    />
                  </div>
                  {(errors.phone || errors.countryCode) && (
                    <div className="registration-error">{errors.phone || errors.countryCode}</div>
                  )}
                </label>

                <label className="registration-label registration-cio-label">
                  <span>Your Landline Number</span>
                  <input
                    type="tel"
                    placeholder="Enter landline number"
                    value={landlineNumber}
                    disabled={loading}
                    onChange={(e) => setLandlineNumber(e.target.value)}
                  />
                </label>

                <label className="registration-label registration-cio-label registration-cio-full-width">
                  <span>Your Message / Suggestion *</span>
                  <textarea
                    className={errors.message ? 'registration-invalid' : ''}
                    placeholder="Enter your message or suggestion"
                    value={message}
                    disabled={loading}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearRegistrationError('message');
                    }}
                  />
                  {errors.message && <div className="registration-error">{errors.message}</div>}
                </label>

                <label className="registration-cio-consent registration-cio-full-width">
                  <input
                    className={errors.sponsorFollowUpConsent ? 'registration-invalid' : ''}
                    type="checkbox"
                    checked={sponsorFollowUpConsent}
                    disabled={loading}
                    onChange={(e) => {
                      setSponsorFollowUpConsent(e.target.checked);
                      clearRegistrationError('sponsorFollowUpConsent');
                    }}
                  />
                  <span>
                    I agree to my contact data being passed to sponsors to contact me as follow-up
                    from my attendance of {selectedEventTitle} *
                  </span>
                  {errors.sponsorFollowUpConsent && (
                    <div className="registration-error">{errors.sponsorFollowUpConsent}</div>
                  )}
                </label>
              </>
            ) : (
              <>
                <label className="registration-label">
                  Name*
                  <input
                    className={errors.name ? 'registration-invalid' : ''}
                    type="text"
                    placeholder="Full name"
                    value={name}
                    pattern="^[A-Za-z\s]+$"
                    title="Only alphabets are allowed"
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(/[^A-Za-z\s]/g, '');
                    }}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearRegistrationError('name');
                    }}
                  />
                  {errors.name && <div className="registration-error">{errors.name}</div>}
                </label>

                <label className="registration-label">
                  Email*
                  <input
                    className={errors.email ? 'registration-invalid' : ''}
                    type="email"
                    placeholder="your@company.com"
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                    title="Enter a valid email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearRegistrationError('email');
                    }}
                  />
                  {errors.email && <div className="registration-error">{errors.email}</div>}
                </label>

                <label className="registration-label" htmlFor="registration-country-code">
                  Country Code*
                  <CountryCodeSelect
                    id="registration-country-code"
                    value={country}
                    disabled={loading}
                    onChange={(nextCountry) => {
                      setCountry(nextCountry ?? 'IN');
                      clearRegistrationError('countryCode');
                    }}
                  />
                  {errors.countryCode && (
                    <div className="registration-error">{errors.countryCode}</div>
                  )}
                </label>

                <label className="registration-label">
                  Phone Number*
                  <input
                    className={errors.phone ? 'registration-invalid' : ''}
                    type="tel"
                    name="phoneNumber"
                    placeholder="9XXXXXXXXX"
                    value={phone}
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Enter exactly 10 digit phone number"
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value
                        .replace(/[^0-9]/g, '')
                        .slice(0, 10);
                    }}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearRegistrationError('phone');
                    }}
                  />
                  {errors.phone && <div className="registration-error">{errors.phone}</div>}
                </label>

                <label className="registration-label">
                  Organization*
                  <input
                    className={errors.organization ? 'registration-invalid' : ''}
                    type="text"
                    placeholder="Company name"
                    value={organization}
                    disabled={loading}
                    onChange={(e) => {
                      setOrganization(e.target.value);
                      clearRegistrationError('organization');
                    }}
                  />
                  {errors.organization && (
                    <div className="registration-error">{errors.organization}</div>
                  )}
                </label>
              </>
            )}

            <div className="registration-button-wrap">
              {hasValidationErrors && (
                <p className="registration-submit-error" role="alert">
                  Please fill the above required fields.
                </p>
              )}

              <button type="submit" className="registration-btn" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
        <div className="form-back-action">
          <Link href="/" className="form-back-link">
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
