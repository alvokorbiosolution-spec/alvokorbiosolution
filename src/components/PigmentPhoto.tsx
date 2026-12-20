import Image from 'next/image';

const photos: Record<string,string> = {
  '472-61-7': '/astaxanthin.webp',
  '7235-40-7': '/beta-carotene.webp',
  '514-78-3': '/canthaxanthin.webp',
};

export function pigmentPhoto(cas: string) {
  return photos[cas];
}

export default function PigmentPhoto({cas,name,large=false}:{
  cas:string; name:string; large?:boolean;
}) {
  const src = pigmentPhoto(cas);
  if (!src) return null;
  return <Image src={src} alt={name+' powder illustration'} width={508} height={600}
    loading={large?'eager':'lazy'}
    className="w-full h-full object-cover" />;
}
