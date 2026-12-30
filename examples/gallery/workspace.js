// The visual reference supplies the palette and type treatment. Both versions
// use the same scene renderer and the same records. Differences belong here.
const layouts = { read: 'Article', studio: 'Editor', chat: 'Conversation', desk: 'Workspace', flow: 'Review', market: 'Overview' }
const plain = escapeText
function navButton(key, text, active = false) {
  return '<button type="button" data-view="' + key + '" aria-pressed="' + active + '">' + plain(text) + '</button>'
}
function detailButton(index, title, active) {
  return '<button type="button" data-entry="' + index + '" aria-pressed="' + active + '">' +
    '<span class="serial">0' + (index + 1) + '</span>' + plain(title) + '</button>'
}
function contextPanel(page, state) {
  const { entries, reference } = page
  const { entry, ux, expanded } = state
  const more = expanded && ux
  return '<section class="context" aria-label="' + plain(reference) + '">' +
    '<div class="section-label">' + plain(reference) + '</div>' +
    '<div class="entries">' + entries.map(({title, content}, i) =>
      '<div class="entry">' + detailButton(i, title, i === entry) +
      ((!ux || i === entry || more) ? '<p>' + plain(content) + '</p>' : '') + '</div>',
    ).join('') + '</div>' +
    (ux ? '<button class="expand" data-expand aria-expanded="' + more + '">' + (more ? 'Selected only' : 'Show all') + '</button>' : '') +
    '</section>'
}
// These tasks supply their own full page while using the shared reference panel.
function workspaceBinding(id) {
  return { character: bindKyoto, cohere: bindRetrieval, deepseek: bindOcean, elevenlabs: bindAudition, gemini: bindPilot, huggingface: bindHub, jobright: bindPortland, langchain: bindRail, midjourney: bindLake, minimax: bindStudio, 'mistral.ai': bindPilotSetup, ollama: bindLlama, openai: bindArchive, 'opencode.ai': bindManual, perplexity: bindLeaves, replicate: bindRidge, runwayml: bindShot, 'together.ai': bindCapacity, v0: bindRevisions, voltagent: bindTrace, 'x.ai': bindRelease, bitbucket: bindAtlas, cursor: bindPatch, expo: bindHandoff, github: bindIssue, gitlab: bindPipeline, jenkins: bindConsoleReview, lovable: bindBriefStudio, nuxt: bindModuleLibrary, raycast: bindLauncher, replit: bindNotebook, retool: bindMapping, storybook: bindStoryCanvas, superhuman: bindInvoiceDesk, svelte: bindLesson, tailwindcss: bindGridLab, vercel: bindDeployments, vite: bindBuildReport, warp: bindCommandHistory, algolia: bindRankingLab, circleci: bindRetryHistory, clickhouse: bindQueryActivity, composio: bindCalendarConsent, databricks: bindDatasetLineage, docker: bindPullTarget, hashicorp: bindInfrastructurePlan, mixpanel: bindOnboardingFunnel, mongodb: bindDocumentExplorer, netlify: bindBuildPreviews, oracle: bindPurchaseReview, planetscale: bindSchemaComparison, posthog: bindCheckoutReplay, prisma: bindRelationExplorer, sanity: bindEditorialPreview, sentry: bindIncidentQueue, snowflake: bindWarehouseUsage, supabase: bindMemberTable, arc: bindReaderLetter, basecamp: bindWeeklyCheckins, cal: bindBookingReview, gamma: bindDeckEditor, gitbook: bindVersionGuide, intercom: bindSupportDesk, loom: bindWalkthroughPlayer, mintlify: bindApiManual, monday: bindReleaseBoard, notion: bindHandbookOutline, resend: bindDeliveryTrace, sap: bindPurchaseInbox, slack: bindThreadRoom, todoist: bindQuickTask, zapier: bindLeadAutomation, airtable: bindStoryBase, clay: bindEnrichmentDesk, dribbble: bindShotCollection, figma: bindAnnotationBoard, framer: bindJournalCanvas, miro: bindWorkshopBoard, sketch: bindSymbolStudio, webflow: bindSitePreflight, binance: bindMarketWatch, chase: bindAccountComparison, coinbase: bindWalletActivity, kraken: bindThresholdAlert, mastercard: bindTravelBenefits, mercury: bindInvoiceEvidence, nerdwallet: bindSubscriptionCosts, paypal: bindRequestReview, ramp: bindReceiptQueue, revolut: bindAccountWallet, squareup: bindCafeRegister, stripe: bindDeliveryConsole, wise: bindTransferQuote, airbnb: bindStayShortlist, meta: bindStudioDock, mydealz: bindMarketOffer, nike: bindTempoRunner, ysl: bindAtelierLook, shopify: bindStonewareShop, starbucks: bindLattePickup, '1win': bindFixtureBoard, 'aljazeera': bindRailCoverage, 'dji': bindFlightGallery, 'ghost': bindWeekendLetter, 'hp': bindDriverDesk, 'nvidia': bindFrameLab, 'oura': bindActivityWeek, 'pinterest': bindCoastBoard, 'playstation': bindGliderEditions, 'spacex': bindPolarWindow, 'spotify': bindEveningMix, 'suno': bindNightTakes, 'theverge': bindSignalEdition, 'threads': bindRiversideThread, 'uber': bindMarketPickup, 'vodafone': bindPlanBalance, 'wired': bindSleeperFeature, 'deloitte': bindPracticeFinder, 'mckinsey': bindHybridSurvey, 'palantir': bindVarianceCase, 'bmw': bindTouringTrims, 'bmw-m': bindNorthSession, 'bugatti': bindAtelierExterior, 'ferrari': bindMonzaArchive, 'lamborghini': bindPaintStudio, 'renault': bindCityPacks, 'tesla': bindTouringBuild, 'dell-1996': bindComputerDirectory, 'nintendo-2001': bindConsoleLibrary }[id]
}
function renderWorkspace(item, state) {
  if (workspaceBinding(item.id) && state.view === 'main') return taskContent(item.id, state)
  const sample = demos.get(item.id)
  const page = pageSpecs.get(item.id)
  const { kind, section, brief, reference, entries } = page
  const { ux, entry, step, view } = state
  const [space, area] = section.split(' / ')
  const tab = layouts[kind]
  const showInfo = view === 'info'
  const status = '<div class="identity">' + plain(item.name) + '</div>'
  const mast = '<div class="brandbar">' + status + '<span class="location">' + plain(space) + ' / ' + plain(area) +
    '</span><div class="worknav">' + navButton('main',tab,view==='main') +
    navButton('info',reference,showInfo) + '</div></div>'
  const title = '<div class="intro"><div class="eyebrow">' + plain(area) + '</div><h2>' + plain(sample.title) +
    '</h2><p>' + plain(brief) + '</p></div>'
  const context = contextPanel(page, state)
  const selected = entries[entry]
  const body = showInfo ? '' : '<section class="work" aria-label="' + plain(item.task) + '">' +
    '<div class="task-surface" aria-live="polite">' + taskContent(item.id, state) + '</div></section>'
  const notes = '<section class="reader"><div class="section-label">' + plain(reference) + '</div>' +
    '<h3>' + plain(selected.title) + '</h3><p>' + plain(selected.content) + '</p>' +
    '<div class="row">' + navButton('main','Return to ' + tab.toLowerCase()) + '</div></section>'
  const foot = '<div class="pagefoot"><span>' + plain(item.name) + '　/　' + plain(area) +
    '</span><button data-top>Back to top ↑</button></div>'
  const layout = showInfo ? '<div class="info-view">' + context + notes + '</div>' :
    '<div class="page-layout">' + body + '</div>'
  return mast + '<div class="body">' + title + layout + '</div>' + foot
}

