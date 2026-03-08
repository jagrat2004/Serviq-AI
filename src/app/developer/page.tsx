import DeveloperClient from '@/components/DeveloperClient'
import { getSession } from '@/lib/getSession'
import React from 'react'

async function page() {
    const session = await getSession()
    
    return (
        <>
            <DeveloperClient email={session?.user?.email || ""} />
        </>
    )
}

export default page