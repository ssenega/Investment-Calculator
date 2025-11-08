// --- DATA DEFINITIONS ---

const glossaryData = [
    {
        term: "Ronda Pre-Seed y Seed",
        title: "Las Primeras Etapas del Viaje",
        definition: 'Son las primeras fases de inversión de una startup. La ronda <strong>Pre-Seed</strong> es el primer dinero que se recauda, generalmente de "Friends & Family" (F&F), para validar la idea y construir un primer producto (MVP). La ronda <strong>Seed</strong> (semilla) es la siguiente, y busca financiar el crecimiento inicial y la expansión.',
        analogy: '<strong>Analogía:</strong> La Pre-Seed es el dinero para comprar los ingredientes y probar una receta de pastel. La Seed es el dinero para abrir la primera pastelería.'
    },
    {
        term: "SAFE (Simple Agreement for Future Equity)",
        title: "Acuerdo Simple para Acciones Futuras",
        definition: 'Es un tipo de contrato de inversión muy común en etapas tempranas. En lugar de comprar acciones directamente, un inversor SAFE le da dinero a la empresa a cambio del derecho a recibir acciones en una futura ronda de inversión (la Ronda Seed), pero con condiciones preferenciales.',
        analogy: '<strong>Analogía:</strong> Es como comprar un "boleto de preventa" para un concierto. Pagas por adelantado y te aseguras un asiento a un precio mucho mejor que el que pagarán los que compren después.'
    },
    {
        term: "Valuation Cap (Tope de Valuación)",
        title: "El 'Precio Máximo' para el Inversor Temprano",
        definition: 'Es el término más importante de un SAFE. Es un "techo" al precio por acción que pagará el inversor temprano, sin importar cuán alta sea la valuación de la empresa en la siguiente ronda. Protege al inversor por haber entrado primero.',
        analogy: '<strong>Analogía:</strong> Si tu boleto de preventa (SAFE) tiene un "precio máximo" de $50 (el Cap), no importa si en la venta general los boletos suben a $200. Tú siempre pagarás $50, obteniendo un beneficio mucho mayor por tu confianza inicial.'
    },
    {
        term: "EBITDA",
        title: "La Ganancia 'Bruta' del Negocio",
        definition: 'Significa "Ganancias Antes de Intereses, Impuestos, Depreciación y Amortización". Es una medida rápida de la rentabilidad operativa de la empresa, sin contar gastos financieros o contables.',
        analogy: '<strong>Analogía:</strong> Es como el "sueldo bruto" de una persona. Muestra cuánto dinero genera el negocio por su actividad principal, antes de todos los descuentos e impuestos.'
    },
    {
        term: "OPEX (Operating Expenses)",
        title: "Costos Fijos para Operar",
        definition: 'Son los gastos necesarios para mantener el negocio en funcionamiento, independientemente de las ventas. Incluye sueldos, alquiler de oficinas, marketing, etc.',
        analogy: '<strong>Analogía:</strong> Son los gastos fijos mensuales de una casa: la renta, la luz, el internet. Los pagas vendas o no vendas.'
    },
    {
        term: "Margen de Contribución",
        title: "La Ganancia por Cada Venta",
        definition: 'Es el dinero que queda de cada venta después de restar los costos variables directos de esa venta (como el costo de los vuelos o el marketing por reserva). Este margen es lo que "contribuye" a pagar los costos fijos (OPEX).',
        analogy: '<strong>Analogía:</strong> Si vender un pastel te cuesta $5 en ingredientes (costo variable) y lo vendes a $15, tu margen de contribución es de $10. Esos $10 te sirven para pagar la renta y los sueldos (OPEX).'
    },
    {
        term: "Flujo de Caja (Cash Flow)",
        title: "El Dinero Real que Entra y Sale",
        definition: 'Es el movimiento real de dinero en la "cuenta bancaria" de la empresa. Una empresa puede ser "rentable" en papel (EBITDA positivo) pero quedarse sin efectivo si los clientes no pagan a tiempo. El flujo de caja es el indicador más importante de la supervivencia a corto plazo.',
        analogy: '<strong>Analogía:</strong> Es como tu estado de cuenta personal. No importa cuánto "ganes" en teoría; lo que importa es el dinero que realmente tienes en el banco para pagar las cuentas al final del mes.'
    },
    {
        term: "CAC (Customer Acquisition Cost)",
        title: "Costo de Adquirir un Cliente",
        definition: 'Es la inversión total en marketing y ventas dividida por el número de clientes nuevos conseguidos en un período. Responde: ¿cuánto nos cuesta traer a cada nuevo cliente?',
        analogy: '<strong>Analogía:</strong> Si gastas $100 en volantes para tu pastelería y gracias a ellos entran 10 clientes nuevos, tu CAC es de $10 por cliente.'
    },
    {
        term: "MoIC (Multiple on Invested Capital)",
        title: "Múltiplo sobre el Capital Invertido",
        definition: 'Mide cuántas veces se multiplicó tu dinero. Si inviertes $10 y al final recibes $50, tu MoIC es de 5x.',
        analogy: '<strong>Analogía:</strong> Simple y directo. Metes una moneda a la máquina y te devuelve cinco.'
    },
    {
        term: "IRR (Internal Rate of Return)",
        title: "Tasa Interna de Retorno (TIR)",
        definition: 'Es el "interés compuesto" anual de tu inversión. Un MoIC de 5x es bueno, pero no es lo mismo lograrlo en 1 año que en 10. La IRR mide esa eficiencia en el tiempo.',
        analogy: '<strong>Analogía:</strong> Es como comparar dos cuentas de ahorro. Ambas te dan $1000 de ganancia, pero una lo hizo en un año (IRR alta) y la otra en cinco años (IRR más baja).'
    }
];

