<script>
  let { menu, open = false, onSelect = () => {} } = $props();
</script>

<div
  class="dropdown-panel"
  class:is-open={open}
  role="menu"
  aria-hidden={!open}
>
  <div class="dropdown-inner">
    <div class="dropdown-columns">
      {#each menu.columns as col}
        <div class="dropdown-col">
          <h4 class="dropdown-heading">{col.title}</h4>
          <ul class="dropdown-list">
            {#each col.links as link}
              <li>
                <button
                  type="button"
                  class="dropdown-link"
                  tabindex={open ? 0 : -1}
                  onclick={() => onSelect(link.route ?? link.href)}
                >
                  {link.text}
                </button>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <div class="dropdown-media">
      {#if menu.image}
        <img
          src={menu.image}
          alt={menu.alt}
          class="dropdown-image"
        />
      {/if}
    </div>
  </div>
</div>

<style>
  .dropdown-panel {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background: #ffffff;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
    z-index: 100;
    text-align: left;

    clip-path: inset(0 0 100% 0);
    visibility: hidden;
    pointer-events: none;
    transition:
      clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0s linear 260ms;
    will-change: clip-path;
  }

  .dropdown-panel.is-open {
    clip-path: inset(0 0 0 0);
    visibility: visible;
    pointer-events: auto;
    transition:
      clip-path 320ms cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0s;
  }

  .dropdown-inner {
    padding: 1.077rem 2.9rem 1.346rem;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1.7rem;

    transform: translateY(-6px);
    transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .dropdown-panel.is-open .dropdown-inner {
    transform: translateY(0);
  }

  .dropdown-columns {
    display: flex;
    flex-wrap: wrap;
    gap: 3.4rem;
    flex: 1;
    min-width: 0;
  }

  .dropdown-col {
    min-width: 115.6px;
  }

  .dropdown-heading {
    margin: 0 0 0.85rem;
    font-size: 0.665rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #0a0a0a;
  }

  .dropdown-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.578rem;
  }

  .dropdown-link {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    font: inherit;
    font-size: 0.782rem;
    color: #262626;
    cursor: pointer;
    text-align: left;
    white-space: nowrap;
  }

  .dropdown-link:hover,
  .dropdown-link:focus-visible {
    color: #0a0a0a;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .dropdown-media {
    width: 183.11px;
    height: 215.424px;
    flex-shrink: 0;
    background: #f3f4f6;
    overflow: hidden;
  }

  .dropdown-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  /* Laptops */
  @media (max-width: 1360px) {
    .dropdown-inner { padding: 0.808rem 1.93rem 0.942rem; }
    .dropdown-columns { gap: 2.38rem; }
    .dropdown-media { width: 145.411px; height: 172.339px; }
  }

  /* Tablet landscape */
  @media (max-width: 1060px) {
    .dropdown-inner { padding: 0.673rem 1.2rem 0.808rem; gap: 1.02rem; }
    .dropdown-columns { gap: 1.36rem; }
    .dropdown-col { min-width: 88.4px; }
    .dropdown-link { font-size: 0.704rem; }
    .dropdown-media { width: 107.712px; height: 134.64px; }
  }

  /* Tablet portrait and large phones */
  @media (max-width: 820px) {
    .dropdown-panel { max-height: 65vh; overflow-y: auto; }
    .dropdown-inner { flex-direction: column; padding: 0.62rem 1rem; gap: 0.85rem; }
    .dropdown-columns { width: 100%; flex: none; }
    .dropdown-media { width: 100%; height: 129.254px; }
  }

  /* Phones */
  @media (max-width: 480px) {
    .dropdown-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 0.68rem; }
    .dropdown-col { min-width: 0; }
    .dropdown-link { white-space: normal; padding: 0.136rem 0; }
    .dropdown-media { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .dropdown-panel,
    .dropdown-inner {
      transition: none;
      clip-path: none;
      transform: none;
    }
  }
</style>