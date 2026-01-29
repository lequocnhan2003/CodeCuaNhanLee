import "./App.css";
import UiDSSP from "./components/BaiTapTestProps/UiDSSP";
import ButtonAddToCart from "./components/ButtonAddToCart";
import ButtonPlay from "./components/ButtonPlay";
import Button from "./components/Buttons";
import Image from "./components/Image";
import JsxExample from "./components/JsxExample";
import Policy from "./components/Policy";
import Progress from "./components/Progress";
import Tags from "./components/Tags";
import { ShoppingCart, Phone } from "lucide-react";

function App() {
  return (
    <>
      <h1 className="head">Hello Nhan</h1>
      {/* <Tags name="nhan" />
      <Tags name="bag" />
      <Tags name="koko" />
      <Tags name="nhan" />
      <Button />
      <Image />
      <JsxExample />
      <ButtonAddToCart /> */}
      {/* <Button tyle="vang" name="login" icon={<ShoppingCart size={50} />} />
      <Button tyle="den" name="logout" icon={<Phone size={40} />} />
      <ButtonPlay bgColor="green" label="VTV1" />
      <ButtonPlay bgColor="blue" label="VTV2" />
      <ButtonPlay bgColor="red" label="VTV3" /> */}
      {/* <Policy />
      <Progress /> */}
      <UiDSSP />
    </>
  );
}

export default App;
