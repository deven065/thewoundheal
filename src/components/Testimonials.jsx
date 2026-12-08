import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { business, testimonials } from '../data/site.js';

// Hidden until real reviews are added to `testimonials` in src/data/site.js.
export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section className="section" id="reviews">
      <div className="container">
        <SectionHead kicker="Families we've cared for" title="What patients and families say" />
        <div className="reviews-grid">
          {testimonials.map((t) => (
            <figure className="review reveal" key={t.name + t.quote.slice(0, 20)}>
              <svg className="review-mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.5 6C6.5 7 5 9.5 5 13v5h5v-5H7.5c0-2.2 1-3.6 2.8-4.4zm9 0c-3 1-4.5 3.5-4.5 7v5h5v-5h-2.5c0-2.2 1-3.6 2.8-4.4z" />
              </svg>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.detail && <span>{t.detail}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {business.reviewsUrl && (
          <p className="reviews-more">
            <a href={business.reviewsUrl} target="_blank" rel="noopener">Read more reviews on Google <Icon name="arrow" /></a>
          </p>
        )}
      </div>
    </section>
  );
}
