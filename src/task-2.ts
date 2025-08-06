
interface Product {
    readonly id : number;
    title: string;
    description?: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "Tablet",
    description: "Compact and fast",
  },
];

products.forEach((product) => {
  console.log(`Product: ${JSON.stringify(product)}`);
});
