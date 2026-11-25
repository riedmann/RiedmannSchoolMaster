interface ProductCardProps {
    title: string;
    price: number;
    discountPercent?: number;
}

function ProductCard({ title, price, discountPercent }: ProductCardProps) {
    const finalPrice = discountPercent
        ? price - (price * discountPercent) / 100
        : price;

    return (
        <div className="card">
            <h4>{title}</h4>
            <p>Price: {finalPrice} EUR</p>
        </div>
    );
}

export function ProductList() {
    return (
        <section>
            <ProductCard title="Mechanical Keyboard" price={120} discountPercent={10} />
            <ProductCard title="USB-C Cable" price={15} />
        </section>
    );
}