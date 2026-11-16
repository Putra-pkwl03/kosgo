export async function sendWANotification(targetPhone, message) {
  try {
    await fetch('https://api.fonnte.com/send', {
      method: 'POST',
      headers: {
        'Authorization': process.env.FONNTE_TOKEN || '',
      },
      body: new URLSearchParams({
        target: targetPhone,
        message: message,
      }),
    });
  } catch (error) {
    console.error('Gagal mengirim WhatsApp:', error);
  }
}