const capTableShareholdersData = [
    { shareholder: "Founder / Co-Founders", postPreSeed: "80.00%", postSeed: "65.95%" },
    { shareholder: "ESOP (Pool de Opciones)", postPreSeed: "15.00%", postSeed: "12.38%" },
    { shareholder: "Inversores F&F (Pre-Seed)", postPreSeed: "5.00%", postSeed: "5.00%" },
    { shareholder: "Inversores Seed ($500k)", postPreSeed: "0.00%", postSeed: "16.66%" },
];

const capTableScenariosData = {
    base: [
        { metric: 'Inversión', preSeed: 100000, seed: 500000, note: '-' },
        { metric: 'Participación Estimada (%)', preSeed: '5.0%', seed: '16.66%', note: 'Basado en cap de $2M (SAFE) y valuación $2.5M (Seed)' },
        { metric: 'Valor Estimado a Salida', preSeed: 900000, seed: 3000000, note: 'Salida proyectada a 5 años: $18M (2x sobre ingresos de $9M)' },
        { metric: 'Multiplicador (MoIC)', preSeed: '9.0x', seed: '6.0x', note: 'Cada USD invertido se multiplica x9 / x6' },
        { metric: 'IRR Estimado (a 5 años)', preSeed: '97%', seed: '43%', note: 'Retorno compuesto anual, conservador' },
    ],
};

const simulatorValuations = [1000000, 1500000, 2000000, 2500000, 3000000, 3500000, 4000000];
const preSeedValuationCap = 2000000;

