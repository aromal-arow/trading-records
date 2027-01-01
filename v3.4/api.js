import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
export const db=createClient('https://jwyzjprhpwzwxxnvqhdz.supabase.co','sb_publishable_i-MkXIaI39haHsTfK4LzTQ_XANvgF4M',{auth:{storageKey:'arows-v2-session'},global:{fetch:(input,init={})=>fetch(input,{...init,signal:init.signal?AbortSignal.any([init.signal,AbortSignal.timeout(120000)]):AbortSignal.timeout(120000)})}});
export const OWNER='6ca59637-c857-4e90-be6d-bdaab43f5ad9';
export async function result(q){const {data,error}=await q;if(error)throw Error(error.message);return data;}
export async function rows(s,t,order){let out=[];for(let i=0;;i+=500){let q=db.schema(s).from(t).select('*');if(order)q=q.order(order);const r=await result(q.range(i,i+499));out.push(...r);if(r.length<500)return out;}}
export const rpc=(s,f,args)=>result(db.schema(s).rpc(f,args));
export const edge=(name,body)=>result(db.functions.invoke(name,{body}));
export const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
