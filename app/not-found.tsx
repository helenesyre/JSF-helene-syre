import Button from "./_components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[calc(100vh-100px)] gap-4 px-4">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Button variant={"Medium"} color={"Primary"} href="/">
        Go Back Home
      </Button>
    </div>
  );
}
