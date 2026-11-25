import { Outlet } from '@tanstack/react-router'
import { TooltipProvider } from '@/components/ui/tooltip'

export default function RootLayout() {
    return (
        <TooltipProvider>
            <Outlet />
        </TooltipProvider>
    )
}
