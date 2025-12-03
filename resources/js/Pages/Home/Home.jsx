import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import Hero from './Hero';
import ProductsTeaser from './ProductsTeaser';
import StoryTeaser from './StoryTeaser';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <ProductsTeaser />
      <StoryTeaser />
      <Footer />
    </>
  );
}