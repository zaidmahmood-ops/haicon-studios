<script>
  import heroVideo from '../assets/haicon-hero.mp4';

  let videoEl;

  $effect(() => {
    if (!videoEl) return;

    const handleEnded = () => {
      videoEl.currentTime = 0;
      videoEl.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
          videoEl.currentTime = 0;
        }
      },
      { threshold: 0.4 }
    );

    videoEl.addEventListener('ended', handleEnded);
    observer.observe(videoEl);

    return () => {
      videoEl.removeEventListener('ended', handleEnded);
      observer.disconnect();
    };
  });
</script>

<section class="hero-section">
  <video
    bind:this={videoEl}
    class="hero-video"
    src={heroVideo}
    autoplay
    muted
    playsinline
    aria-hidden="true"
  ></video>

  <div class="hero-scrim" aria-hidden="true"></div>

  <div id="center-buttons">
    <button type="button" class="nav-button center-button1" onclick={() => navigateTo('shop')}>
      Shop All
    </button>

    <button type="button" class="nav-button center-button2" onclick={() => navigateTo('shop')}>
      Hot Drops
    </button>
  </div>

  <p class="video-credit">------Kling AI - Portfolio Project</p>
</section>