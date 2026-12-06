<script> 
import haiconTitleSvg from './assets/haicon_studios_outlined.svg';
import HomepageView from './views/homepage.svelte';
/*
import ShopView from './views/shop.svelte';
import OurCollectionView from './views/our-collection.svelte';
import SpecialOffersView from './views/special-offers.svelte';
import LoginView from './views/login.svelte';
import AccountView from './views/account.svelte';
import CartView from './views/cart.svelte';
import ContactView from './views/contact.svelte';
*/

function readAuthState() {
    const token = localStorage.getItem('auth_token');
    const savedUsername = localStorage.getItem('haicon_account_username') || 'User';
    return {
      isLoggedIn: Boolean(token),
      username: token ? savedUsername : 'User',
    };
  }

  const initialAuth = readAuthState();

  let currentRoute = $state('homepage');
  let isLoggedIn = $state(initialAuth.isLoggedIn);
  let username = $state(initialAuth.username);
  let dropdownOpen = $state(false);

  function syncAuthFromStorage() {
    const next = readAuthState();
    isLoggedIn = next.isLoggedIn;
    username = next.username;
  }

  function navigateTo(route) {
    syncAuthFromStorage();
    currentRoute = route;
    dropdownOpen = false;
  }

  function handleAuthSuccess() {
    syncAuthFromStorage();
    navigateTo('homepage');
  }

  function handleLogout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('visiontype_username');
    syncAuthFromStorage();
    navigateTo('homepage');
  }
</script>

<header id="site-header">
<p> Video generated with Kling AI - Demo Project <p>

  <nav id="nav-links" aria-label="Primary">
    <div class="nav-left">
      <button type="button" class="nav-button" aria-label="Home" onclick={() => navigateTo('home')}>
        Home
      </button>
      <button type="button" class="nav-button" aria-label="Shop" onclick={() => navigateTo('shop')}>
        Shop
      </button>
      <button type="button" class="nav-button" aria-label="Our Collection" onclick={() => navigateTo('collection')}>
        Our Collection
      </button>
      <button type="button" class="nav-button" aria-label="Special Offers" onclick={() => navigateTo('offers')}>
        Special Offers
      </button>
    </div>

    <h1 id="title">
      <img
        src={haiconTitleSvg}
        alt="Haicon Studios"
        class="title-logo"
      />
    </h1>

    <div class="nav-right">
      <button type="button" class="nav-button" aria-label="Login" onclick={() => navigateTo('login')}>
        Login
      </button>

      <button type="button" class="nav-button" aria-label="Account" onclick={() => navigateTo('account')}>
        Account
      </button>
      <button type="button" class="nav-button" aria-label="Cart" onclick={() => navigateTo('cart')}>
        Cart
      </button>
      <button type="button" class="nav-button" aria-label="Contact" onclick={() => navigateTo('contact')}>
        Contact
      </button>
    </div>
  </nav>
</header>

<section id="view-container" class="view" data-route={currentRoute === 'homepage'}>
  {#if currentRoute === 'homepage'}
    <HomepageView />
  {:else if currentRoute === 'shop'}
    <ShopView />
  {:else if currentRoute === 'collection'}
    <OurCollectionView />
  {:else if currentRoute === 'offers'}
    <SpecialOffersView />
  {:else if currentRoute === 'login'}
    <LoginView initialMode="login" onAuthSuccess={handleAuthSuccess} />
  {:else if currentRoute === 'account'}
    <AccountView {username} {role} onLogout={handleLogout} />
  {:else if currentRoute === 'cart'}
    <CartView />
  {:else if currentRoute === 'contact'}
    <ContactView />
  {/if}
</section>
