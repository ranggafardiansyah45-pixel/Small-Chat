// Signaling event contract to implement with Supabase Realtime:
// call:offer {callId, from, to, sdp}; call:answer {callId, sdp}; call:ice {callId, candidate}; call:end {callId}.
// Validate the authenticated sender and conversation membership server-side.
export const CALL_EVENTS=['call:offer','call:answer','call:ice','call:end'];