const rampUpSummaryData=[{concept:"Total Ingresos Netos",value:205384},{concept:"Total Costos Variables",value:-201950},{concept:"Margen de Contribución",value:3434},{concept:"OPEX Total",value:-50000},{concept:"EBITDA Final",value:-46566},{concept:"Cash Flow EOY",value:53434}];
const whatIfBaseData={cashFlow:[{concept:"Capital Inicial (Pre-Seed/Seed)",y2025:100000,y2026:0,y2027:500000,y2028:0},{concept:"Neto Cash Flow Operativo (EBITDA)",y2025:-46566,y2026:382,y2027:-355584,y2028:64528},{concept:"B/F (Brought Forward)",y2025:0,y2026:53434,y2027:53815,y2028:198231},{concept:"Closing Balance",y2025:53434,y2026:53815,y2027:198231,y2028:262759}],pl:[{concept:"Ingresos Netos",y1:2552714,y2:4811431,y3:8062089},{concept:"Costos Variables (COGS + CAC)",y1:-2152332,y2:-4047016,y3:-6765560},{concept:"Margen de Contribución",y1:400382,y2:764415,y3:1296529},{concept:"Gastos Operativos (OPEX)",y1:-400000,y2:-1120000,y3:-1232000},{concept:"EBITDA",y1:382,y2:-355585,y3:64529}]};
const scenarioAssumptionsData=[{name:"Base",growthAndProfitability:[{indicator:"Crecimiento Año 2",detail:"De 3.120 a ~5.616 reservas",value:"80%"},{indicator:"Crecimiento Año 3",detail:"De 5.616 a ~8.986 reservas",value:"60%"},{indicator:"Reservas Objetivo Año 1",detail:"Volumen necesario para lograr EBITDA positivo",value:"3120"},{indicator:"Ticket Promedio",detail:"reserva de 2 pax promedio Año 1",value:"$746"},{indicator:"CAC",detail:"CAC Base",value:"$65"},{indicator:"Ajuste Ticket Promedio YOY",detail:"Inflación dólar + ligera optimización",value:"5%"},{indicator:"Punto de Equilibrio",detail:"Volumen necesario para lograr Break Even",value:"Año 1: 3117 / Año 2: 8228 / Año 3: 8538"}]},{name:"Optimista",growthAndProfitability:[{indicator:"Crecimiento Año 2",detail:"Sobre reservas del Año 1",value:"100%"},{indicator:"Crecimiento Año 3",detail:"Proyección a futuro",value:"70%"},{indicator:"Reservas Objetivo Año 1",detail:"Volumen base del escenario",value:"3744"},{indicator:"Ticket Promedio",detail:"reserva de 2 pax promedio Año 1",value:"$760"},{indicator:"CAC",detail:"CAC Optimista",value:"$60"},{indicator:"Ajuste Ticket Promedio YOY",detail:"Mejora en monetización + inflación",value:"6%"},{indicator:"Punto de Equilibrio",detail:"Volumen necesario para lograr Break Even",value:"Año 1: 3634 / Año 2: 7430 / Año 3: 7614"}]},{name:"Desaceleracion",growthAndProfitability:[{indicator:"Crecimiento Año 2",detail:"Sobre reservas del Año 1",value:"50%"},{indicator:"Crecimiento Año 3",detail:"Proyección a futuro",value:"40%"},{indicator:"Reservas Objetivo Año 1",detail:"Volumen base del escenario",value:"2496"},{indicator:"Ticket Promedio",detail:"reserva de 2 pax promedio Año 1",value:"$700"},{indicator:"CAC",detail:"CAC Desaceleracion",value:"$75"},{indicator:"Ajuste Ticket Promedio YOY",detail:"Ajuste mínimo por contexto conservador",value:"3%"},{indicator:"Punto de Equilibrio",detail:"Volumen necesario para lograr Break Even",value:"Año 1: 2754 / Año 2: 9967 / Año 3: 4058"}]}];
const generateScenarioData=(baseData,revenueChange,costChange,opexChange)=>{const applyChange=(value,percentage)=>value*(1+percentage);const newPl=baseData.pl.map(item=>{let y1=item.y1;let y2=item.y2;let y3=item.y3;if(item.concept==="Ingresos Netos"){y1=applyChange(item.y1,revenueChange);y2=applyChange(item.y2,revenueChange);y3=applyChange(item.y3,revenueChange)}else if(item.concept.includes("Costos")){y1=applyChange(item.y1,costChange);y2=applyChange(item.y2,costChange);y3=applyChange(item.y3,costChange)}else if(item.concept.includes("OPEX")){y1=applyChange(item.y1,opexChange);y2=applyChange(item.y2,opexChange);y3=applyChange(item.y3,opexChange)}return{...item,y1,y2,y3}});const recalculateTotals=pl=>{const ingresos=pl.find(i=>i.concept==="Ingresos Netos");const costos=pl.find(i=>i.concept.includes("Costos"));const opex=pl.find(i=>i.concept.includes("OPEX"));const margen=pl.find(i=>i.concept.includes("Margen"));const ebitda=pl.find(i=>i.concept==="EBITDA");if(!ingresos||!costos||!opex||!margen||!ebitda){console.error("P&L data missing for recalculation");return pl}margen.y1=ingresos.y1+costos.y1;margen.y2=ingresos.y2+costos.y2;margen.y3=ingresos.y3+costos.y3;ebitda.y1=margen.y1+opex.y1;ebitda.y2=margen.y2+opex.y2;ebitda.y3=margen.y3+opex.y3;return pl};const finalPl=recalculateTotals(newPl);const ebitda=finalPl.find(i=>i.concept==="EBITDA");const cashFlow=JSON.parse(JSON.stringify(baseData.cashFlow));const ebitdaCf=cashFlow.find(i=>i.concept.includes("EBITDA"));const broughtForward=cashFlow.find(i=>i.concept==="B/F (Brought Forward)");const closingBalance=cashFlow.find(i=>i.concept==="Closing Balance");const capital=cashFlow.find(i=>i.concept.includes("Capital"));if(!ebitda||!ebitdaCf||!broughtForward||!closingBalance||!capital){console.error("Cash Flow data missing for recalculation");return{pl:finalPl,cashFlow}}ebitdaCf.y2026=ebitda.y1;ebitdaCf.y2027=ebitda.y2;ebitdaCf.y2028=ebitda.y3;closingBalance.y2026=broughtForward.y2026+ebitdaCf.y2026+capital.y2026;broughtForward.y2027=closingBalance.y2026;closingBalance.y2027=broughtForward.y2027+ebitdaCf.y2027+capital.y2027;broughtForward.y2028=closingBalance.y2027;closingBalance.y2028=broughtForward.y2028+ebitdaCf.y2028+capital.y2028;return{pl:finalPl,cashFlow}};
const whatIfScenariosData={base:whatIfBaseData,optimista:generateScenarioData(whatIfBaseData,0.25,0.15,0.10),desaceleracion:{pl:[{concept:"Ingresos Netos",y1:1914536,y2:3608573,y3:6046567},{concept:"Costos Variables (COGS + CAC)",y1:-1829482,y2:-3439964,y3:-5750726},{concept:"Margen de Contribución",y1:85053,y2:168610,y3:295841},{concept:"Gastos Operativos (OPEX)",y1:-380000,y2:-1064000,y3:-1170400},{concept:"EBITDA",y1:-294947,y2:-895390,y3:105036}],cashFlow:[{concept:"Capital Inicial (Pre-Seed/Seed)",y2025:100000,y2026:0,y2027:500000,y2028:0},{concept:"Neto Cash Flow Operativo (EBITDA)",y2025:-46566,y2026:-294947,y2027:-895390,y2028:105036},{concept:"B/F (Brought Forward)",y2025:0,y2026:53434,y2027:-241513,y2028:-636903+500000+105036+117120-(53434+0-294947)},{concept:"Closing Balance",y2025:53434,y2026:-241513,y2027:-636903,y2028:117120}]}};

