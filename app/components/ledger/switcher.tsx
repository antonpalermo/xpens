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

function Ledgers() {
    const { data, isPending, isError } = useQuery({
        queryKey: LEDGER_KEYS.all,
        queryFn: async () => await request<Ledger[]>('/api/ledgers')
    })

    if (isPending) return <div>loading</div> // use skeleton here
    if (isError) return <div>error</div>

    return data.map(ledger => (
        <DropdownMenuItem key={ledger.id}>{ledger.name}</DropdownMenuItem>
    ))
}

export function LedgerSwitcher() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={<Button variant="outline">Open</Button>}
            />
            <DropdownMenuContent>
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Ledgers</DropdownMenuLabel>
                    <Ledgers />
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
