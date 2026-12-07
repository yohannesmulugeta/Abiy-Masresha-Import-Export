import {media,divisionMedia} from './media.js';
export const base='/Abiy-Masresha-Import-Export/';
export const url=(p='')=>base+p.replace(/^\/+|\/+$/g,'')+(p?'/':'');
export const photos={field:divisionMedia['agricultural-exports'].src,coffee:media.coffee.src,construction:divisionMedia['machinery-imports'].src,port:divisionMedia.logistics.src};
export const categories=[
['oilseeds','Oilseeds','Sesame and other oilseed commodities, plus rapeseed meal.'],
['pulses','Pulses & beans','Dry beans and pulses for wholesale trade.'],
['coffee','Green coffee','Green coffee from Ethiopian growing regions.'],
['spices','Spices & other products','Spices and natural honey for trade inquiries.']
];
const rows=[
['oilseeds','humera-sesame','White Humera sesame','Natural white sesame from Humera.','Ethiopia · Humera'],
['oilseeds','wollega-sesame','Wollega sesame','Sesame from Wollega.','Ethiopia · Wollega'],
['oilseeds','hulled-sesame','Hulled sesame','Sesame seeds with the outer hull removed.','Ethiopia'],
['oilseeds','sunflower-seeds','Sunflower seeds','Sunflower seeds for wholesale trade.',''],
['oilseeds','pumpkin-seeds','Pumpkin seeds','Pumpkin seeds for wholesale trade.',''],
['oilseeds','rapeseed-meal','Rapeseed meal','Rapeseed meal, an oilseed processing by-product.',''],
['pulses','green-mung-beans','Green mung beans','Dry green mung beans for commercial sourcing.','Ethiopia'],
['pulses','white-pea-beans','White pea beans','White pea beans, including HP1 and SC2 classifications.','Ethiopia'],
['pulses','red-speckled-kidney-beans','Red speckled kidney beans','Dry red speckled beans for wholesale inquiries.','Ethiopia'],
['pulses','bolita-beans','Light brown Bolita beans','Light brown kidney beans for wholesale trade.','Ethiopia'],
['pulses','horse-beans','Horse beans','Dry horse beans for wholesale trade.','Ethiopia'],
['pulses','vetch','Vetch','Vetch seeds for wholesale trade.',''],
['coffee','sidamo','Sidamo coffee','Natural Ethiopian coffee, Grade 4.','Ethiopia · Sidamo'],
['coffee','lekempti','Lekempti coffee','Ethiopian coffee, Grade 5.','Ethiopia · Lekempti'],
['coffee','djimmah','Djimmah coffee','Ethiopian coffee, Grade 4.','Ethiopia · Djimmah'],
['coffee','guji','Guji coffee','Natural Ethiopian coffee, Grade 4.','Ethiopia · Guji'],
['spices','black-cumin','Black cumin','Black cumin seed inquiries for wholesale trade.','Ethiopia'],
['spices','fenugreek','Fenugreek','Dry fenugreek seed inquiries.','Ethiopia'],
['spices','turmeric','Turmeric','Turmeric for wholesale trade.','Ethiopia'],
['spices','honey','Natural honey','Natural honey for wholesale trade.','Ethiopia']
];
export const products=rows.map(([category,slug,title,description,origin])=>({category,slug,title,description,origin,path:'products/'+category+'/'+slug}));
export const machinery=[
['excavators','Excavators','Hydraulic excavators for earthmoving and construction.'],
['trucks','Heavy-duty trucks','Heavy-duty trucks for cargo transportation and construction.'],
['loaders','Wheel loaders','Loader inquiries for material handling and construction.'],
['rollers','Road rollers','Compaction equipment inquiries for infrastructure projects.'],
['breakers','Construction hammer equipment','Hammer and breaker equipment for construction applications.']
].map(([slug,title,description])=>({slug,title,description,path:'machinery/'+slug}));
export const divisions=[
{slug:'agricultural-exports',title:'Agricultural exports',label:'Export',description:'Ethiopian coffee, sesame, pulses, spices and other agricultural commodities for wholesale markets.',image:photos.field,links:categories.map(c=>[c[1],'products/'+c[0]]),details:['Review commodity origin and grade with the export team.','Discuss quantities, packaging and destination requirements.','Discuss commercial terms and shipment arrangements.']},
{slug:'machinery-imports',title:'Machinery imports',label:'Import',description:'Construction equipment and heavy-duty vehicle supply for Ethiopian businesses and projects.',image:photos.construction,links:machinery.map(m=>[m.title,m.path]),details:['Specify the required machine type and model.','Share your preferred condition and technical specifications.','Request a quotation for equipment and delivery arrangements.']},
{slug:'machinery-rental',title:'Machinery rental',label:'Services',description:'Construction equipment rental inquiries for project and site requirements.',image:photos.construction,details:['Share equipment requirements and site location.','Specify the rental period and anticipated workload.','Discuss transport, operator arrangements and rental duration.']},
{slug:'construction',title:'Construction services',label:'Services',description:'Construction-related business activities and project support.',image:photos.construction,details:['Describe the project scope and location.','Share the required scope of work and project requirements.','Discuss schedule and commercial arrangements.']},
{slug:'logistics',title:'Transport & logistics',label:'Services',description:'Dry cargo transportation and transit-related inquiries.',image:photos.port,details:['Provide cargo type, weight and route.','Share your preferred collection and delivery schedule.','Discuss timing, documentation and quotation.']}
].map(d=>({...d,image:divisionMedia[d.slug].src}));
export const news=[
{slug:'oilseed-recognition-2026',title:'Oilseed export recognition at ICOPOS 2026',date:'2026-11-24',label:'Recognition',description:'Gish Mar Business received third-place recognition among oilseed exporters at ICOPOS 2026, with USD 11.63 million in oilseed export earnings.',body:'The recognition was covered by Hagerie TV in connection with the 15th International Conference on Pulses and Oilseeds in Addis Ababa.',source:'https://hagerie.tv/en/companies-that-generated-130-99-million-from-the-export-of-pulses-and-oilseeds-have-been-recognized/'},
{slug:'gulfood-2026',title:'Gulfood 2026 participation',date:'2026',label:'Exhibition',description:'Abiy Masresha Import & Export participated in Gulfood 2026.',body:'Gulfood 2026 was part of the company’s participation in international food trade exhibitions.',source:'https://www.gulfood.com/exhibitors/abiy-masresha-import-export'},
{slug:'mintex-2025',title:'MINTEX Ethiopia 2025 participation',date:'2025',label:'Exhibition',description:'Abiy Masresha Import & Export participated in MINTEX Ethiopia 2025.',body:'Participation in the industrial exhibition highlighted the company’s machinery business.',source:'https://www.linkedin.com/company/abiy-masresha-import-export'},
{slug:'eposea-membership',title:'Pulses and oilseeds industry membership',date:'',label:'Industry',description:'The business is listed in the Ethiopian Pulses and Oilseeds Exporters Association member directory.',body:'The Ethiopian Pulses and Oilseeds Exporters Association member directory lists Abiy Masresha Import & Export.',source:'https://www.eposea.org/node/159'}
];
export const nav=[
['Company','about',[['Company profile','about'],['History','about/history'],['Leadership','about/leadership'],['Business approach','about/approach'],['Achievements','achievements'],['Global markets','global-markets']]],
['Exports','businesses/agricultural-exports',[['Agricultural exports','businesses/agricultural-exports'],...categories.map(c=>[c[1],'products/'+c[0]]),['All export products','products']]],
['Machinery','businesses/machinery-imports',[['Machinery imports','businesses/machinery-imports'],...machinery.map(m=>[m.title,m.path]),['Machinery catalogue','machinery']]],
['Services','businesses',divisions.slice(2).map(d=>[d.title,'businesses/'+d.slug])],
['Resources','news',[['News & exhibitions','news'],['Quality & product information','quality'],['Downloads','downloads'],['Frequently asked questions','faq']]]
];
export const infoPages=[
{path:'about',title:'About Gish Mar Business',kicker:'Company profile',intro:'Abiy Masresha Import & Export, operating as Gish Mar Business, is an Ethiopian business engaged in agricultural trade and industrial services.',sections:[['Our background','Established in 2012/2013, Gish Mar Business is a privately owned Ethiopian business with roots in machinery rental, import and export.'],['Our business today','Our business portfolio covers agricultural commodities, machinery, construction, transit and dry cargo transportation.']],links:[['Our history','about/history'],['Leadership','about/leadership'],['Business approach','about/approach'],['Achievements','achievements']]},
{path:'about/history',title:'Our history',kicker:'Company',intro:'From machinery rental and international trade to a diversified Ethiopian business.',sections:[['2012/2013 · Establishment','The business began with machinery rental and international trade.'],['Business expansion','Activities expanded to construction, transit and dry cargo transportation.'],['2025 · Industrial exhibition','Participation in MINTEX Ethiopia 2025.'],['2026 · International trade','Participation in Gulfood 2026 and third-place oilseed export recognition at ICOPOS 2026.']]},
{path:'about/leadership',title:'Founder & leadership',kicker:'Company',intro:'Abiy Masresha Mengistu is the founder of the business.',sections:[['Leadership','Mr. Abiy Masresha serves as CEO of Abiy Masresha Import & Export.']],links:[['Company profile','about'],['Contact the company','contact']]},
{path:'about/approach',title:'Our business approach',kicker:'Company',intro:'Clear communication, practical coordination and long-term commercial relationships.',sections:[['Product transparency','Discuss origin, specifications, availability and commercial requirements with the responsible team.'],['Business coordination','Agree scope, schedule and terms before committing to a transaction.']]},
{path:'global-markets',title:'Global markets',kicker:'International trade',intro:'Based in Ethiopia, Gish Mar Business connects local agricultural supply and industrial demand with international trade.',sections:[['Export inquiries','Discuss your commodity, destination and shipment requirements with our export team.'],['International sourcing','Discuss machinery and equipment sourcing for your business or project.'],['Shipping discussions','Share the destination, quantity, packaging and shipping terms required for your order.']],links:[['Agricultural exports','businesses/agricultural-exports'],['Request a quotation','request-quote']]},
{path:'quality',title:'Quality & product information',kicker:'Resources',intro:'A clear specification is the starting point for a successful commodity purchase.',sections:[['Product requirements','Share the grade, moisture, purity, size, processing, packaging and sampling requirements for your order.'],['Documentation','Discuss inspection results and shipment documentation with the export team.']]},
{path:'careers',title:'Careers',kicker:'Company',intro:'For employment inquiries, contact the human resources team.',sections:[['Career inquiries','Contact our human resources team for career inquiries.'],['Human resources','hr@abiymasresha-gishmar.com']]},
{path:'downloads',title:'Downloads',kicker:'Resources',intro:'Company and product documentation.',sections:[['Company profile','Request our company profile from the business team.'],['Product specification sheets','Request product information for individual commodities or machinery.']],links:[['Contact us','contact'],['Product catalogue','products']]},
{path:'faq',title:'Frequently asked questions',kicker:'Resources',intro:'Information for buyers and service customers.',sections:[['Can I request prices?','Yes. Select a commodity or machinery category and send a quotation inquiry.'],['What is the minimum order?','Send the product and quantity you need with your quotation request.'],['Can I rent machinery?','Send the machine type, site location and rental period for review.'],['How do I contact the export team?','Use the quotation page or general business email.']]},
{path:'privacy',title:'Privacy notice',kicker:'Website information',intro:'This static website does not store inquiry submissions.',sections:[['Email inquiries','The quotation tool prepares a message in your email application. You choose whether to send it.'],['External resources','Illustrative photographs may load from external image hosts, which can receive normal web request information.'],['Contact','For privacy-related inquiries, email info@abiymasresha-gishmar.com.']]}
];
