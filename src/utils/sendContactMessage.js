import emailjs from '@emailjs/browser';

/**
 * Sends a contact form message via EmailJS when credentials are configured.
 * Falls back to opening the user's mail client for a guaranteed no-backend path.
 */
const sendContactMessage = async ({ name, email, message }) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (serviceId && templateId && publicKey) {
    return emailjs.send(
      serviceId,
      templateId,
      {
        from_name: name,
        from_email: email,
        message,
      },
      publicKey,
    );
  }

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:pushvinder@example.com?subject=${subject}&body=${body}`;
  return Promise.resolve();
};

export default sendContactMessage;
