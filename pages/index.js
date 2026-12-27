import Head from 'next/head';
import Image from 'next/image';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import styles from '../styles/Home.module.css';
import { getSortedPostsData } from '../lib/posts';
import Link from 'next/link';
import Date from '../components/date';
import Arrow from '../components/arrow';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return { props: { allPostsData } };
}

const researchThreads = [
  {
    label: 'Computation',
    title: 'Where do the limits of computation come from?',
    description: 'How hardware, numerical computation, and model architecture interact. Is the limiting factor physical, algorithmic, or economic?',
  },
  {
    label: 'Systems',
    title: 'What fails as a system grows?',
    description: 'How software behaves at scale: correctness, latency, concurrency, and the trade-offs that emerge when real users depend on it.',
  },
  {
    label: 'Economics',
    title: 'How does technical innovation become a durable business?',
    description: 'Monetization, distribution, unit economics, and the relationship between creating value for users and capturing value as a business.',
  },
];

const workContext = {
  'years-old-bug': 'Soothe · A database race condition that created extra paid appointments.',
  'scaling-brave-creators': 'Brave · Scaling a creator platform to a million users.',
};

function groupWritings(writings) {
  const groups = [];
  const seriesMap = new Map();

  for (const post of writings) {
    if (post.series) {
      if (!seriesMap.has(post.series)) {
        const group = { type: 'series', series: post.series, entries: [] };
        seriesMap.set(post.series, group);
        groups.push(group);
      }
      seriesMap.get(post.series).entries.push(post);
    } else {
      groups.push({ type: 'standalone', entries: [post] });
    }
  }

  for (const group of groups) {
    if (group.type === 'series') {
      group.entries.sort((a, b) => {
        const orderA = typeof a.series_order === 'number' ? a.series_order : Number.MAX_SAFE_INTEGER;
        const orderB = typeof b.series_order === 'number' ? b.series_order : Number.MAX_SAFE_INTEGER;
        if (orderA !== orderB) return orderA - orderB;
        return (a.date || '').localeCompare(b.date || '');
      });
    }
  }

  return groups;
}

function EntryList({ entries, showWorkContext = false, showSeriesOrder = false }) {
  return (
    <ul className={utilStyles.list}>
      {entries.map(({ id, date, title, short_title, summary, series_order }, index) => {
        const displayTitle = showSeriesOrder && short_title ? short_title : title;
        const contextText = summary || (showWorkContext && workContext[id]);
        const orderLabel = showSeriesOrder ? String(series_order ?? index + 1).padStart(2, '0') : null;
        return (
          <li className={utilStyles.listItem} key={id}>
            <Link href={`/posts/${id}`} className={utilStyles.entryLink}>
              <div className={showSeriesOrder ? styles.seriesEntryBody : undefined}>
                {orderLabel && <span className={styles.seriesEntryIndex} aria-hidden="true">{orderLabel}</span>}
                <div>
                  <h3>{displayTitle}</h3>
                  {contextText && <p className={styles.workContext}>{contextText}</p>}
                  {date && <span className={utilStyles.lightText}><Date dateString={date} /></span>}
                </div>
              </div>
              <span className={utilStyles.entryArrow}><Arrow /></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function SectionLabel({ number, children }) {
  return (
    <p className={styles.eyebrow}><span className={styles.sectionNumber}>{number}</span> / {children}</p>
  );
}

export default function Home({ allPostsData }) {
  const writings = allPostsData.filter(item => item.post_type === 'writing' && item.visible === 'true');
  const writingGroups = groupWritings(writings);
  const projects = allPostsData.filter(item => item.post_type === 'project' && item.visible === 'true');
  return (
    <Layout home>
      <Head><title>{siteTitle}</title></Head>

      <section className={styles.hero} aria-labelledby="intro-heading">
        <p className={styles.eyebrow}>Computation · Systems · Economics</p>
        <h1 id="intro-heading">What makes computation valuable?</h1>
        <p className={styles.lead}>
          I’m interested in the limits of computation, the design of reliable software systems,
          and how technical innovation translates into economic value.
        </p>
        <p className={styles.intro}>My work spans mobile platforms, browsers, backend systems, and data analytics.</p>
      </section>

      <section className={styles.section} id="questions" aria-labelledby="questions-heading">
        <SectionLabel number="01">Questions</SectionLabel>
        <h2 id="questions-heading" className={styles.sectionTitle}>Problems I find interesting.</h2>
        <ol className={styles.threads}>
          {researchThreads.map((thread, index) => (
            <li key={thread.label} className={styles.thread}>
              <span className={styles.threadIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <p className={styles.threadLabel}>{thread.label}</p>
                <h3>{thread.title}</h3>
                <p>{thread.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} id="writing" aria-labelledby="writing-heading">
        <SectionLabel number="02">Notes</SectionLabel>
        <h2 id="writing-heading" className={styles.sectionTitle}>Technical writing.</h2>
        <p className={styles.sectionDescription}>Explorations of hardware, machine learning, and software engineering.</p>
        {writingGroups.length ? (
          writingGroups.map((group, idx) => (
            <div key={group.type === 'series' ? group.series : `standalone-${idx}`} className={styles.writingGroup}>
              {group.type === 'series' && (
                <p className={styles.seriesHeading}>
                  Series · {group.series} · {group.entries.length} parts
                </p>
              )}
              <EntryList entries={group.entries} showSeriesOrder={group.type === 'series'} />
            </div>
          ))
        ) : (
          <p className={styles.empty}>No articles are listed at the moment.</p>
        )}
      </section>

      <section className={styles.section} id="projects" aria-labelledby="projects-heading">
        <SectionLabel number="03">Work</SectionLabel>
        <h2 id="projects-heading" className={styles.sectionTitle}>Selected engineering work.</h2>
        <p className={styles.sectionDescription}>Practical examples of how engineering decisions affect users and business outcomes.</p>
        {projects.length ? <EntryList entries={projects} showWorkContext /> : <p className={styles.empty}>No projects are listed at the moment.</p>}
      </section>

      <section className={styles.section} id="about" aria-labelledby="about-heading">
        <SectionLabel number="04">Background</SectionLabel>
        <h2 id="about-heading" className={styles.sectionTitle}>Albert Wang.</h2>
        <div className={styles.background}>
          <div className={styles.backgroundCopy}>
            <p>Software engineer with experience at Google, Brave, Soothe, and Amazon. I’ve worked on Android applications and Android OS, Chromium, backend infrastructure serving millions of users, frontend applications, and data analytics.</p>
            <p>I hold master’s and bachelor’s degrees in Electrical and Computer Engineering from Carnegie Mellon University. My professional experience includes Java, Kotlin, Python, Ruby, JavaScript, Go, and C++.</p>
            <p>Outside engineering, I enjoy rowing, lifting, and reading textbooks and fiction.</p>
          </div>
          <figure className={styles.portrait}>
            <Image src="/images/avatars-500x500.jpg" alt="AI-generated portrait of Lafiel, Albert’s Papillon, playing poker" width={500} height={500} className={styles.avatar} sizes="100px" />
            <figcaption>Lafiel, in an AI-generated poker portrait.</figcaption>
          </figure>
        </div>
      </section>
    </Layout>
  );
}
