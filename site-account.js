import './firebase-config.js';
import { verifiedGoogleUser } from './shared-site-auth.js';

const dialog = document.getElementById('siteAccount');
const status = document.getElementById('siteAccountStatus');
const login = document.getElementById('siteAccountGoogle');
const progress = document.getElementById('siteAccountProgress');
const controls = document.querySelectorAll('[data-site-account]');
const actions = document.getElementById('siteAccountActions');
const switchAccount = document.getElementById('siteAccountSwitch');
const logout = document.getElementById('siteAccountLogout');
let auth, sdk, setup, busy = false;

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
  actions.hidden = !user || user.isAnonymous === true;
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
function setBusy(value) {
  busy = value;
  for (const button of [login, switchAccount, logout]) button.disabled = value;
}

async function chooseAccount() {
  if (!auth || busy) return;
  setBusy(true);
  status.textContent = 'Opening Google sign-in…';
  try {
    const provider = new sdk.GoogleAuthProvider();
    provider.setCustomParameters({prompt:'select_account'});
    const result = await sdk.signInWithPopup(auth, provider);
    render(result.user);
    if (!verifiedGoogleUser(result.user)) status.textContent = 'Use a verified Google account.';
  } catch (error) {
    render(auth.currentUser);
    status.textContent += error?.code === 'auth/popup-closed-by-user'
      ? ' Sign-in was cancelled.'
      : ' Could not sign in. Please try again.';
  } finally {
    setBusy(false);
  }
}

login.addEventListener('click', chooseAccount);
switchAccount.addEventListener('click', chooseAccount);
logout.addEventListener('click', async () => {
  if (!auth || busy) return;
  setBusy(true);
  try {
    await sdk.signOut(auth);
    render(auth.currentUser);
  } catch {
    render(auth.currentUser);
    status.textContent += ' Could not log out. Please try again.';
  } finally {
    setBusy(false);
  }
});
connect();
