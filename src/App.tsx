import { useState, ChangeEvent, memo, useMemo, useTransition } from 'react';
import { generateProducts, filterProducts } from './utils.ts';
import { ProductList } from './ProductList';
import './App.css';

export const App = memo(() => {
  const [filterTerm, setFilterTerm] = useState('');

  const [isPending, startTransition]=useTransition()
  const dummyProducts = useMemo(() => generateProducts(), []);

  const filteredProducts = filterProducts(filterTerm, dummyProducts);

  const updateFilterHandler = (event: ChangeEvent<HTMLInputElement>) => {
    startTransition(()=>{
      setFilterTerm(event.target.value);
    })
  };

  return (
    <>
      <input className="input" type="text" onChange={updateFilterHandler} />
      {isPending && <div>Loading...</div>}
      <ProductList products={filteredProducts} />
    </>
  );
});
