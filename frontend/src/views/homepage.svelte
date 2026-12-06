<script>
import heroVideo from '../assets/haicon-hero.mp4';
</script>

<section class="hero-section">
  <video
    class="hero-video"
    src={heroVideo}
    autoplay
    loop
    muted
    playsinline
    aria-hidden="true"
  ></video>
    
  <div class="hero-scrim" aria-hidden="true"></div>
  <div id="center-button">
    <button type="button" class="nav-button" aria-label="Contact" onclick={() => navigateTo('shop')}>
        Hot Drops
    </button>
</div>
</section>

