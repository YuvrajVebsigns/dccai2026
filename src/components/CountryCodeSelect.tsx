'use client';

import { useMemo } from 'react';
import en from 'react-phone-number-input/locale/en.json';
import { getCountries, getCountryCallingCode, type Country } from 'react-phone-number-input';

type CountryCodeSelectProps = {
  value: Country | undefined;
  onChange: (country: Country | undefined) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  sortAlphabetically?: boolean;
};

export function getDialCodeFromCountry(country: Country | undefined): string {
  if (!country) return '';
  try {
    return `+${getCountryCallingCode(country)}`;
  } catch {
    return '';
  }
}

export default function CountryCodeSelect({
  value,
  onChange,
  disabled,
  id,
  className,
  sortAlphabetically = false,
}: CountryCodeSelectProps) {
  const options = useMemo(() => {
    const countries = getCountries().map((country: Country) => {
      const dialCode = getDialCodeFromCountry(country);
      const countryName = (en as Record<string, string>)[country] ?? country;
      return {
        country,
        countryName,
        label: `${countryName} (${dialCode})`,
      };
    });

    if (sortAlphabetically) {
      countries.sort((first, second) =>
        first.countryName.localeCompare(second.countryName, 'en', { sensitivity: 'base' }),
      );
    }

    return countries;
  }, [sortAlphabetically]);

  return (
    <select
      id={id}
      className={['registration-country-select', className].filter(Boolean).join(' ')}
      value={value ?? ''}
      disabled={disabled}
      onChange={(e) => {
        const next = e.target.value as Country;
        onChange(next || undefined);
      }}
    >
      <option value="" disabled>
        Select country code
      </option>
      {options.map(({ country, label }: { country: Country; label: string }) => (
        <option key={country} value={country}>
          {label}
        </option>
      ))}
    </select>
  );
}
