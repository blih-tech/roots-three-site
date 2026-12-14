import styles from "./typography.module.css";

const weights = [300, 400, 500, 700, 900];
const englishWeights = ["Light", "Regular", "Medium", "Bold", "Black"];
const amharicWeights = ["ቀላላ", "መደበኛ", "መካከለኛ", "ደማቅ", "ወፍራም"];
const englishGlyphs = ["0123456789", "$Ø£¥@#?¿!¡", "www+-▪=", "VIP%&©Ω"];
const amharicGlyphs = ["፩፪፫፬፭፮፯፰፱", "$€£¥@#?¿!¡", "ቢየጡ+−×÷=", "ሉጨጬ%&©Ω"];

function TypefaceSheet({
  name,
  language,
  code,
  description,
  family,
  dark = false,
  lines,
  weight = 700,
  weightSample = false,
}) {
  const lang = code === "AM" ? "am" : "en";
  return (
    <article className={`${styles.sheet} ${dark ? styles.dark : styles.light}`}>
      <div className={styles.meta}>
        <div className={styles.sectionLabel}>
          THE TYPEFACE<span>Roots Three ®</span>
        </div>
        <div className={styles.usage}>
          <span className={styles.usageLabel}>Typeface usage</span>
          <h3>
            {language}
            <span>{name}</span>
          </h3>
        </div>
        <span className={styles.languageCode} aria-hidden="true">
          {code}
        </span>
      </div>
      <div className={styles.content}>
        {description && <p className={styles.description}>{description}</p>}
        {weightSample ? (
          <div className={`${styles.weightGrid} ${family}`} lang={lang}>
            {[false, true].map((muted) => (
              <div
                key={String(muted)}
                className={muted ? styles.muted : styles.weightColumn}
                aria-hidden={muted || undefined}
              >
                {lines.map((line, index) => (
                  <div key={line} style={{ fontWeight: weights[index] }}>
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`${styles.glyphs} ${family}`}
            lang={lang}
            style={{ fontWeight: weight }}
          >
            {lines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function TypographySection() {
  return (
    <section className={`panel ${styles.typography}`} id="typography">
      <div className="panel-heading">
        <span className="eyebrow">03 / The typeface</span>
        <h1>Typography.</h1>
        <p className="intro">
          The Roots Three type system for English and Amharic, from display
          headlines to digital and print applications.
        </p>
      </div>
      <div className={styles.sheets}>
        <TypefaceSheet
          name="Helvetica Now Display"
          language="English"
          code="EN"
          family={styles.helvetica}
          weightSample
          lines={englishWeights}
          description="Helvetica Now Display is our primary display typeface for headlines, titles and subheadings. Its clean lines, neutral character and clear weight hierarchy support the brand's minimalist approach."
        />
        <TypefaceSheet
          name="Helvetica Now Display"
          language="English"
          code="EN"
          family={styles.helvetica}
          dark
          lines={englishGlyphs}
          weight={900}
        />
        <TypefaceSheet
          name="Plus Jakarta Sans"
          language="English"
          code="EN"
          family={styles.jakarta}
          dark
          lines={englishGlyphs}
          weight={600}
        />
        <TypefaceSheet
          name="Noto Sans Ethiopic"
          language="Amharic"
          code="AM"
          family={styles.notoSans}
          weightSample
          lines={amharicWeights}
          description="Noto Sans Ethiopic supports the unique characters of the Ethiopic script. Its clean sans-serif design and range of weights provide readability and flexibility across digital and print applications."
        />
        <TypefaceSheet
          name="Noto Serif Ethiopic"
          language="Amharic"
          code="AM"
          family={styles.notoSerif}
          dark
          lines={amharicGlyphs}
          weight={700}
        />
      </div>
    </section>
  );
}
