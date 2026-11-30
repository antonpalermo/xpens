import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { LEDGER_KEYS } from '@/contants'
import { request } from '@/lib/request'
import type { Ledger } from '@/types'
import { Skeleton } from '../ui/skeleton'

function useLedgers() {
    return useQuery({
        queryKey: LEDGER_KEYS.all,
        queryFn: async () => await request<Ledger[]>('/api/ledgers')
    })
}

function Ledgers({ ledgers }: { ledgers: Ledger[] }) {
    return ledgers.map(ledger => (
        <DropdownMenuItem key={ledger.id}>{ledger.name}</DropdownMenuItem>
    ))
}

export function LedgerSwitcher() {
    const { data: ledgers, isPending, isError } = useLedgers()

    if (isError) return <div>Error...</div>

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={<Button variant="outline">Open</Button>}
            />
            <DropdownMenuContent>
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Ledgers</DropdownMenuLabel>
                    {isPending ? (
                        <Skeleton className="w-full h-5" />
                    ) : (
                        <Ledgers ledgers={ledgers} />
                    )}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
