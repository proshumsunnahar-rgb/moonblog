import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import {
  BLOG_POSTS,
  FAQ_ITEMS,
  FUTURE_PLANS,
  PROCESS_STEPS,
  PROFILE_EMAIL,
  PROFILE_NAME,
  PROFILE_PHONE,
  PROFILE_PHOTO,
  PROFILE_ROLE,
  PROJECTS,
  SERVICES,
  TOOL_GROUPS,
  UPCOMING_PORTFOLIO_ITEMS,
  type BlogPost,
  type FaqItem,
  type FuturePlanItem,
  type ProcessStep,
  type ProjectItem,
  type ServiceItem,
  type ToolGroup,
} from '../data/content';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../lib/firebase';

export interface ProfileContent {
  name: string;
  role: string;
  email: string;
  phone: string;
  photo: string;
  heroBio: string;
  portfolioBio: string;
  blogSubtitle: string;
  closingHeadline: string;
  closingSubtitle: string;
}

export interface UpcomingItem {
  id: string;
  number: string;
  title: string;
  timeline: string;
  description: string;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  createdAtMs?: number;
}

export interface SiteContent {
  profile: ProfileContent;
  projects: ProjectItem[];
  blogPosts: BlogPost[];
  services: ServiceItem[];
  processSteps: ProcessStep[];
  toolGroups: ToolGroup[];
  futurePlans: FuturePlanItem[];
  upcomingItems: UpcomingItem[];
  faqs: FaqItem[];
  messages: InboxMessage[];
}

const STORAGE_KEY = 'shahida_portfolio_site_content_v1';
const CONTENT_DOC_PATH = 'portfolio_content';
const CONTENT_DOC_ID = 'main';
const MESSAGES_COLLECTION = 'portfolio_messages';

export function createDefaultSiteContent(): SiteContent {
  return {
    profile: {
      name: PROFILE_NAME,
      role: PROFILE_ROLE,
      email: PROFILE_EMAIL,
      phone: PROFILE_PHONE,
      photo: PROFILE_PHOTO,
      heroBio:
        "I help brands grow online through SEO, social media, and digital campaigns – please don't hesitate to get in touch!",
      portfolioBio:
        'Helping businesses grow online through search strategy, social media storytelling, and focused digital campaigns.',
      blogSubtitle:
        'Short thoughts on SEO, social media storytelling, and clear digital marketing.',
      closingHeadline: "Let's grow your brand thoughtfully.",
      closingSubtitle:
        'Have a campaign, audit, or long-term marketing goal in mind? Reach out anytime—I would love to hear from you.',
    },
    projects: PROJECTS.map((item) => ({ ...item, deliverables: [...item.deliverables] })),
    blogPosts: BLOG_POSTS.map((item) => ({ ...item, paragraphs: [...item.paragraphs] })),
    services: SERVICES.map((item) => ({ ...item })),
    processSteps: PROCESS_STEPS.map((item) => ({ ...item })),
    toolGroups: TOOL_GROUPS.map((item) => ({ ...item, items: [...item.items] })),
    futurePlans: FUTURE_PLANS.map((item) => ({ ...item, focus: [...item.focus] })),
    upcomingItems: UPCOMING_PORTFOLIO_ITEMS.map((item) => ({ ...item })),
    faqs: FAQ_ITEMS.map((item) => ({ ...item })),
    messages: [],
  };
}

function mergeWithDefaults(parsed: Partial<SiteContent> | null | undefined): SiteContent {
  const defaults = createDefaultSiteContent();
  if (!parsed) return defaults;
  return {
    profile: {
      ...defaults.profile,
      ...(parsed.profile ?? {}),
    },
    projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
    blogPosts: Array.isArray(parsed.blogPosts) ? parsed.blogPosts : defaults.blogPosts,
    services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
    processSteps: Array.isArray(parsed.processSteps) ? parsed.processSteps : defaults.processSteps,
    toolGroups: Array.isArray(parsed.toolGroups) ? parsed.toolGroups : defaults.toolGroups,
    futurePlans: Array.isArray(parsed.futurePlans) ? parsed.futurePlans : defaults.futurePlans,
    upcomingItems: Array.isArray(parsed.upcomingItems)
      ? parsed.upcomingItems
      : defaults.upcomingItems,
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
    messages: Array.isArray(parsed.messages) ? parsed.messages : [],
  };
}

function serializePublicContent(target: SiteContent): string {
  return JSON.stringify({
    profile: target.profile,
    projects: target.projects,
    blogPosts: target.blogPosts,
    services: target.services,
    processSteps: target.processSteps,
    toolGroups: target.toolGroups,
    futurePlans: target.futurePlans,
    upcomingItems: target.upcomingItems,
    faqs: target.faqs,
  });
}

function loadInitialContent(): SiteContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSiteContent();
    return mergeWithDefaults(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return createDefaultSiteContent();
  }
}

export type CloudSyncState = 'idle' | 'syncing' | 'synced' | 'error';

