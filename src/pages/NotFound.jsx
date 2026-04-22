import { Button } from "../components/ui/button.jsx";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-lg text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-primary">
          404
        </p>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          This page drifted off course.
        </h1>
        <p className="mb-8 text-muted-foreground">
          The page you were looking for does not exist, but the rest of the
          portfolio is still here.
        </p>
        <Button asChild variant="hero" size="lg">
          <a href="/">Back home</a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
