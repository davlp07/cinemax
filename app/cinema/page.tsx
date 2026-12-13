import CinemaSelector from "@/components/cinema/CinemaSelector";
import Rooms from "@/components/cinema/Rooms";

export default function CinemaPage() {
    return (
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center gap-6 px-5 py-8 sm:px-8">
            <CinemaSelector />
            <Rooms />
        </div>
    );
}