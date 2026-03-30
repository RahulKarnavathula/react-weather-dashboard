import React, { FormEvent, useState } from 'react';
import styles from './SearchBar.module.css';

interface Props { onSearch: (city: string) => void; }

export const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) { onSearch(trimmed); setValue(''); }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} role="search">
      <input
        className={styles.input}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search city... e.g. Hyderabad"
        aria-label="Search for a city"
      />
      <button className={styles.btn} type="submit" aria-label="Search">
        &#128269;
      </button>
    </form>
  );
};
