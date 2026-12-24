import { useState } from 'react';

export interface ChangelogItem {
  id: string;
  title: string;
  date: string;
  version?: string;
  tags: string[];
  summary: string;
}

interface Props {
  entries: ChangelogItem[];
  tags: string[];
}

export default function ChangelogFilter({ entries, tags }: Props) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const visibleEntries =
    activeTag === null
      ? entries
      : entries.filter((entry) => entry.tags.includes(activeTag));

  const handleTagClick = (tag: string) => {
    setActiveTag((current) => (current === tag ? null : tag));
  };

  return (
    <section aria-label="Changelog entries">
      <div
        role="group"
        aria-label="Filter changelog by tag"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '1.5rem',
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          aria-pressed={activeTag === null}
          style={{
            padding: '0.375rem 0.75rem',
            cursor: 'pointer',
            fontWeight: activeTag === null ? 600 : 400,
          }}
        >
          All ({entries.length})
        </button>
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          const count = entries.filter((entry) => entry.tags.includes(tag)).length;

          return (
            <button
              key={tag}
              type="button"
              onClick={() => handleTagClick(tag)}
              aria-pressed={isActive}
              style={{
                padding: '0.375rem 0.75rem',
                cursor: 'pointer',
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {tag} ({count})
            </button>
          );
        })}
      </div>

      {visibleEntries.length === 0 ? (
        <p>No changelog entries found for tag "{activeTag}".</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1.25rem' }}>
          {visibleEntries.map((entry) => (
            <li key={entry.id}>
              <article>
                <header>
                  <h2>
                    {entry.version ? `v${entry.version} — ${entry.title}` : entry.title}
                  </h2>
                  <p>
                    <time dateTime={entry.date}>{entry.date}</time>
                  </p>
                </header>
                {entry.summary && <p>{entry.summary}</p>}
                {entry.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.875rem',
                          padding: '0.125rem 0.5rem',
                          border: '1px solid currentColor',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
