// Configuration lue dans les variables d'environnement (.env), vérifiée au démarrage.

function requis(nom: string): string {
  const v = process.env[nom];
  if (!v) throw new Error(`Variable d'environnement manquante : ${nom}`);
  return v;
}

export const configuration = () => ({
  port: Number(process.env.PORT ?? 4000),
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim()),
  databaseUrl: requis('DATABASE_URL'),
  jwt: {
    accessSecret: requis('JWT_ACCESS_SECRET'),
    refreshSecret: requis('JWT_REFRESH_SECRET'),
    accessTtl: process.env.JWT_ACCESS_TTL ?? '15m',
    refreshTtl: process.env.JWT_REFRESH_TTL ?? '30d',
  },
  otp: {
    ttlMinutes: Number(process.env.OTP_TTL_MINUTES ?? 5),
    maxEssais: Number(process.env.OTP_MAX_ESSAIS ?? 5),
  },
  smsDriver: process.env.SMS_DRIVER ?? 'console',
  nimba: {
    serviceId: process.env.NIMBA_SERVICE_ID ?? '',
    jeton: process.env.NIMBA_SECRET_TOKEN ?? '',
    expediteur: process.env.NIMBA_SENDER ?? '',
  },
  twilio: {
    sid: process.env.TWILIO_ACCOUNT_SID ?? '',
    jeton: process.env.TWILIO_AUTH_TOKEN ?? '',
    expediteur: process.env.TWILIO_FROM ?? '',
    expediteurWhatsapp: process.env.TWILIO_WHATSAPP_FROM ?? '',
  },
  googleClientId: process.env.GOOGLE_CLIENT_ID ?? '',
  fichiers: {
    /** Dossier des fichiers envoyés (photos publiques et pièces justificatives privées). */
    dossier: process.env.UPLOAD_DIR ?? 'uploads',
    /** Adresse publique de l'API, utilisée pour construire l'URL des photos. */
    urlPublique: (
      process.env.API_PUBLIC_URL ??
      // Adresse donnée automatiquement par Render
      process.env.RENDER_EXTERNAL_URL ??
      `http://localhost:${process.env.PORT ?? 4000}`
    ).replace(/\/$/, ''),
  },
});

export type Configuration = ReturnType<typeof configuration>;
