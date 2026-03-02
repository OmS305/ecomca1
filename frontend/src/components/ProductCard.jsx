import Card from './Card';
import Badge from './Badge';
import Button from './Button';

const ProductCard = ({ product }) => {
  return (
    <Card hover className="overflow-hidden p-0">
      <div className="aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5 space-y-3">
        <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">₹{product.price}</p>
            <p className="text-sm text-gray-500">per unit</p>
          </div>
          <Badge variant="success">
            {product.margin}% margin
          </Badge>
        </div>
        <Button variant="outline" className="w-full">
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
