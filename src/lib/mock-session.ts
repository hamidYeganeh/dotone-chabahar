export const demoOtp = "123456";
const sessionKey = "chabahar.mock.rider";
const profilePrefix = "chabahar.mock.profile.";
const sessionChange = "chabahar.mock.session-change";

export const mockPhone = () => sessionStorage.getItem(sessionKey);

export function startMockSession(phone: string) {
  sessionStorage.setItem(sessionKey, phone);
  window.dispatchEvent(new Event(sessionChange));
}

export function readMockProfile(phone: string) {
  return localStorage.getItem(profilePrefix + phone);
}

export function subscribeToMockSession(listener: () => void) {
  window.addEventListener(sessionChange, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(sessionChange, listener);
    window.removeEventListener("storage", listener);
  };
}

export function saveMockProfile(profile: object) {
  const phone = mockPhone();
  if (!phone) throw new Error("Missing demo session");
  localStorage.setItem(profilePrefix + phone, JSON.stringify(profile));
  window.dispatchEvent(new Event(sessionChange));
}
