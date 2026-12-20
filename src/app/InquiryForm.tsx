'use client';
import {recordBuyerAction} from '@/components/BuyerEvents';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

const address = 'info@alvokorbio.com';

export default function InquiryForm({ children, product, subject, className }: {
  children: ReactNode;
  product?: string;
  subject?: string;
  className: string;
}) {
  const [status,setStatus]=useState('');
  const [payload,setPayload]=useState<Record<string,string>>({});
  const [draft, setDraft] = useState('');
  const [link, setLink] = useState('');
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState('Copy draft');

  useEffect(() => setReady(true), []);

  const kind=product?'sample':subject==='Ingredient sourcing inquiry'?'selection':subject?'request':'contact';

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (status === 'Submitting…') return;
    const topic = subject || (product ? 'Sample request: ' + product :
      (form.elements.namedItem('subject') as HTMLSelectElement).selectedOptions[0].text);
    const body = Array.from(fields.entries())
      .filter(([key, value]) => key !== 'subject' && String(value).trim())
      .map(([key, value]) => key[0].toUpperCase() + key.slice(1) + ': ' + String(value).trim())
      .join('\r\n');
    const nextDraft=topic + '\r\n' + body;
    if(draft===nextDraft)return;
    setStatus('');
    setPayload({id:crypto.randomUUID(),...Object.fromEntries(['name','phone','company','email'].map(key=>[key,String(fields.get(key)||'')]))});
    setDraft(nextDraft);
    recordBuyerAction({event:'inquiry_draft',kind});
    setCopied('Copy draft');
    const url = 'mailto:' + address + '?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
    setLink(url.length <= 1900 ? url : '');
  }

  return (
    <form method="post" className={className}
      onSubmit={prepare} onInput={() => {setStatus('');setDraft('')}}>
      <p className="text-sm text-gray-600">Send your inquiry to <a className="underline" href={'mailto:' + address}>{address}</a>.
        {' '}Prepare a draft below, then press Send in your email app.</p>
      <fieldset className={className} disabled={!ready || status==='Submitting…'}>{children}</fieldset>
      {draft && <div role="status" className="space-y-2">
        {!status && <p>Not sent yet. You can copy the draft and email it to {address}.</p>}
        {link && <button type="button" className="block font-semibold underline" onClick={()=>{
          recordBuyerAction({event:'buyer_contact_click',kind:'email'});
          window.location.assign(link);
        }}>Open email app</button>}
        <textarea aria-label="Inquiry draft" readOnly value={draft} rows={5} onFocus={e => e.target.select()} className="w-full border rounded p-2" />
        <button type="button" className="underline" onClick={async () => {
          try { await navigator.clipboard.writeText(draft); setCopied('Copied'); }
          catch { setCopied('Select the draft above and copy manually'); }
        }}>{copied}</button>
        {process.env.NEXT_PUBLIC_ZOHO_INQUIRY_ENABLED==='true' && <div className="mt-4">
          <button className="underline" type="button" disabled={!!status} onClick={async()=>{
            setStatus('Submitting…');
            try {
              const reply=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,draft,consent:true})});
              if(reply.status===400){
                setStatus('Check email (100 characters), name (80), phone (30) and company (200), or use email.');
                return;
              }
              if(reply.status!==202) throw Error();
              setStatus('Received for processing. Reference: ' + payload.id);
              recordBuyerAction({event:'inquiry_accepted',kind});
            } catch {setStatus('Unable to confirm submission. Please use email.')}
          }}>Submit this inquiry to Alvokor via Zoho CRM</button><p>{status}</p>
        </div>}
      </div>}
    </form>
  );
}
