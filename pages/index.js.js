import Head from "next/head";
import Intro from "@/components/Intro";
import UnitTable from "@/components/UnitTable";

export default function Home() {
  return (
    <>
      <Head>
        <title>Police Ops Final V3</title>
      </Head>
      <Intro />
      <main className="relative z-10 max-w-5xl mx-auto p-6 text-center">
        <div className="flex items-center justify-center mb-6">
          <img src="/logo-police.png" alt="logo" className="w-16 h-16 mr-3" />
          <h1 className="text-3xl font-bold text-blue-400 drop-shadow-lg">تحديث مركز العمليات للشرطة</h1>
        </div>
        <UnitTable />
      </main>
    </>
  );
}
