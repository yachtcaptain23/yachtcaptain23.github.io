import Layout from '../../components/layout';
import { getAllPostIds, getPostData, getSeriesContext } from '../../lib/posts';
import Head from 'next/head';
import Link from 'next/link';
import Date from '../../components/date';
import Arrow from '../../components/arrow';
import utilStyles from '../../styles/utils.module.css';
import postStyles from '../../styles/Post.module.css';

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  const seriesContext = getSeriesContext(params.id);
  return { props: { postData, seriesContext } };
}

export async function getStaticPaths() {
  return {
    paths: getAllPostIds(),
    fallback: false,
  };
}

function SeriesNav({ seriesContext }) {
  const { name, posts, currentIndex } = seriesContext;
  return (
    <nav className={postStyles.seriesBox} aria-label={`${name} series`}>
      <p className={postStyles.seriesEyebrow}>
        Series · {name} · Part {currentIndex + 1} of {posts.length}
      </p>
      <ol className={postStyles.seriesList}>
        {posts.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const label = String(item.series_order ?? idx + 1).padStart(2, '0');
          return (
            <li key={item.id} className={postStyles.seriesItem}>
              <span className={postStyles.seriesIndex} aria-hidden="true">{label}</span>
              {isCurrent ? (
                <span className={postStyles.seriesCurrent} aria-current="page">
                  {item.short_title}
                </span>
              ) : (
                <Link href={`/posts/${item.id}`} className={postStyles.seriesLink}>
                  {item.short_title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function SeriesPager({ prev, next }) {
  if (!prev && !next) return null;
  return (
    <nav className={postStyles.pager} aria-label="Series pagination">
      {prev && (
        <Link href={`/posts/${prev.id}`} className={postStyles.pagerLink}>
          <span className={postStyles.pagerLabel}><Arrow direction="left" /> Previous</span>
          <span className={postStyles.pagerTitle}>{prev.short_title}</span>
        </Link>
      )}
      {next && (
        <Link href={`/posts/${next.id}`} className={`${postStyles.pagerLink} ${postStyles.pagerNext}`}>
          <span className={postStyles.pagerLabel}>Next <Arrow direction="right" /></span>
          <span className={postStyles.pagerTitle}>{next.short_title}</span>
        </Link>
      )}
    </nav>
  );
}

export default function Post({ postData, seriesContext }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h1 className={utilStyles.headingXl}>{postData.title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        {seriesContext && <SeriesNav seriesContext={seriesContext} />}
        <div className={utilStyles.markdown} dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
        {seriesContext && <SeriesPager prev={seriesContext.prev} next={seriesContext.next} />}
      </article>
    </Layout>
  );
}
