import { inlineGalleryScript } from './gallery-scripts.mjs'
import { fileURLToPath } from 'node:url'
import { inlineGalleryPhotos } from './gallery-photos.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from './browser.mjs'

// Only local workspaces with a self-contained renderer and binding use this shell.
const pages = new Map([
  ['nintendo-2001', {render:'consoleLibrary', bind:'bindConsoleLibrary', title:'Media library · Nintendo 2001', back:'Back to library'}],
  ['dell-1996', {render:'computerDirectory', bind:'bindComputerDirectory', title:'Computer directory · Dell 1996', back:'Back to catalogue'}],
  ['tesla', {render:'touringBuild', bind:'bindTouringBuild', title:'Touring configuration · Tesla', back:'Back to build'}],
  ['renault', {render:'cityPacks', bind:'bindCityPacks', title:'City edition · Renault', back:'Back to packages'}],
  ['lamborghini', {render:'paintStudio', bind:'bindPaintStudio', title:'Exterior finishes · Lamborghini', back:'Back to studio'}],
  ['ferrari', {render:'monzaArchive', bind:'bindMonzaArchive', title:'Monza racing archive · Ferrari', back:'Back to archive'}],
  ['bugatti', {render:'atelierExterior', bind:'bindAtelierExterior', title:'Exterior details · Bugatti', back:'Back to exterior'}],
  ['bmw-m', {render:'northSession', bind:'bindNorthSession', title:'Lap 04 · BMW M', back:'Back to lap'}],
  ['bmw', {render:'touringTrims', bind:'bindTouringTrims', title:'Touring comparison · BMW', back:'Back to comparison'}],
  ['palantir', {render:'varianceCase', bind:'bindVarianceCase', title:'Case 402 · Palantir', back:'Back to case'}],
  ['mckinsey', {render:'hybridSurvey', bind:'bindHybridSurvey', title:'Changing patterns of work · McKinsey', back:'Back to exhibit'}],
  ['deloitte', {render:'practiceFinder', bind:'bindPracticeFinder', title:'Find a specialist · Deloitte', back:'Back to directory'}],
  ['wired', {render:'sleeperFeature', bind:'bindSleeperFeature', title:'Inside the night train · WIRED', back:'Back to feature'}],
  ['vodafone', {render:'planBalance', bind:'bindPlanBalance', title:'Mobile allowances · Vodafone', back:'Back to allowances'}],
  ['uber', {render:'marketPickup', bind:'bindMarketPickup', title:'Central Station pickup · Uber', back:'Back to pickup'}],
  ['threads', {render:'riversideThread', bind:'bindRiversideThread', title:'Riverside walk · Threads', back:'Back to conversation'}],
  ['theverge', {render:'signalEdition', bind:'bindSignalEdition', title:'The Signal · The Verge', back:'Back to edition'}],
  ['suno', {render:'nightTakes', bind:'bindNightTakes', title:'Night train · Suno', back:'Back to drafts'}],
  ['spotify', {render:'eveningMix', bind:'bindEveningMix', title:'Evening walk · Spotify', back:'Back to queue'}],
  ['spacex', {render:'polarWindow', bind:'bindPolarWindow', title:'Mission 08 · SpaceX', back:'Back to timeline'}],
  ['playstation', {render:'gliderEditions', bind:'bindGliderEditions', title:'Cloudbreak Reach · PlayStation', back:'Back to editions'}],
  ['pinterest', {render:'coastBoard', bind:'bindCoastBoard', title:'Weekend inspiration · Pinterest', back:'Back to pins'}],
  ['oura', {render:'activityWeek', bind:'bindActivityWeek', title:'Your week · Oura', back:'Back to your week'}],
  ['nvidia', {render:'frameLab', bind:'bindFrameLab', title:'Studio benchmarks · NVIDIA', back:'Back to benchmarks'}],
  ['hp', {render:'driverDesk', bind:'bindDriverDesk', title:'Notebook drivers · HP', back:'Back to drivers'}],
  ['ghost', {render:'weekendLetter', bind:'bindWeekendLetter', title:'Weekend dispatch · Ghost', back:'Back to draft'}],
  ['dji', {render:'flightGallery', bind:'bindFlightGallery', title:'Through the lens · DJI', back:'Back to shots'}],
  ['aljazeera', {render:'railCoverage', bind:'bindRailCoverage', title:'Riverfront to Central · Al Jazeera', back:'Back to coverage'}],
  ['1win', {render:'fixtureBoard', bind:'bindFixtureBoard', title:'Live fixtures · 1win', back:'Back to fixtures'}],
  ['starbucks', {render:'lattePickup', bind:'bindLattePickup', title:'Iced Caffè Latte · Starbucks', back:'Back to drink'}],
  ['shopify', {render:'stonewareShop', bind:'bindStonewareShop', title:'Storefront themes · Shopify', back:'Back to themes'}],
  ['ysl', {render:'atelierLook', bind:'bindAtelierLook', title:'Look 08 · Saint Laurent', back:'Back to collection'}],
  ['nike', {render:'tempoRunner', bind:'bindTempoRunner', title:'Tempo 03 · Nike', back:'Back to shoes'}],
  ['mydealz', {render:'marketOffer', bind:'bindMarketOffer', title:'Studio Mini deal · mydealz', back:'Back to offer'}],
  ['meta', {render:'studioDock', bind:'bindStudioDock', title:'Studio charging dock · Meta', back:'Back to dock'}],
  ['airbnb', {render:'stayShortlist', bind:'bindStayShortlist', title:'A weekend away · Airbnb', back:'Back to stays'}],
  ['wise', {render:'transferQuote', bind:'bindTransferQuote', title:'Transfer quote · Wise', back:'Back to quote'}],
  ['stripe', {render:'deliveryConsole', bind:'bindDeliveryConsole', title:'Webhook delivery · Stripe', back:'Back to event'}],
  ['squareup', {render:'cafeRegister', bind:'bindCafeRegister', title:'Studio Café · Square', back:'Back to order'}],
  ['revolut', {render:'accountWallet', bind:'bindAccountWallet', title:'My accounts · Revolut', back:'Back to accounts'}],
  ['ramp', {render:'receiptQueue', bind:'bindReceiptQueue', title:'Missing receipts · Ramp', back:'Back to expenses'}],
  ['paypal', {render:'requestReview', bind:'bindRequestReview', title:'Requests for $48 · PayPal', back:'Back to requests'}],
  ['nerdwallet', {render:'subscriptionCosts', bind:'bindSubscriptionCosts', title:'Compare plan costs · NerdWallet', back:'Back to costs'}],
  ['mercury', {render:'invoiceEvidence', bind:'bindInvoiceEvidence', title:'Invoice review · Mercury', back:'Back to invoice'}],
  ['mastercard', {render:'travelBenefits', bind:'bindTravelBenefits', title:'Travel benefits · Mastercard', back:'Back to benefits'}],
  ['kraken', {render:'thresholdAlert', bind:'bindThresholdAlert', title:'Price alert · Kraken', back:'Back to alert'}],
  ['coinbase', {render:'walletActivity', bind:'bindWalletActivity', title:'Wallet activity · Coinbase', back:'Back to activity'}],
  ['chase', {render:'accountComparison', bind:'bindAccountComparison', title:'Account comparison · Chase', back:'Back to comparison'}],
  ['binance', {render:'marketWatch', bind:'bindMarketWatch', title:'Market watch · Binance', back:'Back to watchlist'}],
  ['webflow', {render:'sitePreflight', bind:'bindSitePreflight', title:'Site preflight · Webflow', back:'Back to review'}],
  ['sketch', {render:'symbolStudio', bind:'bindSymbolStudio', title:'Symbol overrides · Sketch', back:'Back to symbol'}],
  ['miro', {render:'workshopBoard', bind:'bindWorkshopBoard', title:'Workshop vote · Miro', back:'Back to workshop'}],
  ['framer', {render:'journalCanvas', bind:'bindJournalCanvas', title:'North journal · Framer', back:'Back to canvas'}],
  ['figma', {render:'annotationBoard', bind:'bindAnnotationBoard', title:'Landing page annotations · Figma', back:'Back to artboard'}],
  ['dribbble', {render:'shotCollection', bind:'bindShotCollection', title:'Studio shortlist · Dribbble', back:'Back to collection'}],
  ['clay', {render:'enrichmentDesk', bind:'bindEnrichmentDesk', title:'Company enrichment · Clay', back:'Back to review'}],
  ['airtable', {render:'storyBase', bind:'bindStoryBase', title:'Editorial calendar · Airtable', back:'Back to stories'}],
  ['zapier', {render:'leadAutomation', bind:'bindLeadAutomation', title:'New lead automation · Zapier', back:'Back to workflow'}],
  ['todoist', {render:'quickTask', bind:'bindQuickTask', title:'Quick capture · Todoist', back:'Back to capture'}],
  ['slack', {render:'threadRoom', bind:'bindThreadRoom', title:'Design conversations · Slack', back:'Back to thread'}],
  ['sap', {render:'purchaseInbox', bind:'bindPurchaseInbox', title:'Purchase approval · SAP', back:'Back to approvals'}],
  ['resend', {render:'deliveryTrace', bind:'bindDeliveryTrace', title:'Delivery events · Resend', back:'Back to events'}],
  ['notion', {render:'handbookOutline', bind:'bindHandbookOutline', title:'Project handbook · Notion', back:'Back to handbook'}],
  ['monday', {render:'releaseBoard', bind:'bindReleaseBoard', title:'Release board · monday.com', back:'Back to board'}],
  ['mintlify', {render:'apiManual', bind:'bindApiManual', title:'List documents · Mintlify', back:'Back to example'}],
  ['loom', {render:'walkthroughPlayer', bind:'bindWalkthroughPlayer', title:'Walkthrough feedback · Loom', back:'Back to player'}],
  ['intercom', {render:'supportDesk', bind:'bindSupportDesk', title:'Shipping inbox · Intercom', back:'Back to case'}],
  ['gitbook', {render:'versionGuide', bind:'bindVersionGuide', title:'Developer guide · GitBook', back:'Back to guide'}],
  ['gamma', {render:'deckEditor', bind:'bindDeckEditor', title:'Product story · Gamma', back:'Back to deck'}],
  ['cal', {render:'bookingReview', bind:'bindBookingReview', title:'Design review · Cal.com', back:'Back to slots'}],
  ['basecamp', {render:'weeklyCheckins', bind:'bindWeeklyCheckins', title:'Weekly check-ins · Basecamp', back:'Back to check-ins'}],
  ['arc', {render:'readerLetter', bind:'bindReaderLetter', title:'A letter to our readers · Sunday Library', back:'Back to letter'}],
  ['supabase', {render:'memberTable', bind:'bindMemberTable', title:'Member editor · Supabase', back:'Back to editor'}],
  ['snowflake', {render:'warehouseUsage', bind:'bindWarehouseUsage', title:'Warehouse usage · Snowflake', back:'Back to usage'}],
  ['sentry', {render:'incidentQueue', bind:'bindIncidentQueue', title:'Error triage · Sentry', back:'Back to issues'}],
  ['sanity', {render:'editorialPreview', bind:'bindEditorialPreview', title:'Editorial preview · Sanity', back:'Back to editor'}],
  ['prisma', {render:'relationExplorer', bind:'bindRelationExplorer', title:'Model relations · Prisma', back:'Back to records'}],
  ['posthog', {render:'checkoutReplay', bind:'bindCheckoutReplay', title:'Checkout replay · PostHog', back:'Back to replay'}],
  ['planetscale', {render:'schemaComparison', bind:'bindSchemaComparison', title:'Schema comparison · PlanetScale', back:'Back to diff'}],
  ['oracle', {render:'purchaseReview', bind:'bindPurchaseReview', title:'Purchase reconciliation · Oracle', back:'Back to invoice'}],
  ['netlify', {render:'buildPreviews', bind:'bindBuildPreviews', title:'Journal previews · Netlify', back:'Back to previews'}],
  ['mongodb', {render:'documentExplorer', bind:'bindDocumentExplorer', title:'Shipping order explorer · MongoDB', back:'Back to document'}],
  ['mixpanel', {render:'onboardingFunnel', bind:'bindOnboardingFunnel', title:'Onboarding funnel · Mixpanel', back:'Back to funnel'}],
  ['hashicorp', {render:'infrastructurePlan', bind:'bindInfrastructurePlan', title:'Terraform plan review · HashiCorp', back:'Back to plan'}],
  ['docker', {render:'pullTarget', bind:'bindPullTarget', title:'Sample API image · Docker', back:'Back to image'}],
  ['databricks', {render:'datasetLineage', bind:'bindDatasetLineage', title:'Dataset lineage · Databricks', back:'Back to lineage'}],
  ['composio', {render:'calendarConsent', bind:'bindCalendarConsent', title:'Calendar access · Composio', back:'Back to calendar'}],
  ['clickhouse', {render:'queryActivity', bind:'bindQueryActivity', title:'Query activity · ClickHouse', back:'Back to queries'}],
  ['circleci', {render:'retryHistory', bind:'bindRetryHistory', title:'Checkout test history · CircleCI', back:'Back to history'}],
  ['algolia', {render:'rankingLab', bind:'bindRankingLab', title:'Search ranking lab · Algolia', back:'Back to rankings'}],
])
if (process.argv[1] === fileURLToPath(import.meta.url)) await exportWorkspace(process.argv[2])

