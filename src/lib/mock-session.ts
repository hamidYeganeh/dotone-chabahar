export const demoOtp = "123456";
const sessionKey = "chabahar.mock.rider";
export const mockPhone = () => sessionStorage.getItem(sessionKey);
export function verifyMockPhone(phone: string) {
  sessionStorage.setItem(sessionKey, phone);
  return hasMockProfile();
}
export function hasMockProfile() {
  const phone = mockPhone();
  return Boolean(
    phone && localStorage.getItem("chabahar.mock.profile." + phone),
  );
}
export function saveMockProfile(profile: object) {
  const phone = mockPhone();
  if (!phone) throw new Error("Missing demo session");
  localStorage.setItem(
    "chabahar.mock.profile." + phone,
    JSON.stringify(profile),
  );
}
