import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My Church" },
    { name: "description", content: "Gerer votre eglise, sans stress" },
  ];
}

export default function Home() {
  return (
    <div className="flex items-center justify-center">
      <h1 className="font-bold">My church</h1>
    </div>
  );
}
