import type { DigimonListItem } from "../interfaces/DigimonListItem";

export default function DigimonCard({ digimonData }: { digimonData: DigimonListItem }) {
    return <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "7px inset #bababa",
        borderRadius: "26px 26px 26px 26px",
        margin: "10px",
        padding: "10px"
    }}>
        <img
            style={{ borderRadius: "26px 26px 26px 26px" }}
            src={digimonData.image}
            alt={digimonData.name} />
        <h2>{digimonData.name}</h2>
    </div>
}