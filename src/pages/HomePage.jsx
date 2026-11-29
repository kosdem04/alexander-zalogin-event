import { useEffect, useRef, useState } from "react";

import { contactLinks } from "../data/contactLinks";
import LazyVideo from "../components/LazyVideo";
import PageShell from "../components/PageShell";
import styles from "./HomePage.module.css";

const aboutPoints = [
  {
    title: "Ведущий и актёр",
    text: "В творчестве более 6 лет. Снимался в 7 фильмах, включая Всероссийское Кино",
  },
  {
    title: "Импровизация",
    text: "Умею держать ситуацию: однажды спас мероприятие во время пожарной тревоги",
  },
  {
    title: "Подход",
    text: "Юмор в моём исполнении - это интеллигентный дебош.",
  },
  {
    title: "Формат работы",
    text: "Фестиваль на сотни гостей или камерный корпоратив топ-менеджеров - разный подход, одинаковый уровень ответственности.",
  },
];

const verticalVideos = [
  { title: "Первый ролик Reels / Shorts", src: "https://s3.twcstorage.ru/707f08c3-950c-4237-807b-4b7b9b3a486e/28-11-2026.mp4" },
  { title: "Юбилей", src: "https://s3.twcstorage.ru/707f08c3-950c-4237-807b-4b7b9b3a486e/%D0%9C%D0%B0%D1%8F%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9.mp4" },
  { title: "Свадьба 09.09.2026", src: "https://s3.twcstorage.ru/707f08c3-950c-4237-807b-4b7b9b3a486e/09-09-2026.mp4" },
  { title: "Корпоратив", src: "https://s3.twcstorage.ru/707f08c3-950c-4237-807b-4b7b9b3a486e/%D0%9F%D1%80%D0%BE%D0%BC%D0%BE%20%D1%81%D1%82%D0%B8%D0%BB%D1%8F%D0%B3%D0%B8.mp4" },
];

const introVideoSrc = "https://s3.twcstorage.ru/707f08c3-950c-4237-807b-4b7b9b3a486e/%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80%20%D0%97%D0%B0%D0%BB%D0%BE%D0%B3%D0%B8%D0%BD%20%D0%9D%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%92%D0%B8%D0%B7%D0%B8%D1%82%D0%BA%D0%B0.mp4";

