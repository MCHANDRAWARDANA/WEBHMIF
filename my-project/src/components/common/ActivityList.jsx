import { useState } from "react";
import { activityCategories } from "../../data/activities";
import ActivityPoster from "./ActivityPoster";
import "./ActivityList.css";

function compareActivities(a, b, order) {
  if (order === "az") return a.title.localeCompare(b.title, "id");

  // Undated posters stay last in both chronological orders.
  if (!a.dateStart) return b.dateStart ? 1 : 0;
  if (!b.dateStart) return -1;
  const difference = a.dateStart.localeCompare(b.dateStart);
  return order === "terlama" ? difference : -difference;
}

export default function ActivityList({ items, sortLabel }) {
  const [selected, setSelected] = useState("Semua");
  const [sortOrder, setSortOrder] = useState("terbaru");
  const categories = activityCategories.filter(({ label }) =>
    items.some((item) => item.category === label),
  );
  const visibleItems = items.filter(
    (item) => selected === "Semua" || item.category === selected,
  );
  if (sortLabel) {
    visibleItems.sort((a, b) => compareActivities(a, b, sortOrder));
  }

  return (
    <div className="activity-list">
      <div className="activity-toolbar">
        <div className="activity-filters" role="group" aria-label="Filter departemen">
          <button
            type="button"
            aria-pressed={selected === "Semua"}
            onClick={() => setSelected("Semua")}
          >
            Semua
          </button>
          {categories.map(({ label, bg, text }) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === label}
              style={{ backgroundColor: bg, color: text }}
              onClick={() => setSelected(label)}
            >
              {label}
            </button>
          ))}
        </div>
        {sortLabel && (
          <select
            className="activity-sort"
            aria-label={sortLabel}
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="terbaru">Terbaru</option>
            <option value="terlama">Terlama</option>
            <option value="az">Judul A–Z</option>
          </select>
        )}
      </div>

      <div className="activity-grid">
        {visibleItems.map((item) => (
          <article className="activity-card scroll-reveal" key={item.id}>
            <ActivityPoster activity={item} />
            <div className="activity-card-body">
              <div className="activity-card-meta">
                <span>{item.category}</span>
                {item.dateLabel && <time dateTime={item.dateStart}>{item.dateLabel}</time>}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
