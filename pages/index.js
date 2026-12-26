import Head from 'next/head';
import Image from 'next/image';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import styles from '../styles/Home.module.css';
import { getSortedPostsData } from '../lib/posts';
import { getNotionPosts } from '../lib/notion';
import Link from 'next/link';
import Date from '../components/date';
import Arrow from '../components/arrow';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  const allNotionData = await getNotionPosts();
  return { props: { allPostsData, allNotionData } };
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

function EntryList({ entries, showWorkContext = false }) {
  return (
    <ul className={utilStyles.list}>
      {entries.map(({ id, date, title }) => (
        <li className={utilStyles.listItem} key={id}>
          <Link href={`/posts/${id}`} className={utilStyles.entryLink}>
            <div>
              <h3>{title}</h3>
              {showWorkContext && workContext[id] && <p className={styles.workContext}>{workContext[id]}</p>}
              {date && <span className={utilStyles.lightText}><Date dateString={date} /></span>}
            </div>
            <span className={utilStyles.entryArrow}><Arrow /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SectionLabel({ number, children }) {
  return (
    <p className={styles.eyebrow}><span className={styles.sectionNumber}>{number}</span> / {children}</p>
  );
}

export default function Home({ allPostsData, allNotionData }) {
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
        {allNotionData.length ? <EntryList entries={allNotionData} /> : <p className={styles.empty}>No articles are listed at the moment.</p>}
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
