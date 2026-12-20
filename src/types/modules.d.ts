declare module '@/components/CraftworkEnterpriseApp' {
  import type { ComponentType } from 'react';
  const CraftworkEnterpriseApp: ComponentType;
  export default CraftworkEnterpriseApp;
}
declare module '@/lib/security/*.mjs' {
  const mod: Record<string, any>;
  export default mod;
  export const buildSecurityHeaders: any;
  export const validateCsrfOrigin: any;
  export const generateSecureToken: any;
  export const sha256Hex: any;
  export const constantTimeEqual: any;
  export const encryptAes256Gcm: any;
  export const decryptAes256Gcm: any;
  export const validatePasswordPolicy: any;
  export const hashPassword: any;
  export const verifyPassword: any;
  export const needsRehash: any;
  export const generateTotpSecret: any;
  export const buildTotpUri: any;
  export const verifyTotpCode: any;
  export const generateRecoveryCodes: any;
  export const createOAuthRequestState: any;
  export const sanitizeRedirectPath: any;
  export const validateGoogleIdTokenClaims: any;
  export const normalizeGitHubIdentity: any;
  export const evaluateAccountLinkPolicy: any;
  export const authorize: any;
  export const defaultRateLimiter: any;
  export const buildAuditEntry: any;
}
