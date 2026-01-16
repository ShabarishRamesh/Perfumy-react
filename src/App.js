import React from 'react';
import NavBar from './components/NavBar';
import SearchBar from './components/SearchBar';
import ProductSection from './components/ProductSection';
import About from './components/About';
import Footer from './components/Footer';

function App()
{
    return(
    <React.Fragment>
        <NavBar></NavBar>
        <SearchBar></SearchBar>
        <ProductSection></ProductSection>
        <About></About>
        <Footer></Footer>
    </React.Fragment>
    )
}
export default App;