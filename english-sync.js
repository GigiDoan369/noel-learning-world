const COLLECTION = 'english_learning';
const MODES = ['rabbit', 'million'];
const LEVELS = ['B1', 'B2', 'C1', 'C2'];

export function placementLevel(result) {
  const level = LEVELS.indexOf(result?.level);
  return level < 0 ? null : level;
}

export function shouldPromote(existing, incoming) {
  if (!existing) return true;
  const order = Date.parse(incoming.date) - Date.parse(existing.date);
  return order > 0 || (order === 0 && incoming.gradingVersion > (existing.gradingVersion || 1));
}

export function roundProgress(previous, round) {
  const previousIsNewer = (previous?.lastStarted ?? 0) > round.started;
  return {
    level: previousIsNewer ? previous.level : round.level,
    lastStarted: Math.max(previous?.lastStarted || 0, round.started),
    best: Math.max(previous?.best || 0, round.best),
    plays: (previous?.plays || 0) + 1,
  };
}

export function createEnglishStore(db, sdk, uid) {
  const ref = (group, id) => sdk.doc(db, COLLECTION, uid, group, id);
  const record = id => ref('records', id);
  const base = () => ({ updatedAt: sdk.serverTimestamp() });
  const latest = snapshot => snapshot.exists() ? snapshot.data() : null;

  return {
    listen(id, next, fail) {
      return sdk.onSnapshot(record(id), { includeMetadataChanges: true }, snap => {
        if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) next(latest(snap));
      }, fail);
    },
    savePlacement(result, expectedDraft) {
      const active = record('placement');
      const draft = record('draft');
      const attempt = ref('attempts', String(Date.parse(result.date)));
      return sdk.runTransaction(db, async tx => {
        const [currentSnap, attemptSnap, draftSnap] = await Promise.all([
          tx.get(active), tx.get(attempt), tx.get(draft),
        ]);
        const current = latest(currentSnap);
        const archived = latest(attemptSnap);
        const currentDraft = latest(draftSnap);
        const promote = shouldPromote(current?.value, result);
        if (shouldPromote(archived?.value, result)) tx.set(attempt, { ...base(), value: result });
        if (promote) tx.set(active, { ...base(), value: result });
        if (expectedDraft && currentDraft?.value?.started === expectedDraft.started &&
            currentDraft.rev === expectedDraft.rev) {
          tx.set(draft, { ...base(), rev: currentDraft.rev + 1, value: null });
        }
        return promote || current?.value?.date === result.date ?
          { status: 'current' } : { status: 'archived' };
      });
    },
    saveDraft(value, expectedRev) {
      const target = record('draft');
      return sdk.runTransaction(db, async tx => {
        const old = latest(await tx.get(target));
        const rev = old?.rev || 0;
        if (rev !== expectedRev) return { conflict: true, rev };
        tx.set(target, { ...base(), rev: rev + 1, value });
        return { conflict: false, rev: rev + 1 };
      });
    },
    async saveRound(mode, round) {
      if (!MODES.includes(mode)) throw new Error('Unknown English practice mode.');
      const target = record(mode);
      const event = ref('rounds', round.id);
      for (let attempt = 0; attempt < 3; attempt++) {
        let plays;
        try {
          return await sdk.runTransaction(db, async tx => {
            const [oldMode, oldEvent] = await Promise.all([tx.get(target), tx.get(event)]);
            if (oldEvent.exists()) return;
            const current = latest(oldMode)?.value;
            plays = current?.plays || 0;
            tx.set(event, base());
            tx.set(target, { ...base(), value: roundProgress(current, round) });
          });
        } catch (error) {
          if (error.code !== 'permission-denied' || plays === undefined) throw error;
          if ((await sdk.getDocFromServer(event)).exists()) return;
          const current = latest(await sdk.getDocFromServer(target))?.value;
          if ((current?.plays || 0) === plays || attempt === 2) throw error;
        }
      }
    },
  };
}

export function readEnglishLocal(key, fallback, uid) {
  try {
    return JSON.parse(localStorage.getItem(uid ? key + '.' + uid : key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeEnglishLocal(key, value, uid) {
  try {
    const slot = uid ? key + '.' + uid : key;
    if (value == null) localStorage.removeItem(slot);
    else localStorage.setItem(slot, JSON.stringify(value));
  } catch {
    // Cloud operations remain available if the browser has disabled local storage.
  }
}

export function mountEnglishAccount(container, recordIds, callbacks) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Sign in with Google';
  button.disabled = true;
  const status = document.createElement('small');
  status.setAttribute('role', 'status');
  container.append(button, ' ', status);

  let auth;
  let authSdk;
  let user = null;
  let store = null;
  let listeners = [];
  let generation = 0;
  const notice = message => { status.textContent = message; };

  const setUser = next => {
    const google = next?.emailVerified && next.providerData.some(p => p.providerId === 'google.com');
    return google ? next : null;
  };

  button.onclick = async () => {
    try {
      if (user) {
        if (callbacks.canSignOut && !callbacks.canSignOut()) {
          notice('Finish or leave the current activity before signing out.');
          return;
        }
        await authSdk.signOut(auth);
      } else {
        const provider = new authSdk.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await authSdk.signInWithPopup(auth, provider);
      }
    } catch {
      notice('Google sign-in did not finish. Try again.');
    }
  };

  (async () => {
    notice('Checking account…');
    const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
    await import('./firebase-config.js');
    const [application, login, data] = await Promise.all([
      import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js'),
    ]);
    authSdk = login;
    const app = application.getApps()[0] || application.initializeApp(globalThis.MK_FIREBASE_CONFIG);
    auth = login.getAuth(app);
    const db = data.getFirestore(app);
    login.onAuthStateChanged(auth, next => {
      const token = ++generation;
      listeners.forEach(stop => stop());
      listeners = [];
      user = setUser(next);
      store = user ? createEnglishStore(db, data, user.uid) : null;
      button.disabled = false;
      button.textContent = user ? 'Sign out' : 'Sign in with Google';
      notice(user ? 'Signed in as ' + user.email + ' · checking cloud progress…' : 'Guest · this device only');
      callbacks.account(user?.uid || null);
      if (!user) return;
      const waiting = new Set(recordIds);
      listeners = recordIds.map(id => store.listen(id, value => {
        if (token !== generation) return;
        callbacks.record(id, value);
        if (waiting.delete(id) && waiting.size === 0) notice('Signed in as ' + user.email + ' · cloud connected');
      }, () => {
        if (token === generation) { notice('Cloud progress is unavailable. Try again when connected.'); callbacks.unavailable?.(id); }
      }));
    }, () => { notice('Google sign-in is unavailable.'); callbacks.unavailable?.('account'); });
  })().catch(() => { button.disabled = true; notice('Google sign-in is unavailable.'); callbacks.unavailable?.('account'); });

  return { get uid() { return user?.uid || null; }, get store() { return store; }, notice };
}
