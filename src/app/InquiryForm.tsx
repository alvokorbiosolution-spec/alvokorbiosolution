'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

const address = 'info@alvokorbio.com';

export default function InquiryForm({ children, product, className }: {
  children: ReactNode;
  product?: string;
  className: string;
}) {
  const [draft, setDraft] = useState('');
  const [link, setLink] = useState('');
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState('Copy draft');

  useEffect(() => setReady(true), []);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const topic = product ? 'Sample request: ' + product :
      (form.elements.namedItem('subject') as HTMLSelectElement).selectedOptions[0].text;
    const body = Array.from(fields.entries())
      .filter(([key, value]) => key !== 'subject' && String(value).trim())
      .map(([key, value]) => key[0].toUpperCase() + key.slice(1) + ': ' + String(value).trim())
      .join('\r\n');
    setDraft(topic + '\r\n' + body);
    setCopied('Copy draft');
    const url = 'mailto:' + address + '?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
    setLink(url.length <= 1900 ? url : '');
  }

  return (
    <form method="post" className={className}
      onSubmit={prepare} onInput={() => setDraft('')}>
      <p className="text-sm text-gray-600">Send your inquiry to <a className="underline" href={'mailto:' + address}>{address}</a>.
        {' '}Prepare a draft below, then press Send in your email app.</p>
      <fieldset className={className} disabled={!ready}>{children}</fieldset>
      {draft && <div role="status" className="space-y-2">
        <p>Not sent yet. You can copy the draft and email it to {address}.</p>
        {link && <a className="block font-semibold underline" href={link}>Open email app</a>}
        <textarea aria-label="Inquiry draft" readOnly value={draft} rows={5} onFocus={e => e.target.select()} className="w-full border rounded p-2" />
        <button type="button" className="underline" onClick={async () => {
          try { await navigator.clipboard.writeText(draft); setCopied('Copied'); }
          catch { setCopied('Select the draft above and copy manually'); }
        }}>{copied}</button>
      </div>}
    </form>
  );
}
