apps.set('admin', {
  title: 'Assign warehouse access', area: 'Administration · Roles', role: 'Site admin · East only',
  zh: '管理员授权与审计', task: '为 Kai 开通东仓只读权限。先试越权，再核对生效范围、模拟访问、撤销并检查日志。',
  initial: () => ({scope:'East', step:'edit', granted:false, events:[], probe:''}),
  view(s,ux) {
    const identity = '<div class="row"><h2>Kai Lin　 /　 U-032</h2><b>Inventory reader · Request AC-62</b></div>'
    const audit = s.events.length ? ledger(['#','Actor','Event','Target'],s.events.map((e,i)=>[i+1,'East admin',e,'U-032'])) : '<p>No changes yet.</p>'
    const check = `<div class="panel stack"><h2>Simulate as Kai</h2><div class="actions">
      ${action('read','Read East')}${action('write','Adjust East')}${action('west','Read West')}</div>
      <p role="status">${s.probe || 'Choose an operation to check effective access.'}</p></div>`
    if (s.step === 'review' || s.step === 'revoke') {
      const revoke = s.step === 'revoke'
      return identity + `<h2>${revoke ? 'Revoke East reader?' : 'Confirm East reader?'}</h2>
        ${ux ? ledger(['Capability','Current','After change'],[['East · Read',revoke ? 'Allow' : 'Deny',revoke ? 'Deny' : 'Allow'],['East · Adjust','Deny','Deny'],['West · Read','Deny','Deny']]) : 'Inventory read access · East only'}
        ${ux ? note(revoke ? 'Kai will lose the only East read grant in this sample. The audit history remains.' : 'Only East inventory becomes visible. No inventory adjustments or grants to other users.') : ''}
        <div class="actions">${action('cancel','Cancel')}${action(revoke ? 'remove' : 'grant',revoke ? 'Revoke reader' : 'Grant reader','primary')}</div>`
    }
    return identity + `<div class="split"><div class="stack">
      ${s.granted ? `<h2>Active · East reader</h2><p>Read inventory · East only</p>${action('revoke','Review revocation')}` :
        `<h2>No active grants</h2><label>Requested scope<select name="scope">
          ${['East','West','All sites'].map(name=>`<option ${s.scope === name ? 'selected' : ''}>${name}</option>`).join('')}
        </select></label>${ux ? '<p>Delegated scope · East. Refer wider requests to the organization admin.</p>' : ''}${submit('Preview grant')}`}
      </div>${check}</div><h2>Audit history · Local simulation</h2>${audit}`
  },
  act(s,id) {
    if (['read','write','west'].includes(id)) {
      s.probe = ({read:'Read East', write:'Adjust East', west:'Read West'})[id] + (s.granted && id === 'read' ? ' · Allowed' : ' · Denied')
      return
    }
    if (id === 'cancel') { s.step = 'edit'; return }
    if (id === 'submit' && !s.granted && s.step === 'edit') {
      if (s.scope !== 'East') {
        s.events.push('Blocked · '+s.scope)
        return fail('scope','Outside East. Choose East or ask the organization admin. No grant created.')
      }
      s.step = 'review'
    }
    if (id === 'revoke' && s.granted) s.step = 'revoke'
    if ((id === 'grant' && s.step === 'review' && s.scope === 'East') || (id === 'remove' && s.step === 'revoke')) {
      s.granted = id === 'grant'
      s.events.push(s.granted ? 'Granted · East' : 'Revoked · East')
      s.step = 'edit'
      s.probe = ''
    }
  }
})
