'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCountryCallingCode } from 'libphonenumber-js';
import { type Country } from 'react-phone-number-input';
import CountryCodeSelect from '@/components/CountryCodeSelect';
import {
  getNominationCategories,
  getNominationStatus,
  getNominationSubcategories,
  submitNomination,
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
  const [defaultCategoryId, setDefaultCategoryId] = useState('');
  const [defaultSubcategoryId, setDefaultSubcategoryId] = useState('');

  const maxCios = 10;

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

    Promise.all([getNominationCategories(), getNominationSubcategories()])
      .then(([categories, subcategories]) => {
        if (!isCurrent) return;

        const category = categories[0];
        const subcategory =
          subcategories.find((item) => item.categoryId === category?.id) ?? subcategories[0];

        setDefaultCategoryId(category?.id ?? '');
        setDefaultSubcategoryId(subcategory?.id ?? '');
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setStatus(error instanceof Error ? error.message : 'Unable to load nomination defaults.');
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [isNominationOpen]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[A-Za-z\s]+$/;

    const nextErrors: FormErrors = {};
    let hasErrors = false;

    /* NOMINATOR VALIDATIONS */
    if (!nominatorName.trim()) {
      nextErrors.nominatorName = 'Nominator name is required.';
      hasErrors = true;
    } else if (!nameRegex.test(nominatorName)) {
      nextErrors.nominatorName = 'Only alphabets are allowed.';
      hasErrors = true;
    }

    if (!nominatorCompany.trim()) {
      nextErrors.nominatorCompany = 'Nominator Company name is required.';
      hasErrors = true;
    }

    if (!nominatorCity.trim()) {
      nextErrors.nominatorCity = 'Nominator City is required.';
      hasErrors = true;
    }

    if (!nominatorEmail.trim()) {
      nextErrors.nominatorEmail = 'Nominator Email is required.';
      hasErrors = true;
    } else if (!emailRegex.test(nominatorEmail)) {
      nextErrors.nominatorEmail = 'Enter a valid email.';
      hasErrors = true;
    }

    if (nominatorContact && !/^\d{10}$/.test(nominatorContact)) {
      nextErrors.nominatorContact = 'Enter a valid 10-digit phone number.';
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

      if (!c.name.trim()) {
        currentCioErrors.name = 'Team Member Name is required.';
        hasErrors = true;
      } else if (!nameRegex.test(c.name)) {
        currentCioErrors.name = 'Only alphabets are allowed.';
        hasErrors = true;
      }

      if (!c.company.trim()) {
        currentCioErrors.company = 'Team Member Company Name is required.';
        hasErrors = true;
      }

      if (!c.email.trim()) {
        currentCioErrors.email = 'Team Member Email is required.';
        hasErrors = true;
      } else if (!emailRegex.test(c.email)) {
        currentCioErrors.email = 'Enter a valid email address.';
        hasErrors = true;
      }

      if (c.mobile && !/^\d{10}$/.test(c.mobile)) {
        currentCioErrors.mobile = 'Enter a valid 10-digit mobile number.';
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
      let categoryId = defaultCategoryId;
      let subCategoryId = defaultSubcategoryId;

      if (!categoryId || !subCategoryId) {
        const [categories, subcategories] = await Promise.all([
          getNominationCategories(),
          getNominationSubcategories(),
        ]);
        const category = categories[0];
        const subcategory =
          subcategories.find((item) => item.categoryId === category?.id) ?? subcategories[0];

        categoryId = category?.id ?? '';
        subCategoryId = subcategory?.id ?? '';
      }

      if (!categoryId || !subCategoryId) {
        throw new Error('No active nomination category or subcategory is available.');
      }

      await submitNomination({
        nominatorName: nominatorName.trim(),
        nominatorCompany: nominatorCompany.trim(),
        nominatorCity: nominatorCity.trim(),
        nominatorCountryCode: `+${getCountryCallingCode(nominatorCountry)}`,
        nominatorEmail: nominatorEmail.trim(),
        nominatorPhone: nominatorContact,
        nominees: cios.map((cio) => ({
          categoryId,
          subCategoryId,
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
          <div className="nomination-status-actions">
            <button type="button" onClick={() => setStatusRetryCount((count) => count + 1)}>
              Try again
            </button>
            <button type="button" onClick={() => window.location.reload()}>
              Reload
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (isNominationOpen === null) {
    return (
      <main className="nominate-page-container nominate-page-loader" aria-live="polite">
        <div
          className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
          role="status"
          aria-label="Loading nomination page"
        />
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
        <div className="nominate-introduction">
          <h1>LeaderNext 2026</h1>
          <section className="nominate-introduction-panel">
            <h2>
              Nominations are &quot;NOW OPEN&quot; for the Most Preferred and Promising Senior IT
              Executives of YOUR Team.
            </h2>
            <div className="nominate-introduction-content">
              <p>
                Your nomination can play a pivotal role in recognizing and empowering the future IT
                leaders within your team, giving them the opportunity to qualify for the prestigious
                LeaderNext Awards and gain well-deserved visibility for their outstanding
                contributions.
              </p>
              <p>Nominators may recommend multiple team members for LeaderNext.</p>
              <p>
                As part of our process and governance framework, once you submit the nomination
                details, three automated email notifications will be triggered:
              </p>
              <ol>
                <li>
                  To the LeaderNext (CORE Media) team, informing them of your nominations along with
                  complete details.
                </li>
                <li>To you, summarizing all the nominations submitted.</li>
                <li>
                  To each nominated team member individually, informing them of their nomination for
                  LeaderNext.
                </li>
              </ol>
            </div>
          </section>
          <section className="nominate-introduction-panel nominate-notes-panel">
            <h2>Please note</h2>
            <ol>
              <li>
                All nominations are treated as strictly confidential and will not be shared or
                displayed in any private or public forum.
              </li>
              <li>Senior IT and Digital Executives are welcome to self-nominate.</li>
              <li>
                For ICT vendors, there is no commercial commitment, sponsorship requirement, or
                obligation associated with submitting nominations.
              </li>
            </ol>
          </section>
        </div>

        <div className="nominate-wrapper">
          <div className="nominate-card">
            <div className="nominate-card-header">NOMINATION FORM</div>

            <div className="nominate-card-body">
              <p className="nominate-sub">
                You can nominate up to 10 <strong>&quot;INFLUENTIAL&quot; </strong> ICT Leaders by
                clicking on the &quot;Add Team Member&quot; button.
              </p>

              <form id="nominate-form" onSubmit={handleSubmit} className="nominate-form" noValidate>
                <fieldset className="nominate-fieldset" disabled={isSubmitting}>
                  <legend className="nominate-legend">Nominator details</legend>

                  {/* NOMINATOR NAME */}
                  <label className="nominate-label">
                    Name of the Nominator *
                    <input
                      value={nominatorName}
                      onChange={(e) => {
                        setNominatorName(e.target.value.replace(/[^A-Za-z\s]/g, ''));
                        if (errors.nominatorName)
                          setErrors({ ...errors, nominatorName: undefined });
                      }}
                      placeholder="Enter Name of the Nominator"
                      className="nominate-input-field"
                    />
                    {errors.nominatorName && (
                      <div className="registration-error">{errors.nominatorName}</div>
                    )}
                  </label>

                  {/* COMPANY */}
                  <label className="nominate-label">
                    Name of the Nominator&apos;s Company *
                    <input
                      value={nominatorCompany}
                      onChange={(e) => {
                        setNominatorCompany(e.target.value);
                        if (errors.nominatorCompany)
                          setErrors({ ...errors, nominatorCompany: undefined });
                      }}
                      placeholder="Enter Name of the Nominator's Company"
                      className="nominate-input-field"
                    />
                    {errors.nominatorCompany && (
                      <div className="registration-error">{errors.nominatorCompany}</div>
                    )}
                  </label>

                  {/* CITY */}
                  <label className="nominate-label">
                    Nominator City *
                    <input
                      value={nominatorCity}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                        setNominatorCity(value);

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
                    Nominator Email ID *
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
                    Nominator Contact Number
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={nominatorContact}
                      onChange={(e) => {
                        setNominatorContact(e.target.value.replace(/[^0-9]/g, '').slice(0, 10));
                        if (errors.nominatorContact)
                          setErrors({ ...errors, nominatorContact: undefined });
                      }}
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="9XXXXXXXX0"
                      className="nominate-input-field"
                    />
                    {errors.nominatorContact && (
                      <div className="registration-error">{errors.nominatorContact}</div>
                    )}
                  </label>
                </fieldset>
                <br />
                <fieldset className="nominate-fieldset" disabled={isSubmitting}>
                  <legend className="nominate-legend">
                    You can nominate up to {maxCios} &quot;INFLUENTIAL&quot; ICT Leaders
                  </legend>

                  {cios.map((c, idx) => {
                    return (
                      <div key={idx} className="nominate-cio-block">
                        <div className="nominate-cio-top">
                          <strong className="nominate-cio-title">ICT Leader {idx + 1}</strong>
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
                          {/* <div className="nominate-label">
                            <span>Team Member Contact Name *</span>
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
                          </div> */}

                          {/* <div className="nominate-label">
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
                          </div> */}

                          <label className="nominate-label">
                            Team Member Contact Name *
                            <input
                              value={c.name}
                              onChange={(e) =>
                                updateCio(idx, 'name', e.target.value.replace(/[^A-Za-z\s]/g, ''))
                              }
                              placeholder="Enter Name of the Team Member"
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.name && (
                              <div className="registration-error">{errors.cios[idx].name}</div>
                            )}
                          </label>

                          <label className="nominate-label">
                            Team Member Company Name *
                            <input
                              value={c.company}
                              onChange={(e) => updateCio(idx, 'company', e.target.value)}
                              placeholder="Enter Name of the Team Member's Company"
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
                            Mobile Number
                            <input
                              type="tel"
                              inputMode="numeric"
                              value={c.mobile}
                              onChange={(e) =>
                                updateCio(
                                  idx,
                                  'mobile',
                                  e.target.value.replace(/[^0-9]/g, '').slice(0, 10),
                                )
                              }
                              maxLength={10}
                              pattern="[0-9]{10}"
                              placeholder="9XXXXXXXX0"
                              className="nominate-input-field"
                            />
                            {errors.cios?.[idx]?.mobile && (
                              <div className="registration-error">{errors.cios[idx].mobile}</div>
                            )}
                          </label>

                          <label className="nominate-label">
                            Team Member Email *
                            <input
                              type="email"
                              value={c.email}
                              onChange={(e) => updateCio(idx, 'email', e.target.value)}
                              placeholder="abc@abc.com"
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
                <div className="nominate-submit-row nominate-submit-row--inside-card">
                  <button
                    type="submit"
                    className="nominate-btn nominate-btn-primary nominate-submit"
                    aria-label="Submit nomination"
                    aria-busy={isSubmitting}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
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
            }}
            role="alert"
          >
            {status}
          </p>
        )}

        <div className="nominate-submit-row nominate-back-row">
          <Link href="/" className="form-back-link">
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </Link>

          {/* <small className="nominate-submit-note">
            By submitting you agree that nominated CIOs will be contacted. All nominations are
            confidential.
          </small> */}
        </div>
      </section>
    </main>
  );
}
