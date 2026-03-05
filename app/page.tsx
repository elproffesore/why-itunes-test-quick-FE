import { AlbumOverviewManager } from "@/components/AlbumOverviewManager";
import { Suspense } from "react";

export default function Home() {
    return (
        <div className="font-sans h-dvh w-full">
            <main className="flex flex-col items-center gap-8">
              <h1 className="text-4xl"> Itunes Album Discovery Service</h1>
                <Suspense fallback={<p>Loading the Albums...</p>}>
                    <AlbumOverviewManager></AlbumOverviewManager>
                </Suspense>
            </main>
        </div>
    );
}
