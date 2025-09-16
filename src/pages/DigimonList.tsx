import { useQuery, useQueryClient } from "@tanstack/react-query"
import type { DigimonListItem } from "../interfaces/DigimonListItem"
import DigimonCard from "../components/DigimonCard"
export default function DigimonList() {
    const queryClient = useQueryClient()

    // Queries
    const query = useQuery({ queryKey: ['todos'], queryFn: () => fetch('https://digi-api.com/api/v1/digimon').then(res => res.json()) })
    if (query.isLoading) {
        return <div>Loading...</div>
    }
    if (query.isError) {
        return <div>Error</div>
    }
    return <div>
        <ul style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            listStyleType: "none",

        }}>
            {query.data.content.map((digimonData: DigimonListItem, index: number) => <li key={index}><DigimonCard digimonData={digimonData} /></li>)}
        </ul>
    </div>
}