import './firebase-config.js';
import { verifiedGoogleUser } from './shared-site-auth.js';

const dialog = document.getElementById('siteAccount');
const status = document.getElementById('siteAccountStatus');
const login = document.getElementById('siteAccountGoogle');
const progress = document.getElementById('siteAccountProgress');
const controls = document.querySelectorAll('[data-site-account]');
let auth, sdk, setup;

function render(user) {
  const signedIn = verifiedGoogleUser(user);
  const label = signedIn ? 'Account' : 'Log in';
  for (const button of controls) {
    button.setAttribute('aria-label', label);
    if (button.classList.contains('spot')) button.title = label;
    else button.textContent = label;
  }
  login.hidden = signedIn;
  progress.hidden = !signedIn;
  status.textContent = signedIn
    ? (user.displayName ? 'Signed in as ' + user.displayName + '.' : 'Signed in with Google.')
    : 'Use your Google account to open your saved learning progress.';
}

function connect() {
  if (!setup) setup = (async () => {
    const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
    const [appSdk, authSdk] = await Promise.all([
      import(base + 'firebase-app.js'), import(base + 'firebase-auth.js')
    ]);
    const app = appSdk.getApps().find(item => item.name === '[DEFAULT]')
      || appSdk.initializeApp(globalThis.MK_FIREBASE_CONFIG);
    const session = authSdk.getAuth(app);
    await session.authStateReady();
    sdk = authSdk;
    auth = session;
    authSdk.onAuthStateChanged(session, render);
    render(session.currentUser);
  })().catch(() => {
    setup = null;
    status.textContent = 'Could not connect. Close this window and try again.';
  });
  return setup;
}

for (const button of controls) button.addEventListener('click', () => {
  dialog.showModal();
  connect();
});
login.addEventListener('click', async () => {
  if (!auth || login.disabled) return;
  login.disabled = true;
  status.textContent = 'Opening Google sign-in…';
  try {
    const provider = new sdk.GoogleAuthProvider();
    provider.setCustomParameters({prompt:'select_account'});
    const result = await sdk.signInWithPopup(auth, provider);
    render(result.user);
    if (!verifiedGoogleUser(result.user)) status.textContent = 'Use a verified Google account.';
  } catch (error) {
    status.textContent = error?.code === 'auth/popup-closed-by-user'
      ? 'Sign-in was cancelled. You can try again.'
      : 'Could not sign in. Please try again.';
  } finally {
    login.disabled = false;
  }
});
connect();
