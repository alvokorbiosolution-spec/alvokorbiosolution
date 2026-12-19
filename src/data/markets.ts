export const locales = ['de','es','fr'] as const;
export type Market = typeof locales[number];
export function alternatePaths(slug?:string) {
  const suffix = slug ? '/products/'+encodeURIComponent(slug) : '';
  const en = suffix || '/products';
  return {en, de:'/de'+suffix, es:'/es'+suffix, fr:'/fr'+suffix, 'x-default':en};
}
export const labels = {
  de:{
    back:'Rohstoffkatalog',details:'Produktdetails',purity:'Reinheit laut Katalog',pack:'Verpackung',form:'Form',
    grade:'Qualität',docs:'Aufgeführte Dokumente',request:'Angebot anfragen',subject:'Produktanfrage',
    ask:'Bitte bestätigen Sie Spezifikation, Herkunft, Mindestbestellmenge, Lieferzeit und verfügbare Chargendokumente.',
    fields:['Zielland','Anwendung','Menge mit Einheit','Benötigte Dokumente'],
    note:'Die Angaben stammen aus dem Katalog. Bitte prüfen Sie die Eignung für Ihre Anwendung und die gesetzlichen Vorgaben im Zielland.',
    hint:'Ergänzen Sie die Angaben und senden Sie die Anfrage in Ihrem E-Mail-Programm. Alternativ kopieren Sie den Text und schreiben Sie an',
    figure:'Beispielbild. Farbe anhand eines Chargenmusters prüfen.',
    grades:['Kosmetikqualität','Lebensmittelqualität','Pharmaqualität','Industriequalität','Futtermittelqualität'],
    forms:['Pulver','Flüssigkeit','Öl'],unknown:'Auf Anfrage',ref:'Artikelnummer'
  },
  es:{
    back:'Catálogo de ingredientes',details:'Ver ficha',purity:'Pureza indicada',pack:'Envase',form:'Presentación',
    grade:'Grado',docs:'Documentos indicados',request:'Solicitar presupuesto',subject:'Consulta de producto',
    ask:'Confirmen la especificación, el origen, el pedido mínimo, el plazo de entrega y los documentos disponibles para el lote.',
    fields:['País de destino','Aplicación','Cantidad y unidad','Documentos necesarios'],
    note:'Datos del catálogo. Verifique la idoneidad para su aplicación y la normativa del país de destino.',
    hint:'Complete los datos y envíe la solicitud desde su aplicación de correo. También puede copiar el texto y escribir a',
    figure:'Imagen ilustrativa. Confirme el color con una muestra del lote.',
    grades:['Cosmético','Alimentario','Farmacéutico','Industrial','Alimentación animal'],
    forms:['Polvo','Líquido','Aceite'],unknown:'Consultar',ref:'Referencia'
  },
  fr:{
    back:'Catalogue des ingrédients',details:'Voir la fiche',purity:'Pureté indiquée',pack:'Conditionnement',form:'Forme',
    grade:'Qualité',docs:'Documents indiqués',request:'Demander un devis',subject:'Demande de renseignements',
    ask:'Merci de confirmer les spécifications, l’origine, la quantité minimale de commande, le délai et les documents disponibles pour le lot.',
    fields:['Pays de destination','Application','Quantité et unité','Documents requis'],
    note:'Données du catalogue. Vérifiez la compatibilité avec votre application et les exigences du pays de destination.',
    hint:'Complétez les informations et envoyez la demande dans votre messagerie. Vous pouvez aussi copier le texte et écrire à',
    figure:'Illustration. Vérifiez la couleur sur un échantillon du lot.',
    grades:['Cosmétique','Alimentaire','Pharmaceutique','Industrielle','Alimentation animale'],
    forms:['Poudre','Liquide','Huile'],unknown:'Sur demande',ref:'Référence'
  }
};
