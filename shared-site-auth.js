export function verifiedGoogleUser(user) {
  return Boolean(user?.emailVerified && !user.isAnonymous &&
    user.providerData?.some(provider => provider.providerId === 'google.com'));
}

// Keep the existing module session for visitors who signed in there first.
export async function siteOrModuleApp(appSdk, authSdk, config, moduleName) {
  const site = appSdk.getApps().find(app => app.name === '[DEFAULT]') || appSdk.initializeApp(config);
  const auth = authSdk.getAuth(site);
  try {
    await auth.authStateReady();
    if (verifiedGoogleUser(auth.currentUser)) return site;
  } catch {
    // The module can still try its existing account flow if site auth fails.
  }
  return appSdk.getApps().find(app => app.name === moduleName) || appSdk.initializeApp(config,moduleName);
}
