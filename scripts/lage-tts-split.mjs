// Split a mono 24 kHz PCM recording at long pauses. Never guess clip IDs if the count differs.
export function splitPcm(samples,count,rate=24000){
 if(!Number.isInteger(count)||count<1||count>30||!samples.length)throw Error('Invalid batch size');
 const frame=Math.round(rate*.02),rms=[];
 for(let i=0;i<samples.length;i+=frame){let sum=0,end=Math.min(samples.length,i+frame);for(let j=i;j<end;j++)sum+=samples[j]**2;rms.push(Math.sqrt(sum/(end-i)));}
 const threshold=Math.max(35,Math.min(250,Math.max(...rms)*.035));
 const active=[];for(let i=0;i<rms.length;i++)if(rms[i]>=threshold)active.push(i);
 if(!active.length)throw Error('Silent batch');
 const groups=[];let first=active[0],last=first;
 for(const i of active.slice(1)){if((i-last-1)*frame>=rate*.65){groups.push([first,last]);first=i;}last=i;}
 groups.push([first,last]);
 if(groups.length!==count)throw Error('Batch split count '+groups.length+'; expected '+count);
 return groups.map(([a,b])=>samples.slice(Math.max(0,a*frame-Math.round(rate*.1)),Math.min(samples.length,(b+1)*frame+Math.round(rate*.1))));
}
export function encodeWav(samples){
 const b=Buffer.alloc(44+samples.length*2);b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(samples.length*2,40);for(let i=0;i<samples.length;i++)b.writeInt16LE(samples[i],44+i*2);return b;
}
export function splitBatchWav(bytes,count){
 if(bytes.length<44||bytes.length>24000*2*300+65536||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE'||bytes.readUInt32LE(4)!==bytes.length-8)throw Error('Invalid batch WAV');
 let format=false,data=null;
 for(let p=12;p+8<=bytes.length;){const id=bytes.toString('ascii',p,p+4),size=bytes.readUInt32LE(p+4),start=p+8;if(start+size>bytes.length)throw Error('Truncated WAV');if(id==='fmt '&&size>=16)format=bytes.readUInt16LE(start)===1&&bytes.readUInt16LE(start+2)===1&&bytes.readUInt32LE(start+4)===24000&&bytes.readUInt16LE(start+14)===16;if(id==='data')data=bytes.subarray(start,start+size);p=start+size+(size%2);}
 if(!format||!data||data.length%2)throw Error('Unsupported batch PCM');
 const samples=new Int16Array(data.length/2);for(let i=0;i<samples.length;i++)samples[i]=data.readInt16LE(i*2);
 return splitPcm(samples,count).map(encodeWav);
}
