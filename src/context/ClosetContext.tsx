import React,{createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import type {Garment} from '../types';import {DEMO_ITEMS} from '../data/demo';import {supabase} from '../lib/supabase';
type State={items:Garment[];ready:boolean;demo:boolean;authenticated:boolean;continueDemo:()=>void;add:(g:Garment)=>void;wear:(ids:string[])=>void;logout:()=>Promise<void>};
const ctx=createContext<State|null>(null);const KEY='elysian_local_v1';
export function ClosetProvider({children}:{children:React.ReactNode}){
const [items,setItems]=useState<Garment[]>(DEMO_ITEMS),[demo,setDemo]=useState(false),[authenticated,setAuth]=useState(false),[ready,setReady]=useState(false);
useEffect(()=>{try{const local=globalThis.localStorage?.getItem(KEY);if(local)setItems(JSON.parse(local));setDemo(globalThis.localStorage?.getItem('elysian_demo')==='yes')}catch{}
if(!supabase){setReady(true);return;}supabase.auth.getSession().then(({data})=>{setAuth(!!data.session);setReady(true)}).catch(()=>setReady(true));
const {data}=supabase.auth.onAuthStateChange((_event,session)=>setAuth(!!session));return ()=>data.subscription.unsubscribe();},[]);
useEffect(()=>{try{globalThis.localStorage?.setItem(KEY,JSON.stringify(items))}catch{}},[items]);
const continueDemo=useCallback(()=>{setDemo(true);try{globalThis.localStorage?.setItem('elysian_demo','yes')}catch{}},[]);
const add=useCallback((g:Garment)=>{if(items.length>=15)throw Error('FREE_LIMIT_REACHED');setItems(prev=>[g,...prev])},[items.length]);
const wear=useCallback((ids:string[])=>{const day=new Date().toISOString().slice(0,10);setItems(prev=>prev.map(g=>ids.includes(g.id)&&g.lastWorn!==day?{...g,wornCount:g.wornCount+1,lastWorn:day}:g))},[]);
const logout=useCallback(async()=>{if(supabase)await supabase.auth.signOut();setAuth(false);setDemo(false);try{globalThis.localStorage?.removeItem('elysian_demo')}catch{}},[]);
const value=useMemo(()=>({items,ready,demo,authenticated,continueDemo,add,wear,logout}),[items,ready,demo,authenticated,continueDemo,add,wear,logout]);
return <ctx.Provider value={value}>{children}</ctx.Provider>;
}
export function useCloset(){const v=useContext(ctx);if(!v)throw Error('ClosetProvider required');return v;}
