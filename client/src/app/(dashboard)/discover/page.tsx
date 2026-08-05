import DiscoverBooks from "@/components/discover/DiscoverBooks";

export default function DiscoverPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Discover Books
        </h1>

        <p className="text-muted-foreground">
          Search millions of books and add them to your library.
        </p>
      </div>

      <DiscoverBooks />
    </div>
  );
}