// Scope each tool to content that can use it. Changes here affect only the UX version.
function prepareTools(root, state) {
  if (!state.ux) return
  const surface = root.querySelector('.task-surface')
  if (!surface) return
  const kind = root.dataset.kind
  const toolbar = document.createElement('div')
  toolbar.className = 'workspace-tools'
  const tool = (label, click) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.onclick = () => click(button)
    toolbar.append(button)
    return button
  }
  if (kind === 'read') {
    const action = 'Large text'
    const update = button => {
      surface.classList.toggle('magnified', state.zoom)
      button.setAttribute('aria-pressed', String(state.zoom))
      button.textContent = state.zoom ? 'Default text' : action
    }
    update(tool(action, button => {
      state.zoom = !state.zoom
      update(button)
    }))
  }
  if (['clickhouse', 'sentry', 'algolia'].includes(root.dataset.profile)) {
    const table = surface.querySelector('[role=table]')
    const rows = [...(table?.querySelectorAll('[role=row]') ?? [])].slice(1)
    if (rows.length > 1) {
      const search = document.createElement('input')
      search.type = 'search'
      search.placeholder = 'Filter rows'
      search.setAttribute('aria-label', 'Filter rows')
      search.value = state.query
      const count = document.createElement('span')
      count.setAttribute('role', 'status')
      const filterRows = () => {
        state.query = search.value
        const q = state.query.trim().toLowerCase()
        for (const r of rows) r.hidden = !r.textContent.toLowerCase().includes(q)
        const n = rows.filter(r => !r.hidden).length
        count.textContent = n ? n + ' / ' + rows.length : 'No matches'
        clear.hidden = !q
      }
      toolbar.append(search, count)
      const clear = tool('Clear filter', () => {
        search.value = ''
        filterRows()
        search.focus()
      })
      search.oninput = filterRows
      filterRows()
      table.before(toolbar)
      return
    }
  }
  if ((kind === 'market' || kind === 'studio') && root.dataset.profile !== 'midjourney') {
    const images = surface.querySelectorAll('.art')
    images.forEach((art, i) => {
      const title = art.innerText.trim() || ('Image ' + (i + 1))
      const enlarge = () => {
        const dialog = document.createElement('dialog')
        dialog.setAttribute('aria-label',title)
        dialog.className = 'lightbox'
        const close = document.createElement('button')
        close.textContent = 'Close preview'
        close.onclick = () => dialog.close()
        const copy = art.cloneNode(true)
        copy.removeAttribute('tabindex')
        copy.removeAttribute('role')
        dialog.append(copy, close)
        root.append(dialog)
        dialog.onclose = () => {
          dialog.remove()
          art.focus()
        }
        dialog.showModal()
      }
      art.tabIndex = 0
      art.setAttribute('role','button')
      art.setAttribute('aria-label','Enlarge ' + title)
      art.onclick = enlarge
      art.onkeydown = event => {
        if (['Enter',' '].includes(event.key)) {
          event.preventDefault()
          enlarge()
        }
      }
      art.insertAdjacentHTML('beforeend','<span class="zoom-mark" aria-hidden="true">⤢</span>')
    })
  }
  if (toolbar.childElementCount) surface.prepend(toolbar)
}
