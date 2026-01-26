import AuthenticatedLayout from "../layouts/AuthenticatedLayout";

export default function Dashboard() {
  return (
    <AuthenticatedLayout>
      <div>
        <h1>Welcome to Dashboard</h1>
      </div>
    </AuthenticatedLayout>
  );
}
