import { useQuery } from '@tanstack/react-query'
import z from 'zod'

import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { request } from '@/lib/request'

import { SELECT_LEDGER_DTO } from '../../../worker/database/schemas/ledgers'

function Ledgers() {
    const { data, isPending, isError } = useQuery({
        queryKey: ['all'],
        queryFn: async () =>
            await request<z.infer<typeof SELECT_LEDGER_DTO>[]>('/api/ledgers')
    })

    if (isPending) {
        return <div>loading</div>
    }

    if (isError) {
        return <div>error</div>
    }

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
