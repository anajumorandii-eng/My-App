import { Capacitor } from '@capacitor/core';

/** Verdadeiro dentro do app de loja (iOS/Android), falso na web e no PWA. */
export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}
