import ClientCinemaSection from "@/components/client/ClientCinemaSection";
import ClientTicketsSection from "@/components/client/ClientTicketsSection";

export default function ClientePage() {
    return (
        <div className="flex h-full flex-col items-center md:flex-row">
            <ClientCinemaSection />
            <ClientTicketsSection />
        </div>
    );
}
