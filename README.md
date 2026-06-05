# @wk-elting/token-guard

Token guard voor WesselBox tools.

## Installatie
npm install @wk-elting/token-guard

## Gebruik
import { useTokenGuard } from '@wk-elting/token-guard'

function Root() {
  const valid = useTokenGuard({
    toolId: 'jouw-tool-id',
    workerUrl: 'https://wesselbox-api.w-k-elting94.workers.dev',
    wesselboxUrl: 'https://pantrypilot.work'
  })
  if (valid === null) return null
  return <App />
}
