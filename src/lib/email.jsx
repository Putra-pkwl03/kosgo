import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendResetPasswordEmail(email, resetUrl) {
  try {
    await resend.emails.send({
      from: 'KosGo <onboarding@resend.dev>', // Ubah sesuai domain terverifikasi Anda
      to: email,
      subject: 'Atur Ulang Kata Sandi KosGo Anda',
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px;">
          <h2>Atur Ulang Kata Sandi</h2>
          <p>Kami menerima permintaan untuk mengandakan kata sandi akun KosGo Anda.</p>
          <p>Klik tombol di bawah ini untuk mengatur ulang kata sandi Anda:</p>
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #10b981; color: white; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 16px 0;">
            Reset Kata Sandi
          </a>
          <p style="font-size: 12px; color: #6b7280;">
            Tautan ini berlaku selama 1 jam. Jika Anda tidak merasa melakukan permintaan ini, abaikan email ini.
          </p>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending email via Resend:', error);
    throw error;
  }
}