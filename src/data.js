import {media,divisionMedia} from './media.js';
export const base='/Abiy-Masresha-Import-Export/';
export const url=(p='')=>base+p.replace(/^\/+|\/+$/g,'')+(p?'/':'');
export const photos={field:divisionMedia['agricultural-exports'].src,coffee:media.coffee.src,construction:divisionMedia['machinery-imports'].src,port:divisionMedia.logistics.src};
export const categories=[
['oilseeds','Oilseeds','Sesame and other oilseed commodities, plus rapeseed meal.'],
['pulses','Pulses & beans','Dry beans and pulses for wholesale trade.'],
['coffee','Green coffee','Ethiopian coffee origins and published grades.'],
['spices','Spices & other products','Spices and natural honey for trade inquiries.']
];
const rows=[
['oilseeds','humera-sesame','White Humera sesame','Natural sesame identified with the Humera origin.','Ethiopia · Humera'],
['oilseeds','wollega-sesame','Wollega sesame','Sesame listed from the Wollega origin.','Ethiopia · Wollega'],
['oilseeds','hulled-sesame','Hulled sesame','Sesame with its outer hull removed; confirm processing specifications.','Ethiopia'],
['oilseeds','sunflower-seeds','Sunflower seeds','Sunflower seed inquiries for wholesale buyers.','Confirm origin'],
['oilseeds','pumpkin-seeds','Pumpkin seeds','Pumpkin seed inquiries; confirm grade and processing.','Confirm origin'],
['oilseeds','rapeseed-meal','Rapeseed meal','Oilseed processing by-product; confirm feed specifications and intended use.','Confirm origin'],
['pulses','green-mung-beans','Green mung beans','Dry green mung beans for commercial sourcing.','Ethiopia'],
['pulses','white-pea-beans','White pea beans','Published catalogue references HP1 and SC2 classifications.','Ethiopia'],
['pulses','red-speckled-kidney-beans','Red speckled kidney beans','Dry red speckled beans for wholesale inquiries.','Ethiopia'],
['pulses','bolita-beans','Light brown Bolita beans','Light brown kidney beans listed in the catalogue.','Ethiopia'],
['pulses','horse-beans','Horse beans','Dry horse beans; confirm size and grade.','Ethiopia'],
['pulses','vetch','Vetch','Vetch seed inquiries; confirm intended use and specifications.','Confirm origin'],
['coffee','sidamo','Sidamo coffee','Published catalogue lists natural Grade 4.','Ethiopia · Sidamo'],
['coffee','lekempti','Lekempti coffee','Published catalogue lists Grade 5.','Ethiopia · Lekempti'],
['coffee','djimmah','Djimmah coffee','Published catalogue lists Grade 4.','Ethiopia · Djimmah'],
['coffee','guji','Guji coffee','Published catalogue lists natural Grade 4.','Ethiopia · Guji'],
['spices','black-cumin','Black cumin','Black cumin seed inquiries for wholesale trade.','Ethiopia'],
['spices','fenugreek','Fenugreek','Dry fenugreek seed inquiries.','Ethiopia'],
['spices','turmeric','Turmeric','Turmeric inquiries; confirm form and processing.','Ethiopia'],
['spices','honey','Natural honey','Honey inquiries; certification and packaging are subject to confirmation.','Ethiopia']
];
export const products=rows.map(([category,slug,title,description,origin])=>({category,slug,title,description,origin,path:'products/'+category+'/'+slug}));
export const machinery=[
['excavators','Excavators','Hydraulic excavator inquiries. Confirm model, operating weight and condition.'],
['trucks','Heavy-duty trucks','SINOTRUK is referenced in the existing catalogue. Confirm model and availability.'],
['loaders','Wheel loaders','Loader inquiries for material handling and construction.'],
['rollers','Road rollers','Compaction equipment inquiries for infrastructure projects.'],
['breakers','Construction hammer equipment','Confirm hammer or breaker type and compatibility before ordering.']
].map(([slug,title,description])=>({slug,title,description,path:'machinery/'+slug}));
export const divisions=[
{slug:'agricultural-exports',title:'Agricultural exports',label:'Export',description:'Ethiopian coffee, sesame, pulses, spices and other agricultural commodities for wholesale markets.',image:photos.field,links:categories.map(c=>[c[1],'products/'+c[0]]),details:['Review commodity origin and grade with the export team.','Discuss quantities, packaging and destination requirements.','Confirm commercial terms and shipment arrangements before ordering.']},
{slug:'machinery-imports',title:'Machinery imports',label:'Import',description:'Construction equipment and heavy-duty vehicle supply for Ethiopian businesses and projects.',image:photos.construction,links:machinery.map(m=>[m.title,m.path]),details:['Specify the required machine type and model.','Confirm condition, technical specifications and availability.','Request a quotation for equipment and delivery arrangements.']},
{slug:'machinery-rental',title:'Machinery rental',label:'Services',description:'Construction equipment rental inquiries for project and site requirements.',image:photos.construction,details:['Share equipment requirements and site location.','Specify the rental period and anticipated workload.','Confirm transport, operator arrangements and rental terms with the team.']},
{slug:'construction',title:'Construction services',label:'Services',description:'Construction-related business activities and project support.',image:photos.construction,details:['Describe the project scope and location.','Confirm relevant capabilities and contractor qualifications.','Discuss schedule and commercial arrangements.']},
{slug:'logistics',title:'Transport & logistics',label:'Services',description:'Dry cargo transportation and transit-related inquiries.',image:photos.port,details:['Provide cargo type, weight and route.','Confirm fleet availability and service coverage.','Discuss timing, documentation and quotation.']}
].map(d=>({...d,image:divisionMedia[d.slug].src}));
export const news=[
{slug:'oilseed-recognition-2026',title:'Oilseed export recognition at ICOPOS 2026',date:'2026-11-24',label:'Recognition',description:'Hagerie TV reported third-place recognition for Gish Mar Business among oilseed export awardees, with reported export earnings of USD 11.63 million.',body:'The recognition was reported in connection with the 15th International Conference on Pulses and Oilseeds in Addis Ababa. The amount is reported oilseed export earnings, not profit or total company turnover. Official award documentation is pending confirmation.',source:'https://hagerie.tv/en/companies-that-generated-130-99-million-from-the-export-of-pulses-and-oilseeds-have-been-recognized/'},
{slug:'gulfood-2026',title:'Gulfood 2026 exhibitor listing',date:'2026',label:'Exhibition',description:'Abiy Masresha Import & Export was listed in the Gulfood 2026 exhibitor directory.',body:'The directory identifies an international food trade presence. Actual attendance, meeting details and photographs should be confirmed directly.',source:'https://www.gulfood.com/exhibitors/abiy-masresha-import-export'},
{slug:'mintex-2025',title:'MINTEX Ethiopia 2025 announcement',date:'2025',label:'Exhibition',description:'The company publicly announced planned participation in MINTEX Ethiopia 2025.',body:'The event provides context for the industrial machinery business. Attendance and exhibition photographs are subject to confirmation.',source:'https://www.linkedin.com/company/abiy-masresha-import-export'},
{slug:'eposea-membership',title:'Pulses and oilseeds industry membership',date:'',label:'Industry',description:'The business is listed in the Ethiopian Pulses and Oilseeds Exporters Association member directory.',body:'The directory is a public reference for the company’s participation in the agricultural export industry.',source:'https://www.eposea.org/node/159'}
];
export const nav=[
['Company','about',[['Company profile','about'],['History','about/history'],['Leadership','about/leadership'],['Business approach','about/approach'],['Achievements','achievements'],['Global markets','global-markets']]],
['Exports','businesses/agricultural-exports',[['Agricultural exports','businesses/agricultural-exports'],...categories.map(c=>[c[1],'products/'+c[0]]),['All export products','products']]],
['Machinery','businesses/machinery-imports',[['Machinery imports','businesses/machinery-imports'],...machinery.map(m=>[m.title,m.path]),['Machinery catalogue','machinery']]],
['Services','businesses',divisions.slice(2).map(d=>[d.title,'businesses/'+d.slug])],
['Resources','news',[['News & exhibitions','news'],['Quality & product information','quality'],['Downloads','downloads'],['Frequently asked questions','faq']]]
];
export const infoPages=[
{path:'about',title:'About Gish Mar Business',kicker:'Company profile',intro:'Abiy Masresha Import & Export, operating as Gish Mar Business, is an Ethiopian business engaged in agricultural trade and industrial services.',sections:[['Our background','The existing company profile describes establishment in 2012/2013 and privately owned operations. Machinery rental, import and export were among the initial activities.'],['Our business today','The published business portfolio covers agricultural commodities, machinery, construction, transit and dry cargo transportation.']],links:[['Our history','about/history'],['Leadership','about/leadership'],['Business approach','about/approach'],['Achievements','achievements']]},
{path:'about/history',title:'Our history',kicker:'Company',intro:'From machinery rental and international trade to a diversified Ethiopian business.',sections:[['2012–2013 · Establishment','The company’s public profile places its establishment in 2012/2013.'],['Business expansion','Activities expanded to construction, transit and dry cargo transportation; exact dates are not confirmed.'],['2025 · Industrial exhibition','Public announcement of planned MINTEX participation.'],['2026 · International trade','Gulfood exhibitor listing and reported oilseed export recognition.']]},
{path:'about/leadership',title:'Founder & leadership',kicker:'Company',intro:'Abiy Masresha Mengistu is identified in public industry records as the founder associated with the business.',sections:[['Leadership','The Gulfood exhibitor profile identifies Mr. Abiy Masresha as CEO. A formal biography and management team information are pending company approval.']],links:[['Company profile','about'],['Contact the company','contact']]},
{path:'about/approach',title:'Our business approach',kicker:'Company',intro:'Clear communication, practical coordination and long-term commercial relationships.',sections:[['Product transparency','Discuss origin, specifications, availability and commercial requirements with the responsible team.'],['Business coordination','Agree scope, schedule and terms before committing to a transaction.'],['Mission and vision','An official mission and vision statement will be published once approved by management.']]},
{path:'global-markets',title:'Global markets',kicker:'International trade',intro:'Based in Ethiopia, Gish Mar Business connects local agricultural supply and industrial demand with international trade.',sections:[['Historical export markets','Third-party trade records identify destinations including Yemen, the UAE, India, Türkiye, Belgium, the United States, Somalia and Djibouti. These historical records do not establish current market coverage.'],['International sourcing','Historical import records include Indonesia, Japan, China, South Korea, the UAE and India.'],['Shipping discussions','The public coffee listing references Djibouti as a shipping port and FOB, CFR and CIF terms. Confirm terms for each individual order.']],links:[['Agricultural exports','businesses/agricultural-exports'],['Request a quotation','request-quote']]},
{path:'quality',title:'Quality & product information',kicker:'Resources',intro:'A clear specification is the starting point for a successful commodity purchase.',sections:[['Product requirements','Confirm grade, moisture, purity, size, processing, packaging and sampling requirements as relevant.'],['Documentation','Ask the export team for applicable certificates, inspection results and shipment documentation. No certification is implied by this page.']]},
{path:'careers',title:'Careers',kicker:'Company',intro:'For employment inquiries, contact the human resources team.',sections:[['Current opportunities','No verified active vacancy is published on this preview. Contact HR for current information.'],['Human resources','hr@abiymasresha-gishmar.com']]},
{path:'downloads',title:'Downloads',kicker:'Resources',intro:'Company and product documentation.',sections:[['Company profile','Request the current approved company profile from the business team.'],['Product specification sheets','Available information can be requested for individual commodities or machinery. No unapproved documents are offered for download.']],links:[['Contact us','contact'],['Product catalogue','products']]},
{path:'faq',title:'Frequently asked questions',kicker:'Resources',intro:'Information for buyers and service customers.',sections:[['Can I request prices?','Yes. Select a commodity or machinery category and send a quotation inquiry.'],['What is the minimum order?','Confirm the minimum quantity for the selected product with the export team.'],['Can I rent machinery?','Send the machine type, site location and rental period for review.'],['How do I contact the export team?','Use the quotation page or general business email.']]},
{path:'privacy',title:'Privacy notice',kicker:'Website information',intro:'This static website does not store inquiry submissions.',sections:[['Email inquiries','The quotation tool prepares a message in your email application. You choose whether to send it.'],['External resources','Illustrative photographs may load from external image hosts, which can receive normal web request information.'],['Contact','For privacy-related inquiries, email info@abiymasresha-gishmar.com.']]}
];
