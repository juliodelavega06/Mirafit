import {getStore} from '@netlify/blobs';

const headers={'content-type':'application/json; charset=utf-8','cache-control':'no-store'};
const ok=(value,status=200)=>new Response(JSON.stringify(value),{status,headers});
const failure=(message,status=400)=>ok({error:message},status);
const validId=(value)=>typeof value==='string' && /^[a-zA-Z0-9_-]{6,72}$/.test(value);
const cleanText=(value,max=80)=>String(value??'').trim().slice(0,max);
const getDatabase=()=>getStore({name:'mirafit-profils-v1',consistency:'strong'});
const keyFor=id=>`profiles/${id}`;

export default async function handler(request){
  try{
    const url=new URL(request.url);
    const action=url.searchParams.get('action')||'';
    const store=getDatabase();
    if(request.method==='GET'&&action==='health') return ok({ok:true,storage:'netlify-blobs'});
    if(request.method==='GET'&&action==='list'){
      const profiles=[];
      let cursor;
      do {
        const result=await store.list({prefix:'profiles/',...(cursor?{cursor}:{})});
        for(const entry of result.blobs){
          const record=await store.get(entry.key,{type:'json'});
          if(record && record.id) profiles.push({id:record.id,name:record.name,avatar:record.avatar,updatedAt:record.updatedAt});
        }
        cursor=result.cursor;
      } while(cursor);
      profiles.sort((a,b)=>a.name.localeCompare(b.name,'fr'));
      return ok({profiles});
    }
    if(request.method==='GET'&&action==='get'){
      const id=url.searchParams.get('id');
      if(!validId(id)) return failure('Identifiant invalide');
      const profile=await store.get(keyFor(id),{type:'json'});
      return profile?ok({profile}):failure('Profil introuvable',404);
    }
    if(request.method==='POST'){
      if(Number(request.headers.get('content-length')||0)>1800000) return failure('Fichier trop volumineux',413);
      let body;try{body=await request.json()}catch{return failure('JSON invalide')}
      if(action==='create'){
        const name=cleanText(body.name,48);
        if(!name) return failure('Prénom obligatoire');
        const id=crypto.randomUUID().replace(/-/g,'');
        const profile={id,name,avatar:cleanText(body.avatar,8)||'💪',level:cleanText(body.level,24)||'intermediate',goal:cleanText(body.goal,80)||'Polyvalent',frequency:Math.max(1,Math.min(7,Number(body.frequency)||3)),equipment:cleanText(body.equipment,32)||'Salle complète',place:['gym','home','both'].includes(body.place)?body.place:'gym',homeGear:Array.isArray(body.homeGear)?body.homeGear.filter(x=>typeof x==='string').slice(0,20):[],programs:[],calendar:[],sessions:[],measurements:[],favorites:[],customExercises:[],settings:{},updatedAt:new Date().toISOString()};
        await store.setJSON(keyFor(id),profile);
        return ok({profile},201);
      }
      if(action==='save'){
        const profile=body.profile;
        if(!profile||!validId(profile.id)||!cleanText(profile.name))return failure('Profil invalide');
        const existing=await store.get(keyFor(profile.id),{type:'json'});
        if(!existing) return failure('Profil introuvable',404);
        if(body.expectedUpdatedAt && existing.updatedAt && body.expectedUpdatedAt!==existing.updatedAt)return failure('CONFLIT : le profil a changé sur un autre appareil. Exportez votre sauvegarde locale avant de recharger.',409);
        const serialized=JSON.stringify(profile);
        if(serialized.length>1600000)return failure('Profil trop volumineux',413);
        const safe={...profile,id:existing.id,name:cleanText(profile.name,48),avatar:cleanText(profile.avatar,8),updatedAt:new Date().toISOString()};
        await store.setJSON(keyFor(safe.id),safe);
        return ok({profile:safe});
      }
      if(action==='delete'){
        const id=body.id;
        if(!validId(id))return failure('Identifiant invalide');
        await store.delete(keyFor(id));
        return ok({deleted:true});
      }
      return failure('Action inconnue',404);
    }
    return failure('Méthode non autorisée',405);
  }catch(err){
    console.error('MiraFit API:',err);
    return failure('Stockage Netlify indisponible. Vérifiez la configuration des fonctions et de Netlify Blobs.',503);
  }
}
