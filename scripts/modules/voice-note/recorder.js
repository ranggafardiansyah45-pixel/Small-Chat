export async function recordVoiceNote(onState=()=>{}){
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('Voice recording is not supported in this browser.');
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});const chunks=[];const recorder=new MediaRecorder(stream);
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  const stopped=new Promise(resolve=>recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());resolve(new Blob(chunks,{type:recorder.mimeType||'audio/webm'}))});
  recorder.start();onState('recording');return {stop:()=>{if(recorder.state==='recording')recorder.stop();onState('processing')},blob:stopped};
}
