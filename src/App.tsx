import { useState, ChangeEvent, useMemo, useTransition } from 'react';
import { generateProducts, filterProducts } from './utils';
import ProductList  from './ProductList';
import './App.css';

const App = () => {
  const [filterTerm, setFilterTerm] = useState('');
  const [inputValue, setInputValue] = useState("")

  const [isPending, startTransition]=useTransition()
  const dummyProducts = useMemo(() => generateProducts(), []);

  const filteredProducts = filterProducts(filterTerm, dummyProducts);

  const updateFilterHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value)

    startTransition(()=>{
      setFilterTerm(event.target.value);
    })
  };

  return (
    <>
      <input className="input" type="text" value={inputValue} onChange={updateFilterHandler} />
      {isPending && <div>Loading...</div>}
      <ProductList products={filteredProducts} />
    </>
  );
}
export default App