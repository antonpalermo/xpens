import { createFileRoute } from '@tanstack/react-router'

import { LedgerSwitcher } from '@/components/ledger/switcher'

export const Route = createFileRoute('/_dashboard/')({
    component: RouteComponent
})

function RouteComponent() {
    return (
        <div>
            <LedgerSwitcher />
        </div>
    )
}
