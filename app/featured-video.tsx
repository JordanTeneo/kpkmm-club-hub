import type {Language} from './language';
import styles from './featured-video.module.css';

const videoSrc = 'https://ywzxt54plyln1dtd.public.blob.vercel-storage.com/kpkmm/media/kpkmm-ccbs-atmosphere-2a9692a23a192fba.mp4';
const posterSrc = 'https://ywzxt54plyln1dtd.public.blob.vercel-storage.com/kpkmm/media/kpkmm-ccbs-atmosphere-poster-f549f14b899ecf83.jpg';

type FeaturedVideoProps = {
  lang: Language;
  headingLevel?: 'h2' | 'h3';
};

export function FeaturedVideo({lang, headingLevel = 'h2'}: FeaturedVideoProps) {
  const t = (en: string, ms: string) => lang === 'ms' ? ms : en;
  const Heading = headingLevel;

  return (
    <article className={styles.card} id="ccbs-film" aria-labelledby="ccbs-film-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{t('FEATURED FILM', 'FILEM PILIHAN')}</p>
        <Heading className={styles.title} id="ccbs-film-title">
          {t('An evening at CCBS', 'Suasana petang di CCBS')}
        </Heading>
        <p className={styles.description} id="ccbs-film-description">
          {t(
            'Take a leisurely look around CCBS, from classic Minis and conversations to food stalls, music and the evening lights.',
            'Hayati suasana santai di CCBS, daripada kereta Mini klasik dan perbualan mesra hingga gerai makanan, muzik dan cahaya lampu pada waktu petang.'
          )}
        </p>
        <p className={styles.details} id="ccbs-film-details">
          {t(
            '4 minutes · Original event sound and background music',
            '4 minit · Bunyi suasana acara dan muzik latar'
          )}
        </p>
      </div>
      <div className={styles.media}>
        <video
          className={styles.player}
          width={720}
          height={1280}
          controls
          playsInline
          preload="none"
          poster={posterSrc}
          aria-labelledby="ccbs-film-title"
          aria-describedby="ccbs-film-description ccbs-film-details"
        >
          <source src={videoSrc} type="video/mp4" />
          <p>
            {t('Your browser cannot play this video. ', 'Pelayar anda tidak dapat memainkan video ini. ')}
            <a href={videoSrc}>
              {t('Open the four-minute film.', 'Buka filem empat minit ini.')}
            </a>
          </p>
        </video>
      </div>
    </article>
  );
}