const photos = [
  { src: "/gallery/host-among-guests.jpg", alt: "Александр с микрофоном среди гостей", width: 1440, height: 960, className: "center" },
  { src: "/gallery/host-with-newlyweds.jpg", alt: "Александр и молодожёны позируют у свадебной фотозоны", width: 1440, height: 960, className: "center" },
  { src: "/gallery/event-raffle.jpg", alt: "Гостья реагирует на объявление результатов розыгрыша", width: 1440, height: 960, className: "center" },
  { src: "/gallery/smiling-host.jpg", alt: "Чёрно-белый портрет улыбающегося Александра в костюме", width: 1440, height: 960, className: "center" },
  { src: "/gallery/dinner-with-guests.jpg", alt: "Александр ведёт вечер в зале с кирпичными стенами", width: 1280, height: 853, className: "center" },
  { src: "/gallery/host-at-conference.jpg", alt: "Александр с микрофоном и папкой на конференции в Новосибирске", width: 1440, height: 960, className: "center" },
  { src: "/gallery/host-in-motion.jpg", alt: "Александр в очках и пальто в прыжке между колоннами", width: 960, height: 1440, className: "center" },
  { src: "/gallery/bride-at-table.jpg", alt: "Чёрно-белый кадр невесты за свадебным столом", width: 1440, height: 960, className: "center" },
  { src: "/gallery/design-conference.jpg", alt: "Александр выступает на конференции «Грани дизайна»", width: 1440, height: 960, className: "center" },
  { src: "/gallery/host-window-reflection.jpg", alt: "Чёрно-белый портрет Александра в очках у окна с отражением", width: 960, height: 1440, className: "center" },
  { src: "/gallery/host-with-bow-tie.jpg", alt: "Александр улыбается и держит галстук-бабочку", width: 1440, height: 960, className: "center" },
  { src: "/gallery/host-behind-curtain.jpg", alt: "Александр выглядывает из-за занавеса", width: 960, height: 1440, className: "center" },
  { src: "/gallery/speaker-award.jpg", alt: "Александр рядом со спикером, получившим диплом", width: 1440, height: 960, className: "center" },
  { src: "/gallery/host-walking-between-columns.jpg", alt: "Чёрно-белый кадр Александра в пальто со спины между колоннами", width: 960, height: 1440, className: "center" },
  { src: "/gallery/host-on-sofa.jpg", alt: "Александр в белой рубашке сидит на светлом диване", width: 1440, height: 960, className: "center" },
  { src: "/gallery/expressive-host.jpg", alt: "Чёрно-белый портрет Александра в очках с поднятыми руками", width: 1440, height: 960, className: "center" },
  { src: "/gallery/live-events-01.jpg", alt: "Гости на свадебном мероприятии", className: "center" },
  { src: "/gallery/live-events-04.jpg", alt: "Александр Залогин с молодоженами", className: "center" },
  { src: "/gallery/live-events-06.jpg", alt: "Интерактив с гостями на свадьбе", className: "center" },
  { src: "/gallery/live-events-07.jpg", alt: "Александр проводит интерактив с гостьей", className: "center" },
  { src: "/gallery/live-events-10.jpg", alt: "Александр ведет конкурс с гостями", className: "center" },
  { src: "/gallery/live-events-14.jpg", alt: "Александр поздравляет молодоженов", className: "center" },
  { src: "/gallery/live-events-15.jpg", alt: "Гость снимает экран во время интерактива", className: "center" },
  { src: "/gallery/live-events-16.jpg", alt: "Александр с микрофоном на мероприятии", className: "center" },
  { src: "/event-photo-14.png", alt: "Гости поднимают бокалы на мероприятии", className: "center" },
  { src: "/10.jpg", alt: "Фото с мероприятия 10", className: "center" },
  { src: "/%D1%84%D0%BE%D1%82%D0%BE7.jpg", alt: "Фото с мероприятия 7", className: "top" },
  { src: "/%D1%84%D0%BE%D1%82%D0%BE9.jpg", alt: "Фото с мероприятия 9", className: "right" },
  { src: "/%D1%84%D0%BE%D1%82%D0%BE8.jpg", alt: "Фото с мероприятия 8", className: "center" },
];

const results = [
  "Проведение мероприятия",
  "Професионального DJ+ аппаратуру",
  "Составление индивидуального сценария",
  "Помощь в организации",
  "Спокойствие за ваше мероприятие",
];

const clients = ["Лента", "Магнит", "РТС-Тендер", "2ГИС", "Жилфонд", "Gabbiano", "ГК Союз"];

const reviewPhotos = [
  { src: "/feedbacks/review-collage-01.png", alt: "Благодарность за праздник и отзыв Алины о ведущем игры «Мафия»" },
  { src: "/feedbacks/review-collage-02.png", alt: "Отзывы Елены, Марии и Олеси об игре «Мафия»" },
  { src: "/feedbacks/review-collage-03.png", alt: "Отзывы Екатерины, Юлии и Марины об игре «Мафия»" },
  { src: "/feedbacks/review-collage-04.png", alt: "Отзыв о выпускном 9 класса и благодарность Александры после мероприятия" },
  { src: "/feedbacks/review-collage-05.png", alt: "Отзывы Александра Матвеева и Анастасии о выпускных" },
  { src: "/feedbacks/review-collage-06.png", alt: "Отзывы Елены о юбилее и Олеси о свадьбе" },
  { src: "/feedbacks/review-collage-07.png", alt: "Отзывы Владислава, Playkids, студии «Прованс» и ИП Купченко о свадьбе и игре «Мафия»" },
];

const maxReviewZoom = 4;
const reviewZoomStep = 0.5;

