// WebRTC peer connection starter. Actual call needs authenticated signaling over Supabase Realtime
// and STUN/TURN credentials. Never expose a TURN secret in a public repository.
export function createPeerConnection({turnUrl,turnUsername,turnCredential}={}){
  const iceServers=[{urls:'stun:stun.l.google.com:19302'}];
  if(turnUrl)iceServers.push({urls:turnUrl,username:turnUsername,credential:turnCredential});
  return new RTCPeerConnection({iceServers});
}
export async function attachLocalMedia(pc,{audio=true,video=false}={}){
  const stream=await navigator.mediaDevices.getUserMedia({audio,video});
  stream.getTracks().forEach(track=>pc.addTrack(track,stream));
  return stream;
}
