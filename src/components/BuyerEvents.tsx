'use client';

import {useEffect} from 'react';

type BuyerAction =
  | {event:'inquiry_draft'|'inquiry_accepted'; kind:'sample'|'request'|'contact'|'selection'}
  | {event:'buyer_contact_click'; kind:'whatsapp'|'email'|'phone'}
  | {event:'catalog_download_click'; kind:'pdf'|'catalog'}
  | {event:'catalog_compare'; kind:'results'|'no_results'};

export function recordBuyerAction({event,kind}:BuyerAction){
  try {
    const client=window as Window & {dataLayer?:object[]};
    const segment=window.location.pathname.split('/')[1];
    const language=['de','es','fr'].includes(segment)?segment:'en';
    (client.dataLayer??=[]).push({event,kind,language});
  } catch {
    // Buyer actions must still work if tracking is blocked.
  }
}

export default function BuyerEvents(){
  useEffect(()=>{
    function handle(event:MouseEvent){
      if(event.defaultPrevented || !(event.target instanceof Element))return;
      const link=event.target.closest('a[href]');
      if(!(link instanceof HTMLAnchorElement))return;
      if(link.protocol==='mailto:' && link.pathname.toLowerCase()==='info@alvokorbio.com'){
        recordBuyerAction({event:'buyer_contact_click',kind:'email'});
      } else if(link.protocol==='tel:'){
        recordBuyerAction({event:'buyer_contact_click',kind:'phone'});
      } else if(link.hostname==='wa.me'||link.hostname==='api.whatsapp.com'){
        recordBuyerAction({event:'buyer_contact_click',kind:'whatsapp'});
      } else if(link.origin===location.origin && link.pathname==='/api/catalogue-download'){
        recordBuyerAction({event:'catalog_download_click',kind:'catalog'});
      } else if(link.origin===location.origin && /\.pdf$/i.test(link.pathname)){
        recordBuyerAction({event:'catalog_download_click',kind:'pdf'});
      }
    }
    document.addEventListener('click',handle);
    return ()=>document.removeEventListener('click',handle);
  },[]);
  return null;
}
