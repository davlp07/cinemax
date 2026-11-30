import CinemaSelector from "@/components/cinema/CinemaSelector";
import Rooms from "@/components/cinema/Rooms";

export default function CinemaPage() {
    return (
        <div className="flex h-full flex-col items-center gap-6 p-6">
            <CinemaSelector />
            <Rooms />
        </div>
    );
}