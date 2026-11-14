"use client";

import { useEffect, useRef, useState } from "react";

import { availableOptions } from "@/lib/search.mjs";

import {
  ChevronIcon,
  CloseIcon,
  SearchIcon,
} from "./Icons";

export default function TagFilter({
  category,
  recipes,
  selected,
  onSelect,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const root = useRef(null);
  const trigger = useRef(null);
  const input = useRef(null);

  const options = availableOptions(
    recipes,
    category.key,
    selected,
    query
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    input.current?.focus();

    const outside = (event) => {
      if (!root.current?.contains(event.target)) {
        setOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("pointerdown", outside);

    return () => {
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  function close() {
    setOpen(false);
    setQuery("");
    trigger.current?.focus();
  }

  return (
    <div
      className={`tag-filter ${open ? "is-open" : ""}`}
      ref={root}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setQuery("");
        }
      }}
    >
      <button
        type="button"
        className="filter-trigger"
        ref={trigger}
        aria-expanded={open}
        aria-controls={`filter-${category.key}`}
        onClick={() => {
          setOpen(!open);
          setQuery("");
        }}
      >
        {category.label}
        <ChevronIcon />
      </button>

      {open && (
        <div
          className="filter-panel"
          id={`filter-${category.key}`}
        >
          <div className="filter-search">
            <input
              ref={input}
              aria-label={
                `Rechercher dans les ${category.label.toLowerCase()}`
              }
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            {query && (
              <button
                type="button"
                aria-label="Effacer le filtre"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                <CloseIcon />
              </button>
            )}

            <SearchIcon />
          </div>

          <ul className="filter-options">
            {options.map((value) => (
              <li key={value}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect({
                      category: category.key,
                      value,
                    });

                    close();
                  }}
                >
                  {value}
                </button>
              </li>
            ))}

            {!options.length && (
              <li className="no-options">
                Aucun élément disponible
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}