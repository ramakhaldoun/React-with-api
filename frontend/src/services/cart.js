import {configureStore,createSlice} from '@reduxjs/toolkit';
const saved=()=>{try{return JSON.parse(localStorage.getItem('cart')||'[]')}catch{return []}};
const slice=createSlice({name:'cart',initialState:{items:saved()},reducers:{addToCart(s,{payload:p}){const x=s.items.find(i=>i.id===p.id);if(x)x.quantity++;else s.items.push({...p,quantity:1})},removeFromCart(s,{payload:id}){s.items=s.items.filter(i=>i.id!==id)},setQuantity(s,{payload:{id,quantity}}){const x=s.items.find(i=>i.id===id);if(x){if(quantity<1)s.items=s.items.filter(i=>i.id!==id);else x.quantity=quantity}},clearCart(s){s.items=[]}}});
export const {addToCart,removeFromCart,setQuantity,clearCart}=slice.actions;
export const store=configureStore({reducer:{cart:slice.reducer}});
store.subscribe(()=>localStorage.setItem('cart',JSON.stringify(store.getState().cart.items)));
