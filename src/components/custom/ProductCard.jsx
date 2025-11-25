import {
  Card,
  CardHeader,
  CardContent,
  CardMedia,
  CardActions,
} from "@/components/ui/CardModule";
export default function ProductCard({ product }) {
  return (
    <Card key={product.id} className="w-full max-w-96">
      <CardMedia src={product.src} alt={product.alt} className="h-60" />
      <CardHeader title={product.name} />
      <CardContent>{product.description}</CardContent>
      <CardActions>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          View Details
        </button>
      </CardActions>
    </Card>
  );
}
