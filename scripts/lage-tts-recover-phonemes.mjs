// Offline recovery: never regenerate or guess IDs.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {encodeWav} from './lage-tts-split.mjs';
import {validateWav,schoolMinimumSeconds} from './lage-tts-sample.mjs';
import {pathToFileURL} from 'node:url';
export function recoverBounds(samples,rate=24000,count=4){
 if(![2,4].includes(count))throw Error('Unsupported recovery count');
 const required=count-1;
 const frame=Math.round(rate*.02),rms=[];
 for(let i=0;i<samples.length;i+=frame){let sum=0,end=Math.min(samples.length,i+frame);for(let j=i;j<end;j++)sum+=samples[j]**2;rms.push(Math.sqrt(sum/(end-i)));}
 const peak=Math.max(...rms),base=Math.max(35,Math.min(250,peak*.035)),plans=[];
 for(const threshold of [base*.75,base,base*1.25]){
  const active=rms.flatMap((r,i)=>r>=threshold?[i]:[]);
  if(!active.length)throw Error('Silent batch');
  const gaps=active.slice(1).map((right,i)=>({left:active[i],right,seconds:(right-active[i]-1)*frame/rate})).filter(g=>g.seconds>=.2).sort((a,b)=>b.seconds-a.seconds);
  if(gaps.length<required||gaps[required-1].seconds<1.25||gaps[required]&&(gaps[required].seconds>.85||gaps[required-1].seconds<1.6*gaps[required].seconds))throw Error('No uniquely separated '+count+'-sound batch: '+JSON.stringify(gaps.map(g=>g.seconds)));
  const cuts=gaps.slice(0,required).sort((a,b)=>a.left-b.left);
  const bounds=[active[0],...cuts.map(g=>g.right)].map((a,i)=>[a,(cuts[i]?.left??active.at(-1))+1]);
  if(bounds.some(([a,b])=>(b-a)*frame/rate<.25||(b-a)*frame/rate>2.5))throw Error('Unexpected phoneme duration');
  plans.push(bounds);
 }
 const bounds=plans[1];
 for(const plan of plans)for(let i=0;i<count;i++)for(let j=0;j<2;j++)if(Math.abs(plan[i][j]-bounds[i][j])*frame/rate>.12)throw Error('Unstable sound boundaries');
 return bounds.map(([a,b])=>[Math.max(0,a*frame-Math.round(rate*.1)),Math.min(samples.length,b*frame+Math.round(rate*.1))]);
}
export function recoverWav(bytes,count=4){
 if(bytes.length<44||bytes.length>24000*2*60+65536||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE'||bytes.readUInt32LE(4)!==bytes.length-8)throw Error('Invalid batch WAV');
 let format=false,data=null;
 for(let p=12;p+8<=bytes.length;){const id=bytes.toString('ascii',p,p+4),size=bytes.readUInt32LE(p+4),start=p+8;if(start+size>bytes.length)throw Error('Truncated WAV');if(id==='fmt '&&size>=16)format=bytes.readUInt16LE(start)===1&&bytes.readUInt16LE(start+2)===1&&bytes.readUInt32LE(start+4)===24000&&bytes.readUInt16LE(start+14)===16;if(id==='data')data=bytes.subarray(start,start+size);p=start+size+(size%2);}
 if(!format||!data||data.length%2)throw Error('Unsupported PCM');
 const samples=new Int16Array(data.length/2);for(let i=0;i<samples.length;i++)samples[i]=data.readInt16LE(i*2);
 const bounds=recoverBounds(samples,24000,count);console.log('Stable bounds (seconds): '+JSON.stringify(bounds.map(b=>b.map(x=>x/24000))));
 return bounds.map(([a,b])=>encodeWav(samples.slice(a,b)));
}
async function main(){
 const [source,out,batch='hjrv']=process.argv.slice(2);
 if(!source||!out)throw Error('Missing source or output');
 if(!['hjrv','gk'].includes(batch))throw Error('Unknown saved batch');
 const ids=batch.split(''),expected=ids.map(x=>['phoneme-'+x,'[[phoneme-'+x+']]']);
 const order=JSON.parse(await readFile(source+'/batch-order.json','utf8'));
 if(JSON.stringify(order)!==JSON.stringify(expected))throw Error('Wrong saved batch order');
 const clips=recoverWav(await readFile(source+'/batch-original.wav'),ids.length);
 const manifest=clips.map((bytes,i)=>{const [id,text]=expected[i];return {file:id+'.wav',text,duration:validateWav(bytes,schoolMinimumSeconds(id)),sha256:createHash('sha256').update(bytes).digest('hex'),reviewed:false};});
 await mkdir(out,{recursive:false});for(let i=0;i<clips.length;i++)await writeFile(out+'/'+manifest[i].file,clips[i],{flag:'wx'});
 await writeFile(out+'/manifest.json',JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
