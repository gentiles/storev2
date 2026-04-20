import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to My Store</h1>
      <Button
        variant="outline"
        size="lg"
        className="capitalize m-8 hover:bg-blue-100"
      >
        Shop Now
      </Button>
    </div>
  );
}
