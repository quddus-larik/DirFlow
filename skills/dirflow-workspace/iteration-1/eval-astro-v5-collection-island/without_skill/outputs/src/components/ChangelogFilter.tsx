import { useMemo, useState } from 'react';
import './ChangelogFilter.css';

export interface ChangelogEntry {
  id: string;
  title: string;
  date: string;
  formattedDate: string;
  version?: string;
  tags: string[];
  summary: string;
  bodyHtml?: string;
}

interface ChangelogFilterProps {
  entries: ChangelogEntry[];
}

export default function ChangelogFilter({ entries }: ChangelogFilterProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      for (const tag of entry.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (selectedTag === null) {
      return entries;
    }
    return entries.filter((entry) => entry.tags.includes(selectedTag));
  }, [entries, selectedTag]);

  const handleTagClick = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  return (
    <section className="cl-root" aria-label="Changelog entries">
      {tagCounts.length > 0 && (
        <nav className="cl-filter-bar" aria-label="Filter changelog entries by tag">
          <button
            type="button"
            className={selectedTag === null ? 'cl-tag-btn cl-tag-btn--active' : 'cl-tag-btn'}
            aria-pressed={selectedTag === null}
            onClick={() => setSelectedTag(null)}
          >
            All <span className="cl-tag-count">{entries.length}</span>
          </button>

          {tagCounts.map(([tag, count]) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                className={isActive ? 'cl-tag-btn cl-tag-btn--active' : 'cl-tag-btn'}
                aria-pressed={isActive}
                onClick={() => handleTagClick(tag)}
              >
                {tag} <span className="cl-tag-count">{count}</span>
              </button>
            );
          })}
        </nav>
      )}

      <p className="cl-status" role="status" aria-live="polite">
        {selectedTag === null
          ? `Showing all ${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`
          : `Showing ${filteredEntries.length} of ${entries.length} entries tagged "${selectedTag}"`}
      </p>

      {filteredEntries.length === 0 ? (
        <div className="cl-empty">
          <p>No changelog entries match this tag.</p>
          {selectedTag !== null && (
            <button
              type="button"
              className="cl-tag-btn"
              onClick={() => setSelectedTag(null)}
            >
              Show all entries
            </button>
          )}
        </div>
      ) : (
        <ol className="cl-list">
          {filteredEntries.map((entry) => (
            <li key={entry.id} className="cl-entry">
              <article>
                <header className="cl-entry-header">
                  <div className="cl-entry-meta">
                    <time dateTime={entry.date}>{entry.formattedDate}</time>
                    {entry.version && <span className="cl-version">v{entry.version}</span>}
                  </div>
                  <h2 className="cl-entry-title">{entry.title}</h2>
                </header>

                <p className="cl-entry-summary">{entry.summary}</p>

                {entry.bodyHtml && (
                  <div
                    className="cl-entry-body"
                    dangerouslySetInnerHTML={{ __html: entry.bodyHtml }}
                  />
                )}

                {entry.tags.length > 0 && (
                  <ul className="cl-entry-tags" aria-label="Entry tags">
                    {entry.tags.map((tag) => {
                      const isActive = selectedTag === tag;
                      return (
                        <li key={tag}>
                          <button
                            type="button"
                            className={isActive ? 'cl-pill cl-pill--active' : 'cl-pill'}
                            aria-pressed={isActive}
                            onClick={() => handleTagClick(tag)}
                          >
                            {tag}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