// --- HELPER FUNCTIONS ---
const formatCurrency=(value,digits=0)=>{const formattedValue=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value);return value<0?`<span class="text-red-500">${formattedValue}</span>`:`<span class="text-slate-800">${formattedValue}</span>`};
const formatPercentage=(value)=>new Intl.NumberFormat('en-US',{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2}).format(value);

// --- RENDER FUNCTIONS ---
const renderSection=(title,content,subtitle='')=>`<section class="mb-12 bg-white p-6 rounded-xl shadow-lg border border-slate-200"><h2 class="text-2xl font-bold text-cyan-600 mb-1">${title}</h2>${subtitle?`<p class="text-sm text-slate-500 mb-4">${subtitle}</p>`:''} ${content}</section>`;
const renderTable=(headers,rows,footer=null)=>`<div class="overflow-x-auto"><table class="min-w-full"><thead class="bg-slate-100"><tr>${headers.map(h=>`<th scope="col" class="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">${h}</th>`).join('')}</tr></thead><tbody class="bg-white divide-y divide-slate-200">${rows.map(row=>`<tr>${row.map((cell,index)=>`<td class="px-4 py-4 whitespace-nowrap text-sm ${index===0?'font-medium text-slate-900':'text-slate-600'}">${cell}</td>`).join('')}</tr>`).join('')}</tbody> ${footer?`<tfoot class="bg-slate-100"><tr class="font-bold">${footer.map(f=>`<td class="px-4 py-3 text-sm text-slate-800">${f}</td>`).join('')}</tr></tfoot>`:''}</table></div>`;
const renderGlossary=()=>`<div class="grid md:grid-cols-2 gap-6">${glossaryData.map(item=>`<div class="bg-slate-50/70 p-4 rounded-lg border border-slate-200"><h3 class="font-bold text-lg text-cyan-700">${item.term}</h3><p class="text-sm font-semibold text-slate-600 mb-2">${item.title}</p><p class="text-sm text-slate-500 mb-3"><strong class="text-slate-600">¿Qué es?</strong> ${item.definition}</p><p class="text-sm text-slate-500"><strong class="text-slate-600">Analogía:</strong> ${item.analogy}</p></div>`).join('')}</div>`;
const renderCapTable=()=>`<div class="space-y-8"><div><h3 class="text-lg font-semibold text-slate-700 mb-3">Propiedad Accionaria (Estimada)</h3> ${renderTable(['Accionista','Post-Ronda Pre-Seed','Post-Ronda Seed'],capTableShareholdersData.map(item=>[item.shareholder,item.postPreSeed,item.postSeed]))}</div><div><h3 class="text-lg font-semibold text-slate-700 mb-3">Escenario Base</h3><p class="text-sm text-slate-500 mb-4">Proyección realista a 5 años para inversores, basada en un crecimiento y múltiplos conservadores.</p> ${renderTable(['Métrica','Pre-Seed (SAFE)','Seed (Equity)','Supuestos Clave'],capTableScenariosData.base.map(item=>[item.metric,typeof item.preSeed==='number'?formatCurrency(item.preSeed):item.preSeed,typeof item.seed==='number'?formatCurrency(item.seed):item.seed,item.note]))}</div></div>`;
const renderInteractiveSimulator=()=>`<div class="grid md:grid-cols-2 gap-8 items-start"><div class="bg-slate-50/70 p-6 rounded-lg border border-slate-200 space-y-4"><div><label for="investment-amount" class="block text-sm font-medium text-slate-700">Monto de Inversión (USD)</label><input type="number" id="investment-amount" value="" placeholder="Ej: 5000" class="mt-1 w-full bg-white p-2 rounded-md border-slate-300 text-slate-900 focus:ring-cyan-500 focus:border-cyan-500"/></div><div><label for="valuation-selector" class="block text-sm font-medium text-slate-700">Valuación Post-Ronda Seed</label><select id="valuation-selector" class="mt-1 block w-full bg-slate-100 border-slate-300 rounded-md shadow-sm p-2 text-slate-900">${simulatorValuations.map(v=>`<option value="${v}" ${v===2000000?'selected':''}>${formatCurrency(v)}</option>`).join('')}</select></div><div class="pt-4 text-center"><p class="text-slate-500 text-sm">Resultados Estimados de tu Inversión</p><div class="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-4"><div class="bg-slate-100 p-3 rounded-md"><span class="text-xs text-slate-500 block">Participación</span><span id="result-percentage" class="text-lg font-bold text-cyan-600"></span></div><div class="bg-slate-100 p-3 rounded-md"><span class="text-xs text-slate-500 block">Valor Participación</span><span id="result-value" class="text-lg font-bold text-cyan-600"></span></div><div class="bg-slate-100 p-3 rounded-md"><span class="text-xs text-slate-500 block">Ganancia Estimada</span><span id="result-gain" class="text-lg font-bold text-green-600"></span></div></div></div></div><div class="text-sm text-slate-500 space-y-4"><h3 class="text-lg font-semibold text-slate-700">¿Cómo usar el simulador?</h3><ul class="list-disc list-inside space-y-1"><li>En la celda de la izquierda, escribí cuánto querés invertir.</li><li>Seleccioná una valuación posible para la Ronda Seed.</li></ul><div class="bg-cyan-50 border border-cyan-200 rounded-lg p-4"><h4 class="font-bold text-cyan-800">🛡️ ¿Qué pasa con tu inversión?</h4><p>Utilizamos un instrumento llamado SAFE con un <strong class="text-slate-800">Cap de Valuación de ${formatCurrency(preSeedValuationCap)}</strong>. Si la valuación de la Ronda Seed es mayor al Cap, tu inversión convierte a acciones a la valuación del Cap, asegurándote una mayor participación. Si es menor, convierte a la valuación de la ronda, protegiendo el valor de tu inversión.</p></div><p class="text-xs italic"><strong>Importante:</strong> Este es un modelo simplificado. Las cifras son estimaciones.</p></div></div>`;
const renderRampUp=()=>`<div class="space-y-8"><p class="text-sm text-slate-500">Resumen financiero consolidado con supuestos para el período de arranque (Q3/Q4 2025), sentando las bases para el crecimiento futuro.</p> ${renderTable(['Concepto','Monto (USD)'],rampUpSummaryData.map(item=>[item.concept,`<span class="${item.value<0?'text-red-500':''}">${formatCurrency(item.value)}</span>`]))}</div>`;
const renderWhatIfAnalysis=()=>`<h2 class="text-3xl font-bold text-slate-800 mb-6 text-center">Análisis What-If (Proyecciones 2026-2028)</h2><div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6"><div class="space-y-6"><h3 class="text-lg font-semibold text-slate-700">P&L Proyectado (2026-2028)</h3><div id="what-if-pl-container"></div></div><div class="space-y-6"><h3 class="text-lg font-semibold text-slate-700">Cash Flow Proyectado (2025-2028)</h3><div id="what-if-cash-flow-container"></div></div></div>`;
const renderScenarioAssumptions=()=>`<h2 class="text-3xl font-bold text-slate-800 mb-6 text-center">Supuestos por Escenario</h2><div id="scenario-details-container" class="bg-white p-8 rounded-xl shadow-md border border-slate-200"></div>`;
const renderScenarioDetailsTable=scenario=>`<h3 class="text-2xl font-semibold text-slate-800 mb-6">Supuestos del Escenario: ${scenario.name}</h3><h4 class="text-xl font-medium text-cyan-700 mb-4">Supuestos de Crecimiento y Meta de Rentabilidad</h4><div class="overflow-x-auto"><table class="min-w-full bg-slate-50 rounded-lg overflow-hidden"><thead class="bg-slate-200"><tr><th class="py-3 px-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">INDICADOR</th><th class="py-3 px-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">DETALLE</th><th class="py-3 px-4 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">VALOR</th></tr></thead><tbody class="divide-y divide-slate-200">${scenario.growthAndProfitability.map(item=>`<tr class="hover:bg-slate-100 transition-colors duration-150"><td class="py-3 px-4 text-sm font-medium text-slate-700">${item.indicator}</td><td class="py-3 px-4 text-sm text-slate-500">${item.detail}</td><td class="py-3 px-4 text-sm text-slate-700">${item.value}</td></tr>`).join('')}</tbody></table></div>`;
const renderGlobalScenarioControl=()=>`<div class="flex justify-center space-x-4 mb-8"><button data-scenario-select="base" class="px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 bg-cyan-600 text-white shadow-lg">Base</button><button data-scenario-select="optimista" class="px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 bg-white text-slate-700 border border-slate-300 hover:bg-slate-100">Optimista</button><button data-scenario-select="desaceleracion" class="px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 bg-white text-slate-700 border border-slate-300 hover:bg-slate-100">Desaceleración</button></div>`;