export default function HomePage() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showAllVerticalVideos, setShowAllVerticalVideos] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [previewReview, setPreviewReview] = useState(null);
  const [reviewZoom, setReviewZoom] = useState(1);
  const [reviewAspectRatio, setReviewAspectRatio] = useState(9 / 16);
  const reviewViewerRef = useRef(null);
  const visibleVerticalVideos = showAllVerticalVideos ? verticalVideos : verticalVideos.slice(0, 4);
  const maxVideoIndex = Math.max(0, verticalVideos.length - 3);
  const showVideoCarouselControls = verticalVideos.length > 3;
  const visibleDesktopVideos = verticalVideos.slice(activeVideoIndex, activeVideoIndex + 3);
  const visiblePhotos = showAllPhotos ? photos : photos.slice(0, 6);
  const photoCardRefs = useRef([]);
  const [photoSpans, setPhotoSpans] = useState({});

  const updatePhotoSpan = (index) => {
    const card = photoCardRefs.current[index];
    if (!card) return;

    const image = card.querySelector("img");
    if (!image) return;

    const rowHeight = 8;
    const rowGap = 14;
    const imageHeight = image.getBoundingClientRect().height;
    const span = Math.max(1, Math.ceil((imageHeight + rowGap) / (rowHeight + rowGap)));

    setPhotoSpans((prev) => {
      if (prev[index] === span) return prev;
      return { ...prev, [index]: span };
    });
  };

  useEffect(() => {
    const onResize = () => {
      visiblePhotos.forEach((_, index) => updatePhotoSpan(index));
    };

    window.addEventListener("resize", onResize);
    onResize();

    return () => window.removeEventListener("resize", onResize);
  }, [visiblePhotos.length]);

  useEffect(() => {
    const recalc = () => {
      visiblePhotos.forEach((_, index) => updatePhotoSpan(index));
    };

    const rafId = window.requestAnimationFrame(recalc);
    const timerId = window.setTimeout(recalc, 350);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [showAllPhotos, visiblePhotos.length]);

  const showPrevReview = () => {
    setActiveReviewIndex((prev) => (prev === 0 ? reviewPhotos.length - 1 : prev - 1));
  };

  const showNextReview = () => {
    setActiveReviewIndex((prev) => (prev === reviewPhotos.length - 1 ? 0 : prev + 1));
  };

  const openReview = (reviewPhoto, trigger) => {
    setPreviewReview(reviewPhoto);
    setReviewZoom(1);
    trigger.focus({ preventScroll: true });
    reviewViewerRef.current.showModal();
  };

  const showPrevVideo = () => {
    setActiveVideoIndex((prev) => (prev === 0 ? maxVideoIndex : prev - 1));
  };

  const showNextVideo = () => {
    setActiveVideoIndex((prev) => (prev === maxVideoIndex ? 0 : prev + 1));
  };

  return (
    <PageShell className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroName}>
              <p className={styles.eyebrow}>Ведущий мероприятий</p>
              <h1>Александр Залогин</h1>
            </div>

            <div className={styles.heroPhotoWrap}>
              <img src="/alexander-zalogin-portrait.jpg" alt="Александр Залогин" className={styles.heroPhoto} />
            </div>

            <div className={styles.heroDetails}>
              <h2>Ведущий мероприятий, киноактёр</h2>
              <p className={styles.heroText}>Создаю неповторимые События, чтобы гостям было комфортно, а Вам спокойно за результат</p>
              <a className={styles.primaryButton} href="#lead">
                Запросить свободную дату
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h3>Немного обо мне ;)</h3>
            <p className={styles.aboutIntro}>Меня зовут Александр - я ведущий мероприятий «про людей».</p>
          </div>
          <div className={styles.pointsGrid}>
            {aboutPoints.map((item) => (
              <article key={item.title} className={styles.card}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Визитка</p>
          </div>
          <div className={styles.showreelGrid}>
            <article className={styles.videoWideCard}>
              <LazyVideo className={styles.wideVideo} src={introVideoSrc} label="Визитка" />
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Reels / Shorts</p>
          </div>
          <div className={styles.verticalVideosMobile}>
            {visibleVerticalVideos.map((item) => (
              <article key={item.title} className={styles.videoCard}>
                <LazyVideo className={styles.verticalVideo} src={item.src} label={item.title} />
              </article>
            ))}
          </div>
          {!showAllVerticalVideos && verticalVideos.length > 4 ? (
            <button type="button" className={`${styles.showMoreButton} ${styles.videoShowMoreButton}`} onClick={() => setShowAllVerticalVideos(true)}>
              Показать еще
            </button>
          ) : null}
          <div className={styles.verticalVideosCarousel}>
            <div className={`${styles.videoCarouselStage} ${!showVideoCarouselControls ? styles.videoCarouselStageSolo : ""}`}>
              {showVideoCarouselControls ? (
                <button type="button" className={styles.reviewArrow} onClick={showPrevVideo} aria-label="Предыдущие Reels / Shorts">
                  <span aria-hidden="true">‹</span>
                </button>
              ) : null}
              <div className={styles.videoCarouselViewport}>
                <div className={styles.videoCarouselTrack}>
                  {visibleDesktopVideos.map((item) => (
                    <article key={`${item.title}-desktop`} className={styles.videoCard}>
                      <LazyVideo className={styles.verticalVideo} src={item.src} label={item.title} />
                    </article>
                  ))}
                </div>
              </div>
              {showVideoCarouselControls ? (
                <button type="button" className={styles.reviewArrow} onClick={showNextVideo} aria-label="Следующие Reels / Shorts">
                  <span aria-hidden="true">›</span>
                </button>
              ) : null}
            </div>
            {showVideoCarouselControls ? (
              <div className={styles.reviewsControls}>
                <div className={styles.reviewsDots}>
                  {Array.from({ length: maxVideoIndex + 1 }).map((_, index) => (
                    <button
                      key={`video-dot-${index}`}
                      type="button"
                      className={`${styles.reviewDot} ${index === activeVideoIndex ? styles.reviewDotActive : ""}`}
                      onClick={() => setActiveVideoIndex(index)}
                      aria-label={`Показать Reels / Shorts ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Фото с мероприятий</p>
            <h3>Живые эмоции гостей и атмосфера вечера</h3>
          </div>
          <div className={`${styles.photoGrid} ${!showAllPhotos ? styles.photoGridCollapsed : ""}`}>
            {visiblePhotos.map((photo, index) => (
              <figure
                key={`${photo.alt}-${index}`}
                className={styles.photoCard}
                ref={(node) => {
                  photoCardRefs.current[index] = node;
                }}
                style={showAllPhotos && photoSpans[index] ? { gridRowEnd: `span ${photoSpans[index]}` } : undefined}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className={`${styles.galleryPhoto} ${styles[photo.className]}`}
                  loading={showAllPhotos ? "eager" : "lazy"}
                  onLoad={() => updatePhotoSpan(index)}
                />
              </figure>
            ))}
          </div>
          {!showAllPhotos && photos.length > 6 ? (
            <button type="button" className={styles.showMoreButton} onClick={() => setShowAllPhotos(true)}>
              Показать еще
            </button>
          ) : null}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Что вы получите</p>
            <h3>Результат по факту</h3>
          </div>
          <div className={styles.resultsList}>
            {results.map((item, index) => (
              <article key={item} className={styles.resultItem}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Мне доверяют</p>
            <h3>Клиенты и бренды</h3>
          </div>
          <div className={styles.logosGrid}>
            {clients.map((client) => (
              <div key={client} className={styles.logoItem}>
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <p>Отзывы</p>
            <h3>Что говорят после мероприятий</h3>
          </div>
          <div className={styles.reviewsGrid}>
            <div className={styles.reviewsStage}>
              <button type="button" className={styles.reviewArrow} onClick={showPrevReview} aria-label="Предыдущий отзыв">
                <span aria-hidden="true">‹</span>
              </button>
              <div className={styles.reviewsViewport}>
                <div className={styles.reviewsTrack} style={{ transform: `translateX(-${activeReviewIndex * 100}%)` }}>
                  {reviewPhotos.map((reviewPhoto, index) => (
                    <figure key={reviewPhoto.src} className={styles.reviewSlide} aria-hidden={index !== activeReviewIndex}>
                      <button
                        type="button"
                        className={styles.reviewImageButton}
                        tabIndex={index === activeReviewIndex ? 0 : -1}
                        aria-haspopup="dialog"
                        aria-label={`Увеличить изображение. ${reviewPhoto.alt}`}
                        onClick={(event) => openReview(reviewPhoto, event.currentTarget)}
                      >
                        <img className={styles.reviewImage} src={reviewPhoto.src} alt={reviewPhoto.alt} loading={index === activeReviewIndex ? "eager" : "lazy"} decoding="async" />
                      </button>
                    </figure>
                  ))}
                </div>
              </div>
              <button type="button" className={styles.reviewArrow} onClick={showNextReview} aria-label="Следующий отзыв">
                <span aria-hidden="true">›</span>
              </button>
            </div>
            <div className={styles.reviewsControls}>
              <div className={styles.reviewsDots}>
                {reviewPhotos.map((reviewPhoto, index) => (
                  <button
                    key={`${reviewPhoto.src}-dot`}
                    type="button"
                    className={`${styles.reviewDot} ${index === activeReviewIndex ? styles.reviewDotActive : ""}`}
                    onClick={() => setActiveReviewIndex(index)}
                    aria-label={`Показать отзыв ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={reviewViewerRef}
        className={styles.reviewViewer}
        aria-label="Просмотр отзыва"
        onClose={() => setPreviewReview(null)}
      >
        <div className={styles.reviewViewerToolbar}>
          <button type="button" aria-label="Закрыть просмотр" onClick={() => reviewViewerRef.current.close()}>
            ×
          </button>
          <div className={styles.reviewViewerZoom} role="group" aria-label="Масштаб изображения">
            <button
              type="button"
              aria-label="Отдалить"
              disabled={reviewZoom === 1}
              onClick={() => setReviewZoom((zoom) => Math.max(1, zoom - reviewZoomStep))}
            >
              −
            </button>
            <button
              type="button"
              aria-label="Приблизить"
              disabled={reviewZoom === maxReviewZoom}
              onClick={() => setReviewZoom((zoom) => Math.min(maxReviewZoom, zoom + reviewZoomStep))}
            >
              +
            </button>
          </div>
        </div>
        {previewReview && (
          <div
            className={styles.reviewViewerViewport}
            style={{ "--review-zoom": reviewZoom, "--review-aspect-ratio": reviewAspectRatio }}
            role="region"
            aria-label="Изображение отзыва"
            tabIndex={0}
          >
            <div className={styles.reviewViewerCanvas}>
              <img
                className={styles.reviewViewerImage}
                src={previewReview.src}
                alt={previewReview.alt}
                draggable={false}
                onLoad={({ currentTarget }) => {
                  setReviewAspectRatio(currentTarget.naturalWidth / currentTarget.naturalHeight);
                }}
              />
            </div>
          </div>
        )}
      </dialog>

      <section id="lead" className={styles.finalCta}>
        <div className={styles.container}>
          <div className={styles.finalGrid}>
            <div className={styles.finalStack}>
              <h3 className={styles.finalTitle}>ПОЗНАКОМИМСЯ?</h3>
              <a className={styles.phoneLink} href={contactLinks.phoneHref}>
                {contactLinks.phoneDisplay}
              </a>
              <div className={styles.messengerIcons}>
                <a className={`${styles.messengerIcon} ${styles.telegramIcon}`} href={contactLinks.telegramHref} target="_blank" rel="noreferrer" aria-label="Telegram" title="Telegram">
                  TG
                </a>
                <a className={`${styles.messengerIcon} ${styles.instagramIcon}`} href={contactLinks.instagramHref} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
                  IG
                </a>
                <a className={`${styles.messengerIcon} ${styles.maxIcon}`} href={contactLinks.maxHref} target="_blank" rel="noreferrer" aria-label="MAX" title="MAX">
                  MAX
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