export function useSiteContent() {
  const [content, setContentState] = useState<SiteContent>(loadInitialContent);
  const [storageWarning, setStorageWarning] = useState('');
  const [cloudState, setCloudState] = useState<CloudSyncState>('idle');
  const [cloudMessage, setCloudMessage] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const isDirtyRef = useRef(false);
  const lastSavedJsonRef = useRef<string>('');
  const autoSaveTimerRef = useRef<number | null>(null);
  const contentRef = useRef<SiteContent>(content);
  contentRef.current = content;

  const isAdminUser =
    Boolean(user?.email) && user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  // Persist local cache whenever content changes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      setStorageWarning('');
    } catch {
      setStorageWarning(
        'Browser storage is full (try using a smaller image file or an image URL).'
      );
    }
  }, [content]);

  // Subscribe to Firebase Auth readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Write public site content to Firestore
  const saveToCloud = useCallback(async (overrideContent?: SiteContent): Promise<boolean> => {
    const target = overrideContent ?? contentRef.current;
    const serialized = serializePublicContent(target);
    if (serialized.length > 900_000) {
      setCloudState('error');
      setCloudMessage(
        'Content is too large for Firestore (1 MB limit). Please use a smaller photo or an image URL.'
      );
      return false;
    }

    const payload = {
      ...JSON.parse(serialized),
      updatedAt: new Date().toISOString(),
    };

    setCloudState('syncing');
    setCloudMessage('Saving live to Firebase...');
    const fullPath = `${CONTENT_DOC_PATH}/${CONTENT_DOC_ID}`;
    try {
      await setDoc(doc(db, CONTENT_DOC_PATH, CONTENT_DOC_ID), payload);
      lastSavedJsonRef.current = serialized;
      isDirtyRef.current = false;
      setCloudState('synced');
      setCloudMessage('Live · Saved to Firebase (moonblog-90139).');
      return true;
    } catch (error) {
      setCloudState('error');
      try {
        handleFirestoreError(error, OperationType.WRITE, fullPath);
      } catch {
        setCloudMessage(
          'Could not save live. Sign in with pro.shumsunnahar@gmail.com and publish firestore.rules.'
        );
      }
      return false;
    }
  }, []);

  // Wrap state updater so every local edit immediately marks dirty & schedules live auto-save
  const setContent = useCallback(
    (updater: SiteContent | ((prev: SiteContent) => SiteContent)) => {
      isDirtyRef.current = true;
      setContentState(updater);
    },
    []
  );

  // Debounced live auto-save to Firestore whenever admin edits content
  useEffect(() => {
    if (!authReady || !isAdminUser || !isDirtyRef.current) return;

    const currentSerialized = serializePublicContent(content);
    if (currentSerialized === lastSavedJsonRef.current) {
      isDirtyRef.current = false;
      return;
    }

    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
    }

    setCloudState('syncing');
    setCloudMessage('Syncing changes live...');

    autoSaveTimerRef.current = window.setTimeout(() => {
      void saveToCloud(contentRef.current);
    }, 900);

    return () => {
      if (autoSaveTimerRef.current !== null) {
        window.clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [content, authReady, isAdminUser, saveToCloud]);

  // Real-time onSnapshot listener on public portfolio_content/main so every visitor/tab updates LIVE
  useEffect(() => {
    let active = true;
    void testConnection();

    const docRef = doc(db, CONTENT_DOC_PATH, CONTENT_DOC_ID);
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (!active) return;
        if (snapshot.exists()) {
          // Ignore server echoes while local unsaved edits are queued
          if (isDirtyRef.current) return;
          const remote = snapshot.data() as Partial<SiteContent>;
          const merged = mergeWithDefaults(remote);
          lastSavedJsonRef.current = serializePublicContent(merged);
          setContentState((prev) => ({
            ...merged,
            messages: prev.messages,
          }));
          setCloudState('synced');
          setCloudMessage('Live sync active · moonblog-90139');
        } else {
          setCloudState('idle');
          setCloudMessage(
            'Connected to moonblog-90139. Sign in with Google to publish edits live.'
          );
        }
      },
      (error) => {
        if (!active) return;
        setCloudState('error');
        const raw = error instanceof Error ? error.message : String(error);
        setCloudMessage(
          raw.includes('permission') || raw.includes('PERMISSION_DENIED')
            ? 'Firestore rules blocked live sync. Paste firestore.rules into moonblog-90139.'
            : 'Could not reach Firestore right now. Changes are saved locally.'
        );
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Manual one-shot refresh from Firestore
  const loadFromCloud = useCallback(async () => {
    try {
      const ref = doc(db, CONTENT_DOC_PATH, CONTENT_DOC_ID);
      const snapshot = await getDoc(ref);
      if (snapshot.exists()) {
        const remote = snapshot.data() as Partial<SiteContent>;
        const merged = mergeWithDefaults(remote);
        lastSavedJsonRef.current = serializePublicContent(merged);
        isDirtyRef.current = false;
        setContentState((prev) => ({
          ...merged,
          messages: prev.messages,
        }));
        setCloudState('synced');
        setCloudMessage('Live · Loaded latest from Firebase.');
      } else {
        setCloudState('idle');
        setCloudMessage('No cloud content published yet.');
      }
    } catch {
      setCloudState('error');
      setCloudMessage('Could not load from Firestore. Check rules and connection.');
    }
  }, []);

  // Real-time inbox listener when authenticated as the owner
  useEffect(() => {
    if (!authReady || !isAdminUser) return;
    const q = query(
      collection(db, MESSAGES_COLLECTION),
      orderBy('createdAtMs', 'desc'),
      limit(50)
    );
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const remoteMessages: InboxMessage[] = snap.docs.map((docSnap) => {
          const data = docSnap.data() as Partial<InboxMessage>;
          return {
            id: docSnap.id,
            name: String(data.name ?? ''),
            email: String(data.email ?? ''),
            message: String(data.message ?? ''),
            createdAt: String(data.createdAt ?? ''),
            createdAtMs: typeof data.createdAtMs === 'number' ? data.createdAtMs : 0,
          };
        });
        setContentState((prev) => ({ ...prev, messages: remoteMessages }));
      },
      () => {
        // Keep local messages silently if Firestore rules block inbox reads
      }
    );
    return unsubscribe;
  }, [authReady, isAdminUser]);

  const loadMessagesFromCloud = useCallback(async () => {
    if (!auth.currentUser) return;
    if (auth.currentUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) return;
    try {
      const q = query(
        collection(db, MESSAGES_COLLECTION),
        orderBy('createdAtMs', 'desc'),
        limit(50)
      );
      const snap = await getDocs(q);
      const remoteMessages: InboxMessage[] = snap.docs.map((docSnap) => {
        const data = docSnap.data() as Partial<InboxMessage>;
        return {
          id: docSnap.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          message: String(data.message ?? ''),
          createdAt: String(data.createdAt ?? ''),
          createdAtMs: typeof data.createdAtMs === 'number' ? data.createdAtMs : 0,
        };
      });
      setContentState((prev) => ({ ...prev, messages: remoteMessages }));
    } catch {
      // Keep local messages if rules or index aren't configured yet
    }
  }, []);

  const signInAdmin = useCallback(async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        setCloudMessage('Signed in · Live auto-save enabled.');
      } else {
        setCloudMessage(`Signed in as ${cred.user.email} (read-only).`);
      }
    } catch (error) {
      setCloudState('error');
      const msg = error instanceof Error ? error.message : 'Sign-in cancelled.';
      setCloudMessage(`Sign-in error: ${msg}`);
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setCloudMessage('Signed out.');
  }, []);

  const deleteCloudMessage = useCallback(async (messageId: string) => {
    setContentState((prev) => ({
      ...prev,
      messages: prev.messages.filter((item) => item.id !== messageId),
    }));
    if (!auth.currentUser || messageId.startsWith('msg-')) return;
    try {
      await deleteDoc(doc(db, MESSAGES_COLLECTION, messageId));
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `${MESSAGES_COLLECTION}/${messageId}`);
      } catch {
        setCloudMessage('Deleted locally; could not delete from Firestore.');
      }
    }
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<ProfileContent>) => {
      setContent((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    [setContent]
  );

  const addMessage = useCallback(async (msg: Omit<InboxMessage, 'id' | 'createdAt'>) => {
    const nowMs = Date.now();
    const createdAt = new Date(nowMs).toLocaleString();
    const localEntry: InboxMessage = {
      ...msg,
      id: `msg-${nowMs}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt,
      createdAtMs: nowMs,
    };

    setContentState((prev) => ({
      ...prev,
      messages: [localEntry, ...prev.messages],
    }));

    try {
      const docRef = await addDoc(collection(db, MESSAGES_COLLECTION), {
        name: msg.name.slice(0, 120),
        email: msg.email.slice(0, 160),
        message: msg.message.slice(0, 3000),
        createdAt,
        createdAtMs: nowMs,
      });
      setContentState((prev) => ({
        ...prev,
        messages: prev.messages.map((item) =>
          item.id === localEntry.id ? { ...item, id: docRef.id } : item
        ),
      }));
    } catch {
      // Saved locally in browser if Firestore rules/DB aren't enabled yet
    }
  }, []);

  const replaceContent = useCallback(
    (next: SiteContent) => {
      setContent(next);
    },
    [setContent]
  );

  const resetToDefaults = useCallback(() => {
    setContent(createDefaultSiteContent());
  }, [setContent]);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [content]);

  return {
    content,
    setContent,
    updateProfile,
    addMessage,
    deleteCloudMessage,
    replaceContent,
    resetToDefaults,
    exportJson,
    storageWarning,
    cloudState,
    cloudMessage,
    user,
    authReady,
    isAdminUser,
    signInAdmin,
    signOutAdmin,
    saveToCloud,
    loadFromCloud,
    loadMessagesFromCloud,
  };
}
