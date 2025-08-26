import React, { Component } from "react";
import SubjectList from "./component/SubjectList"
import LoginStatus from "./component/LoginStatus"
import  Button  from "./component/Button"
import ClickCounter from "./component/ClickCounter"
import UserForm from "./component/UserForm"
import ThemeSwitcher from "./component/ThemeSwitcher"
import Header from './component/bai7/Header';
import ProductList from './component/bai7/ProductList';
import Cart from './component/bai7/Cart';
 


export default class App extends Component {
  render() {
    return (
      <>
        <SubjectList />
        <LoginStatus />
        <Button />
        <ClickCounter />
        <UserForm />
        <ThemeSwitcher />
        <Header />
        <ProductList onAddToCart={(productName: string, price: number) => {
          console.log(`Added ${productName} with price ${price} to cart.`);
        }} />
        <Cart items={[]} />
      </>
    )
  }
}