export async function exportWorkspace(id) {
  if (!pages.has(id)) throw new Error('Unknown offline workspace')
  const config = pages.get(id)
  const dir = new URL('../examples/gallery/', import.meta.url)
  const read = file=>readFileSync(new URL(file, dir),'utf8')
  const browser = await acquireBrowser()
  try {
    const page = await browser.newPage({offline:true})
    await page.goto(new URL('index.html#'+id,dir).href)
    const {reference,notes,labels} = await page.evaluate(id=>{
      const {reference,entries} = pageSpecs.get(id)
      const {action,undo} = interactions.get(id)
      const notes = entries.map(({title,content})=>
        `<p><strong>${plain(title)}</strong> · ${plain(content)}</p>`).join('')
      return {reference:plain(reference),notes,labels:{action,undo}}
    },id)
    mkdirSync('dist',{recursive:true})
    for (const ux of [false,true]) {
      const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,interactive-widget=resizes-content">
<title>${config.title}</title>
<style>
* {box-sizing:border-box}
body {margin:0}
#scene {container-type:inline-size;overflow-wrap:anywhere}
#brief {width:min(92%,460px);padding:24px}
#brief::backdrop {background:#13142555}
#brief h2 {margin:0}
#brief button {padding:12px 18px;cursor:pointer;min-height:44px}
${inlineGalleryPhotos(read(id+'.css'))}
</style>
<main id="scene"></main>
<dialog id="brief" class="${id}-notes" aria-labelledby="brief-title">
  <h2 id="brief-title">${reference}</h2>
  ${notes}
  <form method="dialog"><button autofocus>${config.back}</button></form>
</dialog>
<script>
'use strict'
${inlineGalleryScript(id+'.js',read(id+'.js'))}
const state = { step:0, ux:${ux}, flow:{}, alternate:false }
const scene = document.querySelector('#scene')
let dispose
function draw() {
  dispose?.()
  scene.innerHTML = ${config.render}(state,${JSON.stringify(labels)})
  dispose = ${config.bind}(scene,state,draw)
  scene.querySelector('[data-view]').onclick = ()=>document.querySelector('#brief').showModal()
}
draw()
</script>
</html>`
      writeFileSync('dist/'+id+'_design'+(ux?'_ux':'')+'.html',html)
    }
  } finally {
    await releaseBrowser(browser)
  }
}
