import { FIREBASE_CLIENT_CONFIG, GOOGLE_MAPS_API_KEY } from './firebase.config.js';
import { IOS_SECURITY, IosGhostPadController } from './appController.js';

window.URBEX_FIREBASE_CONFIG = FIREBASE_CLIENT_CONFIG;
window.URBEX_GMAPS_KEY = GOOGLE_MAPS_API_KEY;
window.URBEX_PLATFORM_SECURITY = IOS_SECURITY;

export const iosController = new IosGhostPadController();
