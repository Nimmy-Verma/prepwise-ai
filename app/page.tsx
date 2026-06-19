import StudyForm from "./components/StudyForm";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">
        PrepWise AI
      </h1>

      <p className="mt-2 mb-4">
        Smart Study Planner
      </p>

      <StudyForm />
    </main>
  );
}