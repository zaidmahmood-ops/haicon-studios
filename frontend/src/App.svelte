<script> 
import haiconTitleSvg from './assets/haicon_studios_outlined.svg';
import NavBar from './lib/components/NavBar.svelte';
import NavButton from './lib/components/NavButton.svelte';
import HomepageView from './routes/homepage.svelte';
import ShopView from './routes/shop.svelte';
import OurCollectionView from './routes/our-collection.svelte';
import SpecialOffersView from './routes/special-offers.svelte';
import LoginView from './routes/login.svelte';
import AccountView from './routes/account.svelte';
import CartView from './routes/cart.svelte';
import ContactView from './routes/contact.svelte';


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

<NavBar {navigateTo} {haiconTitleSvg}/>

<section id="view-container" class="view" data-route={currentRoute === 'homepage'}>
  {#if currentRoute === 'homepage'}
    <HomepageView {navigateTo}/>
  {:else if currentRoute === 'shop'}
    <ShopView {navigateTo}/>
  {:else if currentRoute === 'collection'}
    <OurCollectionView {navigateTo}/>
  {:else if currentRoute === 'special-offers'}
    <SpecialOffersView {navigateTo} />
  {:else if currentRoute === 'login'}
    <LoginView {navigateTo} />
  {:else if currentRoute === 'account'}
    <AccountView {navigateTo}/>
  {:else if currentRoute === 'cart'}
    <CartView {navigateTo}/>
  {:else if currentRoute === 'contact'}
    <ContactView {navigateTo} />
  {/if}
</section>

<style>

</style>
