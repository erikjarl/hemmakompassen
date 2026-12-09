import test from 'node:test';
import assert from 'node:assert/strict';
import {requestBody,audioBlock,validateWav,schoolMinimumSeconds} from '../scripts/lage-tts-sample.mjs';
function wave(){
 const b=Buffer.alloc(44+48000);
 b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);
 b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
 b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);
 b.write('data',36);b.writeUInt32LE(48000,40);b.writeInt16LE(2000,44);return b;
}
test('Fixed anonymous Swedish pilot, correct model and request format',()=>{
 const body=requestBody();
 assert.equal(body.model,'gemini-3.8-flash-tts');
 assert.equal(body.response_format.type,'audio');
 assert.equal(body.generation_config.speech_config[0].voice,'Kore');
 assert.doesNotMatch(JSON.stringify(body),/Lage|API_KEY|@/);
});
test('Reject failed, missing, multiple and non-WAV audio responses',()=>{
 const part={type:'audio',data:'abc',mime_type:'audio/wav'};
 const response={status:'completed',steps:[{type:'model_output',content:[part]}]};
 assert.equal(audioBlock(response),'abc');
 for(const invalid of [{},{...response,status:'failed'},{steps:[{type:'model_output',content:[part,part]}]},{steps:[{type:'model_output',content:[{...part,mime_type:'audio/mp3'}]}]}])
  assert.throws(()=>audioBlock(invalid));
});
test('Validate WAV size, RIFF chunks, format, nonempty sound and duration',()=>{
 assert.equal(validateWav(wave()),1);
 for(const modify of [b=>b.subarray(0,40),b=>{b.write('NOPE');return b;},b=>{b.writeUInt32LE(16000,24);return b;},b=>{b.writeUInt16LE(2,22);return b;},b=>{b.fill(0,44);return b;},b=>{b.writeUInt32LE(9900000,40);return b;}])assert.throws(()=>validateWav(modify(wave())));
});


test('Only standalone school numbers accept short non-silent PCM recordings',()=>{
 for(const seconds of [.1,.25,.5,.99,1]){
  const b=Buffer.from(wave().subarray(0,44+48000*seconds));b.writeUInt32LE(b.length-8,4);b.writeUInt32LE(b.length-44,40);
  if(seconds<.25)assert.throws(()=>validateWav(b,schoolMinimumSeconds('number-1')));else assert.equal(validateWav(b,schoolMinimumSeconds('number-1.wav')),seconds);
  if(seconds<1)assert.throws(()=>validateWav(b,schoolMinimumSeconds('count')));else assert.equal(validateWav(b),1);
 }
 assert.equal(schoolMinimumSeconds('number-10'),.25);assert.equal(schoolMinimumSeconds('number-question'),1);assert.equal(schoolMinimumSeconds('number-11'),.25);
});
