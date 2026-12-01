'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

export type NominationSelectOption = {
  value: string;
  label: string;
};

type NominationSelectProps = {
  id: string;
  ariaLabel: string;
  value: string;
  options: NominationSelectOption[];
  placeholder: string;
  disabled?: boolean;
  required?: boolean;
  onChange: (value: string) => void;
};

export default function NominationSelect({
  id,
  ariaLabel,
  value,
  options,
  placeholder,
  disabled = false,
  required = false,
  onChange,
}: NominationSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLUListElement>(null);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (disabled || options.length === 0) setIsOpen(false);
  }, [disabled, options.length]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;

    optionsRef.current
      ?.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  const openMenu = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    if (disabled || options.length === 0) return;

    setActiveIndex(index);
    setIsOpen(true);
  };

  const selectOption = (index: number) => {
    const option = options[index];
    if (!option) return;

    onChange(option.value);
    setActiveIndex(index);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || options.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setActiveIndex((index) => (index + 1) % options.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        openMenu(options.length - 1);
      } else {
        setActiveIndex((index) => (index - 1 + options.length) % options.length);
      }
      return;
    }

    if (event.key === 'Home' && isOpen) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === 'End' && isOpen) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
      return;
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === 'Tab' && isOpen) {
      setIsOpen(false);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        selectOption(activeIndex);
      }
    }
  };

  return (
    <div className="nomination-select" ref={containerRef}>
      <button
        id={id}
        type="button"
        role="combobox"
        className={`nomination-select-trigger${isOpen ? ' nomination-select-trigger--open' : ''}`}
        aria-label={ariaLabel}
        aria-required={required}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? `${id}-options` : undefined}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined
        }
        disabled={disabled}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
      >
        <span className={selectedOption ? '' : 'nomination-select-placeholder'}>
          {selectedOption?.label ?? placeholder}
        </span>
        <span
          className={`nomination-select-chevron${isOpen ? ' nomination-select-chevron--open' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <ul
          className="nomination-select-options"
          id={`${id}-options`}
          role="listbox"
          ref={optionsRef}
        >
          {options.map((option, index) => (
            <li
              aria-selected={option.value === value}
              className={`nomination-select-option${activeIndex === index ? ' nomination-select-option--active' : ''}`}
              data-option-index={index}
              id={`${id}-option-${index}`}
              key={option.value}
              role="option"
              onClick={() => selectOption(index)}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
