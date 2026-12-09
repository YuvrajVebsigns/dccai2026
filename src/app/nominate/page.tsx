'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCountryCallingCode } from 'libphonenumber-js';
import { isValidPhoneNumber, type Country } from 'react-phone-number-input';
import CountryCodeSelect from '@/components/CountryCodeSelect';
import NominationSelect from '@/components/NominationSelect';
import {
  getNominationCategories,
  getNominationStatus,
  getNominationSubcategories,
  submitNomination,
  type NominationCategory,
  type NominationSubcategory,
} from '@/services/nominations.service';

type CIOEntry = {
  category: string;
  subcategory: string;
  country: Country;
  name: string;
  company: string;
  email: string;
  mobile: string;
};

type FormErrors = {
  nominatorName?: string;
  nominatorCompany?: string;
  nominatorCity?: string;
  nominatorEmail?: string;
  nominatorContact?: string;
  cios?: {
    [key: number]: {
      category?: string;
      subcategory?: string;
      name?: string;
      company?: string;
      email?: string;
      mobile?: string;
    };
  };
};

export default function NominatePage() {
  const [nominatorName, setNominatorName] = useState('');
  const [nominatorCompany, setNominatorCompany] = useState('');
  const [nominatorCity, setNominatorCity] = useState('');
  const [nominatorCountry, setNominatorCountry] = useState<Country>('IN');
  const [nominatorContact, setNominatorContact] = useState('');
  const [nominatorEmail, setNominatorEmail] = useState('');

  const [cios, setCios] = useState<CIOEntry[]>([
    {
      category: '',
      subcategory: '',
      country: 'IN',
      name: '',
      company: '',
      email: '',
      mobile: '',
    },
  ]);

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isNominationOpen, setIsNominationOpen] = useState<boolean | null>(null);
  const [nominationStatusError, setNominationStatusError] = useState<string | null>(null);
  const [statusRetryCount, setStatusRetryCount] = useState(0);
  const [categories, setCategories] = useState<NominationCategory[]>([]);
  const [subcategories, setSubcategories] = useState<NominationSubcategory[]>([]);
  const [areNominationOptionsLoading, setAreNominationOptionsLoading] = useState(false);
  const [nominationOptionsError, setNominationOptionsError] = useState<string | null>(null);
  const [nominationOptionsRetryCount, setNominationOptionsRetryCount] = useState(0);

  const maxCios = 10;
  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  useEffect(() => {
    let isCurrent = true;

    setNominationStatusError(null);
    setIsNominationOpen(null);

    getNominationStatus()
      .then((nominationStatus) => {
        if (isCurrent) {
          setIsNominationOpen(nominationStatus.isActive && nominationStatus.nominationActive);
        }
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setNominationStatusError(
            error instanceof Error ? error.message : 'Unable to load nomination status.',
          );
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [statusRetryCount]);

  useEffect(() => {
    if (!isNominationOpen) return;

    let isCurrent = true;

    setAreNominationOptionsLoading(true);
    setNominationOptionsError(null);

    Promise.all([getNominationCategories(), getNominationSubcategories()])
      .then(([nextCategories, nextSubcategories]) => {
        if (isCurrent) {
          setCategories(nextCategories);
          setSubcategories(nextSubcategories);
        }
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setNominationOptionsError(
            error instanceof Error ? error.message : 'Unable to load nomination categories.',
          );
        }
      })
      .finally(() => {
        if (isCurrent) {
          setAreNominationOptionsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [isNominationOpen, nominationOptionsRetryCount]);

  const addCio = () => {
    if (cios.length >= maxCios) return;

    setCios((s) => [
      ...s,
      {
        category: '',
        subcategory: '',
        country: 'IN',
        name: '',
        company: '',
        email: '',
        mobile: '',
      },
    ]);
  };

  const removeCio = (idx: number) => {
    setCios((s) => s.filter((_, i) => i !== idx));
    // Clean up dynamic dynamic index errors if a entry block gets deleted
    if (errors.cios?.[idx]) {
      const nextCioErrors = { ...errors.cios };
      delete nextCioErrors[idx];
      setErrors({ ...errors, cios: nextCioErrors });
    }
  };

  const updateCio = (
    idx: number,
    key: Exclude<keyof CIOEntry, 'category' | 'country'>,
    value: string,
  ) => {
    setCios((s) => s.map((c, i) => (i === idx ? { ...c, [key]: value } : c)));

    // Clear dynamic error markers on typings
    if (errors.cios?.[idx]?.[key]) {
      setErrors({
        ...errors,
        cios: {
          ...errors.cios,
          [idx]: {
            ...errors.cios[idx],
            [key]: undefined,
          },
        },
      });
    }
  };

  const updateCioCategory = (idx: number, category: string) => {
    setCios((entries) =>
      entries.map((entry, index) =>
        index === idx ? { ...entry, category, subcategory: '' } : entry,
      ),
    );

    if (errors.cios?.[idx]?.category || errors.cios?.[idx]?.subcategory) {
      setErrors({
        ...errors,
        cios: {
          ...errors.cios,
          [idx]: {
            ...errors.cios[idx],
            category: undefined,
            subcategory: undefined,
          },
        },
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[A-Za-z\s]+$/;

    const nextErrors: FormErrors = {};
    let hasErrors = false;

    /* NOMINATOR VALIDATIONS */
    if (!nominatorName.trim()) {
      nextErrors.nominatorName = 'CIO name is required.';
      hasErrors = true;
    } else if (!nameRegex.test(nominatorName)) {
      nextErrors.nominatorName = 'Only alphabets are allowed.';
      hasErrors = true;
    }

    if (!nominatorCompany.trim()) {
      nextErrors.nominatorCompany = 'CIO Company name is required.';
      hasErrors = true;
    }

    if (!nominatorCity.trim()) {
      nextErrors.nominatorCity = 'CIO City is required.';
      hasErrors = true;
    }

    if (!nominatorEmail.trim()) {
      nextErrors.nominatorEmail = 'CIO Email is required.';
      hasErrors = true;
    } else if (!emailRegex.test(nominatorEmail)) {
      nextErrors.nominatorEmail = 'Enter a valid email.';
      hasErrors = true;
    }

    if (nominatorContact && !isValidPhoneNumber(nominatorContact, nominatorCountry)) {
      nextErrors.nominatorContact = 'Enter a valid phone number.';
      hasErrors = true;
    }

    /* DYNAMIC CIO ENTRIES VALIDATIONS */
    const cioErrorsMap: NonNullable<FormErrors['cios']> = {};

    cios.forEach((c, idx) => {
      const currentCioErrors: {
        category?: string;
        subcategory?: string;
        name?: string;
        company?: string;
        email?: string;
        mobile?: string;
      } = {};

      if (!c.category) {
        currentCioErrors.category = 'Please select a category.';
        hasErrors = true;
      }

      if (!c.subcategory) {
        currentCioErrors.subcategory = 'Please select a subcategory.';
        hasErrors = true;
      }

      if (!c.name.trim()) {
        currentCioErrors.name = 'ICT Vendor name is required.';
        hasErrors = true;
      } else if (!nameRegex.test(c.name)) {
        currentCioErrors.name = 'Only alphabets are allowed.';
        hasErrors = true;
      }

      if (!c.company.trim()) {
        currentCioErrors.company = 'ICT company is required.';
        hasErrors = true;
      }

      if (!c.email.trim()) {
        currentCioErrors.email = 'Email is required.';
        hasErrors = true;
      } else if (!emailRegex.test(c.email)) {
        currentCioErrors.email = 'Enter a valid email address.';
        hasErrors = true;
      }

      if (c.mobile && !isValidPhoneNumber(c.mobile, c.country)) {
        currentCioErrors.mobile = 'Enter a valid phone number.';
        hasErrors = true;
      }

      if (Object.keys(currentCioErrors).length > 0) {
        cioErrorsMap[idx] = currentCioErrors;
      }
    });

    if (Object.keys(cioErrorsMap).length > 0) {
      nextErrors.cios = cioErrorsMap;
    }

    setErrors(nextErrors);

    if (hasErrors) {
      setStatus('Please fill in all required fields before submitting the nomination form.');
      return;
    }

    setStatus(null);
    setIsSubmitting(true);

    try {
      await submitNomination({
        nominatorName: nominatorName.trim(),
        nominatorCompany: nominatorCompany.trim(),
        nominatorCity: nominatorCity.trim(),
        nominatorCountryCode: `+${getCountryCallingCode(nominatorCountry)}`,
        nominatorEmail: nominatorEmail.trim(),
        nominatorPhone: nominatorContact,
        nominees: cios.map((cio) => ({
          categoryId: cio.category,
          subCategoryId: cio.subcategory,
          contactName: cio.name.trim(),
          companyName: cio.company.trim(),
          contactEmail: cio.email.trim(),
        })),
      });

      setSubmitted(true);
    } catch (error: unknown) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Unable to submit your nomination. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="nominate-page-container">
        <section className="nominate-success-section">
          <h1>DCCAI 2026 — Nomination Received</h1>
          <p>
            Thank you. Your nomination has been recorded. You will receive a confirmation email
            shortly and the nominated CIO(s) will be notified as described.
          </p>
          <p>
            <Link href="/">Return to home</Link>
          </p>
        </section>
      </main>
    );
  }

  if (nominationStatusError) {
    return (
      <main className="nominate-page-container">
        <section className="nomination-status-card" role="alert">
          <h1>Unable to check nomination status</h1>
          <p>{nominationStatusError}</p>
          <button type="button" onClick={() => setStatusRetryCount((count) => count + 1)}>
            Try again
          </button>
        </section>
      </main>
    );
  }

  if (isNominationOpen === null) {
    return (
      <main className="nominate-page-container">
        <section
          className="nomination-status-card nomination-status-card--loading"
          aria-live="polite"
        >
          <div
            className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
            role="status"
            aria-label="Checking nomination availability"
          />
        </section>
      </main>
    );
  }

  if (!isNominationOpen) {
    return (
      <main className="nominate-page-container nominate-page-container--closed">
        <section className="nomination-status-card">
          <h1>Nominations are currently closed</h1>
          <p>Please check back later for updates on the nomination period.</p>
          <Link href="/">Return to home</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="nominate-page-container">
      <section className="nominate-page-content">
        {/* <h1>CIO Power List 2026: Nominate the Nation’s Most Influential Technology Leaders</h1>

        <p>
          Your nomination plays a vital role in recognizing CIOs for the exemplary impact they have
          created and in helping them qualify for the CIO Power List 2026, placing their work firmly
          in the spotlight.
        </p>

        <h3>Categories</h3>
        <p>
          CIOs may be nominated under either of the following categories:{' '}
          <strong>Business Icon</strong> or <strong>Technology Icon</strong>.
        </p>

        <h3>Nomination Process &amp; Confirmation</h3>
        <p>
          Once you submit your nomination, an automated process will trigger three confirmation
          emails:
        </p>
        <ol>
          <li>To the CIO Power List (CORE Media) team, sharing the nomination details.</li>
          <li>To you, acknowledging and summarizing all your nominations.</li>
          <li>
            To each nominated CIO, informing them that they have been nominated by you for CIO Power
            List 2026.
          </li>
        </ol>

        <h3>Note</h3>
        <ol>
          <li>
            All nominations are treated with strict confidentiality and will not be shared or
            displayed on forums.
          </li>
          <li>CIOs are welcome to nominate themselves.</li>
          <li>
            For ICT vendors, there is no commercial or sponsorship obligation associated with
            nominating.
          </li>
        </ol> */}

        <div className="nominate-wrapper">
          <div className="nominate-card">
            <div className="nominate-card-header">NOMINATION FORM</div>

            <div className="nominate-card-body">
              <p className="nominate-sub">
                You can nominate up to 10 ICT vendors by clicking on the &quot;Add ICT Vendor&quot;
                button.
              </p>

              <form id="nominate-form" onSubmit={handleSubmit} className="nominate-form" noValidate>
                <fieldset className="nominate-fieldset" disabled={isSubmitting}>
                  <legend className="nominate-legend">Nominator details</legend>

                  {/* NOMINATOR NAME */}
                  <label className="nominate-label">
                    CIO&apos;s Name *
                    <input
                      value={nominatorName}
                      onChange={(e) => {
                        setNominatorName(e.target.value.replace(/[^A-Za-z\s]/g, ''));
                        if (errors.nominatorName)
                          setErrors({ ...errors, nominatorName: undefined });
                      }}
                      placeholder="Full Name"
                      className="nominate-input-field"
                    />
                    {errors.nominatorName && (
                      <div className="registration-error">{errors.nominatorName}</div>
                    )}
                  </label>

                  {/* COMPANY */}
                  <label className="nominate-label">
                    CIO&apos;s Company Name *
                    <input
                      value={nominatorCompany}
                      onChange={(e) => {
                        setNominatorCompany(e.target.value);
                        if (errors.nominatorCompany)
                          setErrors({ ...errors, nominatorCompany: undefined });
                      }}
                      className="nominate-input-field"
                    />
                    {errors.nominatorCompany && (
                      <div className="registration-error">{errors.nominatorCompany}</div>
                    )}
                  </label>

                  {/* CITY */}
                  <label className="nominate-label">
                    CIO&apos;s City *
                    <input
                      value={nominatorCity}
                      onChange={(e) => {
                        setNominatorCity(e.target.value);
                        if (errors.nominatorCity)
                          setErrors({ ...errors, nominatorCity: undefined });
                      }}
                      placeholder="eg. Mumbai"
                      className="nominate-input-field"
                    />
                    {errors.nominatorCity && (
                      <div className="registration-error">{errors.nominatorCity}</div>
                    )}
                  </label>

                  {/* EMAIL */}
                  <label className="nominate-label">
                    CIO&apos;s Email ID *
                    <input
                      type="email"
                      value={nominatorEmail}
                      onChange={(e) => {
                        setNominatorEmail(e.target.value);
                        if (errors.nominatorEmail)
                          setErrors({ ...errors, nominatorEmail: undefined });
                      }}
                      placeholder="abc@abc.com"
                      className="nominate-input-field"
                    />
                    {errors.nominatorEmail && (
                      <div className="registration-error">{errors.nominatorEmail}</div>
                    )}
                  </label>

                  <label className="nominate-label" htmlFor="nomination-nominator-country-code">
                    Country Code
                    <CountryCodeSelect
                      id="nomination-nominator-country-code"
                      className="nominate-input-field"
                      value={nominatorCountry}
                      sortAlphabetically
                      onChange={(country) => setNominatorCountry(country ?? 'IN')}
                    />
                  </label>

                  {/* CONTACT */}
                  <label className="nominate-label">
                    CIO&apos;s Contact Number
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={nominatorContact}
                      onChange={(e) => {
                        setNominatorContact(e.target.value.replace(/[^0-9]/g, '').slice(0, 15));
                        if (errors.nominatorContact)
                          setErrors({ ...errors, nominatorContact: undefined });
                      }}
                      maxLength={15}
                      placeholder="Enter contact number"
                      className="nominate-input-field"
                    />
                    {errors.nominatorContact && (
                      <div className="registration-error">{errors.nominatorContact}</div>
                    )}
                  </label>
                </fieldset>
                <br />
                <fieldset className="nominate-fieldset" disabled={isSubmitting}>
                  <legend className="nominate-legend">You can recommend (up to {maxCios})</legend>

                  {nominationOptionsError ? (
                    <div className="nomination-options-error" role="alert">
                      <span>{nominationOptionsError}</span>
                      <button
                        type="button"
                        onClick={() => setNominationOptionsRetryCount((count) => count + 1)}
                      >
                        Retry
                      </button>
                    </div>
                  ) : null}

                  {cios.map((c, idx) => {
                    const availableSubcategories = subcategories.filter(
                      (subcategory) => subcategory.categoryId === c.category,
                    );
                    const subcategoryOptions = availableSubcategories.map((subcategory) => ({
                      value: subcategory.id,
                      label: subcategory.name,
                    }));
                    const isSubcategoryDisabled =
                      !c.category ||
                      areNominationOptionsLoading ||
                      Boolean(nominationOptionsError) ||
                      availableSubcategories.length === 0;

                    return (
                      <div key={idx} className="nominate-cio-block">
                        <div className="nominate-cio-top">
                          <strong className="nominate-cio-title">ICT Vendor {idx + 1}</strong>
                          {cios.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeCio(idx)}
                              className="nominate-remove-btn"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <div className="nominate-cio-grid">
                          <div className="nominate-label">
                            <span>Recommended ICT Vendor by Category *</span>
                            <NominationSelect
                              id={`nomination-category-${idx}`}
                              ariaLabel="Recommended ICT Vendor by Category"
                              value={c.category}
                              onChange={(category) => updateCioCategory(idx, category)}
                              options={categoryOptions}
                              placeholder={
                                areNominationOptionsLoading
                                  ? 'Loading categories...'
                                  : categories.length === 0
                                    ? 'No categories available'
                                    : 'Select Category'
                              }
                              disabled={
                                areNominationOptionsLoading ||
                                Boolean(nominationOptionsError) ||
                                categories.length === 0
                              }
                            />
                            {errors.cios?.[idx]?.category && (
                              <div className="registration-error">{errors.cios[idx].category}</div>
                            )}
                          </div>

                          <div className="nominate-label">
                            <span>Subcategory *</span>
                            <NominationSelect
                              id={`nomination-subcategory-${idx}`}
                              ariaLabel="Subcategory"
                              value={c.subcategory}
                              onChange={(subcategory) => updateCio(idx, 'subcategory', subcategory)}
                              options={subcategoryOptions}
                              placeholder={
                                areNominationOptionsLoading
                                  ? 'Loading subcategories...'
                                  : !c.category
                                    ? 'Select Category First'
                                    : availableSubcategories.length === 0
                                      ? 'No subcategories available'
                                      : 'Select Subcategory'
                              }
                              disabled={isSubcategoryDisabled}
                            />

                            {errors.cios?.[idx]?.subcategory && (
                              <div className="registration-error">
                                {errors.cios[idx].subcategory}
                              </div>
                            )}
                          </div>

                          <label className="nominate-label">
                            ICT Vendor Contact Name *
                            <input
                              value={c.name}
                              onChange={(e) =>
                                updateCio(idx, 'name', e.target.value.replace(/[^A-Za-z\s]/g, ''))
                              }
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.name && (
                              <div className="registration-error">{errors.cios[idx].name}</div>
                            )}
                          </label>

                          <label className="nominate-label">
                            ICT Company Name *
                            <input
                              value={c.company}
                              onChange={(e) => updateCio(idx, 'company', e.target.value)}
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.company && (
                              <div className="registration-error">{errors.cios[idx].company}</div>
                            )}
                          </label>

                          <label
                            className="nominate-label"
                            htmlFor={`nomination-vendor-${idx}-country-code`}
                          >
                            Country Code
                            <CountryCodeSelect
                              id={`nomination-vendor-${idx}-country-code`}
                              className="nominate-input-field"
                              value={c.country}
                              sortAlphabetically
                              onChange={(country) =>
                                setCios((entries) =>
                                  entries.map((entry, index) =>
                                    index === idx ? { ...entry, country: country ?? 'IN' } : entry,
                                  ),
                                )
                              }
                            />
                          </label>

                          <label className="nominate-label">
                            Contact Number
                            <input
                              type="tel"
                              inputMode="numeric"
                              value={c.mobile}
                              onChange={(e) =>
                                updateCio(
                                  idx,
                                  'mobile',
                                  e.target.value.replace(/[^0-9]/g, '').slice(0, 15),
                                )
                              }
                              maxLength={15}
                              placeholder="9XXXXXXXX0"
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.mobile && (
                              <div className="registration-error">{errors.cios[idx].mobile}</div>
                            )}
                          </label>

                          <label className="nominate-label">
                            Contact Email *
                            <input
                              type="email"
                              value={c.email}
                              onChange={(e) => updateCio(idx, 'email', e.target.value)}
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.email && (
                              <div className="registration-error">{errors.cios[idx].email}</div>
                            )}
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </fieldset>

                <div className="nominate-add-wrap">
                  <button
                    type="button"
                    onClick={addCio}
                    disabled={isSubmitting || cios.length >= maxCios}
                    className="nominate-btn nominate-btn-add"
                  >
                    + Add CIO
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* INLINE STATUS WARNING BOX */}
        {status && (
          <p
            className="registration-status"
            style={{
              marginTop: '15px',
              marginBottom: '15px',
              color: 'red',
              textAlign: 'center',
            }}
            role="alert"
          >
            {status}
          </p>
        )}

        <div className="nominate-submit-row">
          {/* INLINE STATUS WARNING BOX */}
          {/* {status && (
            <p
              className="registration-status"
              style={{ marginBottom: '15px', color: 'red' }}
              role="alert"
            >
              {status}
            </p>
          )} */}

          <button
            type="submit"
            form="nominate-form"
            className="nominate-btn nominate-btn-primary nominate-submit"
            aria-label="Submit nomination"
            aria-busy={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>

          {/* <small className="nominate-submit-note">
            By submitting you agree that nominated CIOs will be contacted. All nominations are
            confidential.
          </small> */}
        </div>
      </section>
    </main>
  );
}
