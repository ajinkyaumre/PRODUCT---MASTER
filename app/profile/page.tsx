
export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          Learner Profile
        </h1>

        <p className="mt-3 text-slate-600">
          Welcome to Skill-to-Job Translator.
        </p>

        <div className="mt-8 rounded-lg bg-blue-50 p-5">
          <h2 className="font-semibold text-blue-900">
            Your profile setup
          </h2>

          <p className="mt-2 text-sm text-blue-800">
            Your educational details and career preferences
            will be collected here.
          </p>
        </div>
      </div>
    </main>
  );
}

