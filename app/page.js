import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";

export default function Home() {

  const products = [

    {
      id:1,
      name:"T-Shirt",
      price:25,
      image:"/images/T-shirt.jpg"
    },

    {
      id:2,
      name:"Jeans",
      price:40,
      image:"/images/Jeans.jpg"
    },

    {
      id:3,
      name:"Hoodie",
      price:55,
      image:"/images/hodie.jpg"
    },

    {
      id:4,
      name:"Sneakers",
      price:70,
      image:"/images/shoes.jpg"
    }

  ];

  return (

    <div>

      <Navbar />

      <Banner />

      <div className="products">

        {products.map((product)=>(

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </div>

  );

}