// --- MAIN APP ---

const App = () => {
    const root = document.getElementById('root');
    if (!root) return;

    root.innerHTML = `
        <body class="bg-slate-50">
            <header class="bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-200">
                <div class="flex items-center">
                    <img src="logo-dark.png" alt="Randomtrip Logo" class="h-12 w-auto" />
                </div>
            </header>

            <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="text-center mb-16">
                    <h1 class="text-6xl md:text-7xl font-extrabold leading-tight tracking-tight text-white text-center mb-4">
                        Una invitación a ser parte de <br /> nuestra historia
                    </h1>
                    <p class="text-lg md:text-xl text-slate-300 text-center max-w-2xl mx-auto">
                        Este no es solo un documento financiero; es una ventana a la visión y el potencial de Randomtrip.
                    </p>
                </div>

                ${renderSection('Para Empezar: Un Glosario Simple', renderGlossary(), 'Entendé los términos clave de una inversión en startups, explicados de forma sencilla.')}
                ${renderSection('Nuestros Números: Proyecciones y Cap Table', renderCapTable())}
                ${renderSection('Tu Inversión: Simulador Interactivo Pre-Seed', renderInteractiveSimulator(), 'Calcula el potencial de tu inversión SAFE en la ronda Seed')}
                ${renderSection('Plan de Arranque: Resumen Q3/Q4 2025', renderRampUp())}

                <section class="mb-12 bg-slate-100 p-6 rounded-xl">
                    ${renderGlobalScenarioControl()}
                    ${renderScenarioAssumptions()}
                    <div class="my-10 border-t border-slate-200 pt-10"></div> ${renderWhatIfAnalysis()}
                </section>
                </main>

            <footer class="mt-12 pt-8 pb-8 border-t border-slate-200">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500">
                     <p class="font-bold text-lg text-slate-700 mb-1">Randomtrip</p>
                     <p class="text-xs tracking-wider font-semibold uppercase">WONDER. WANDER. REPEAT.</p>
                     <p class="text-xs mt-4">&copy; 2025 Randomtrip. Información confidencial. Todos los derechos reservados.</p>
                </div>
            </footer>
        </body>
    `;

    // --- EVENT LISTENERS & DYNAMIC CONTENT ---

    function setupInteractiveSimulator() {
        const investmentAmountInput = document.getElementById('investment-amount') as HTMLInputElement;
        const valuationSelector = document.getElementById('valuation-selector') as HTMLSelectElement;
        const resultPercentageSpan = document.getElementById('result-percentage');
        const resultValueSpan = document.getElementById('result-value');
        const resultGainSpan = document.getElementById('result-gain');

        const calculateInvestment = () => {
            const investmentAmount = parseFloat(investmentAmountInput.value);
            const postSeedValuation = parseFloat(valuationSelector.value);

            if (isNaN(investmentAmount) || investmentAmount <= 0 || isNaN(postSeedValuation) || postSeedValuation <= 0) {
                if (resultPercentageSpan) resultPercentageSpan.textContent = '-';
                if (resultValueSpan) resultValueSpan.textContent = '-';
                if (resultGainSpan) resultGainSpan.textContent = '-';
                return;
            }
            
            const conversionValuation = Math.min(postSeedValuation, preSeedValuationCap);
            const ownershipPercentage = (investmentAmount / conversionValuation);
            const participationValue = postSeedValuation * ownershipPercentage;
            const estimatedGain = participationValue - investmentAmount;

            if (resultPercentageSpan) resultPercentageSpan.textContent = (ownershipPercentage * 100).toFixed(2) + '%';
            if (resultValueSpan) resultValueSpan.innerHTML = formatCurrency(participationValue);
            if (resultGainSpan) {
                resultGainSpan.innerHTML = formatCurrency(estimatedGain);
                resultGainSpan.classList.remove('text-green-600', 'text-red-500');
                resultGainSpan.classList.add(estimatedGain >= 0 ? 'text-green-600' : 'text-red-500');
            }
        };

        investmentAmountInput.addEventListener('input', calculateInvestment);
        valuationSelector.addEventListener('change', calculateInvestment);
        
        calculateInvestment(); 
    }

    function setupGlobalScenarioControl() {
        const scenarioButtons = document.querySelectorAll('[data-scenario-select]');
        const whatIfPlContainer = document.getElementById('what-if-pl-container');
        const whatIfCashFlowContainer = document.getElementById('what-if-cash-flow-container');
        const scenarioDetailsContainer = document.getElementById('scenario-details-container');


        const updateAllSections = (selectedScenarioName) => {
            scenarioButtons.forEach(button => {
                const isSelected = (button as HTMLElement).dataset.scenarioSelect === selectedScenarioName;
                button.classList.toggle('bg-cyan-600', isSelected);
                button.classList.toggle('text-white', isSelected);
                button.classList.toggle('shadow-lg', isSelected);
                button.classList.toggle('bg-white', !isSelected);
                button.classList.toggle('text-slate-700', !isSelected);
                button.classList.toggle('border-slate-300', !isSelected);
                button.classList.toggle('hover:bg-slate-100', !isSelected);
            });

            const whatIfData = whatIfScenariosData[selectedScenarioName];
            if (whatIfData && whatIfPlContainer && whatIfCashFlowContainer) {
                const plHeaders = ['Concepto', 'Año 1 (2026)', 'Año 2 (2027)', 'Año 3 (2028)'];
                const plRows = whatIfData.pl.map(item => [
                    item.concept,
                    formatCurrency(item.y1),
                    formatCurrency(item.y2),
                    formatCurrency(item.y3)
                ]);
                whatIfPlContainer.innerHTML = renderTable(plHeaders, plRows);

                const cfHeaders = ['Concepto', '2025 (Q3/Q4)', '2026', '2027', '2028'];
                const cfRows = whatIfData.cashFlow.map(item => [
                    item.concept,
                    formatCurrency(item.y2025),
                    formatCurrency(item.y2026),
                    formatCurrency(item.y2027),
                    formatCurrency(item.y2028)
                ]);
                whatIfCashFlowContainer.innerHTML = renderTable(cfHeaders, cfRows);
            }

            const scenarioAssumptions = scenarioAssumptionsData.find(s => s.name.toLowerCase() === selectedScenarioName);
            if (scenarioAssumptions && scenarioDetailsContainer) {
                scenarioDetailsContainer.innerHTML = renderScenarioDetailsTable(scenarioAssumptions);
            }
        };

        scenarioButtons.forEach(button => {
            button.addEventListener('click', () => {
                const selectedScenario = (button as HTMLElement).dataset.scenarioSelect;
                if (selectedScenario) {
                    updateAllSections(selectedScenario);
                }
            });
        });

        updateAllSections('base');
    }

    setupInteractiveSimulator();
    setupGlobalScenarioControl();
};

document.addEventListener('DOMContentLoaded', App);
