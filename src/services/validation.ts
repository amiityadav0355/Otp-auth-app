export const validateGmail = (email: string) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!gmailRegex.test(email)) {
    return "Only @gmail.com addresses are allowed";
  }

  return null; // valid
};
