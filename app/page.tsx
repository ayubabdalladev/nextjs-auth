import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Homepage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">Welcome to My App</h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">This is the homepage.</p>
      <div className="mt-8">
        <Link href="/login">
          <Button>Login</Button>
        </Link>
        <Link href="/register" className="ml-4">
          <Button variant="outline">Register</Button>
        </Link>
      </div>
    </div>
  );
}