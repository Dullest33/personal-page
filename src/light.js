import { reactive } from 'vue'

// Waar de lens op het scherm staat en in welke hoek de bundel valt (CSS-hoeken: 0° is omhoog).
// De filmrol schrijft dit, de gekleurde achtergrond en de deeltjes lezen het.
// `bottom` is de afstand van de lens tot de onderrand van de projectorbalk (alleen mobiel).
export const light = reactive({ x: 280, y: 230, bottom: 60, a1: 45, a2: 140, ready: false })
