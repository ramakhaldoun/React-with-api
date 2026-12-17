import {createContext,useContext,useEffect,useState} from 'react';
import {api} from '../services/api';
const Ctx=createContext(); export const useShop=()=>useContext(Ctx); export const money=n=>`$${Number(n||0).toFixed(2)}`;
export function ShopProvider({children}){const [data,setData]=useState({categories:[],products:[],users:[],orders:[],dashboard:null,loading:true,error:''});
const refresh=async()=>{try{const [c,p,u,o,d]=await Promise.all([api.categories.list({per_page:100}),api.products.list({per_page:100}),api.users.list({per_page:100}),api.orders.list({per_page:100}),api.dashboard()]);setData({categories:c.data.data,products:p.data.data,users:u.data.data,orders:o.data.data,dashboard:d.data.data,loading:false,error:''})}catch(e){setData(x=>({...x,loading:false,error:e.response?.data?.message||'Could not connect to the API. Start Laravel and check VITE_API_URL.'}))}};
useEffect(()=>{refresh()},[]);
const save=async(type,form,id)=>{const body=new FormData(form);if(!body.get('image')?.size)body.delete('image'); if(id)await api[type].update(id,body);else await api[type].create(body);await refresh()};
const remove=async(type,id)=>{await api[type].remove(id);await refresh()};
return <Ctx.Provider value={{...data,save,remove,refresh}}>{children}</Ctx.Provider>}
