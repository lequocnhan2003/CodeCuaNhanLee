/* cấu trúc của 1 component */
function heloo() {
  return "goi ham Hello";
}
//Phần 1:Tên component phải viết hoa
function JsxExample() {
  //Phần 2: Logic xử lý nếu có
  let myName = "Nhan";
  //Phần 3 return về JSX
  const obj = {
    name: "Nhan",
    id: 2,
    age: "20",
  };
  //   const x = 20;
  //   let text = "Goodbye";
  //   if (x < 10) {
  //     text = "Hello";
  //   }

  //   const myElement = <h1>{text}</h1>;

  const x = 5;

  const myElement = <h1>{x < 10 ? "Hello" : "Goodbye"}</h1>;
  return (
    //Những phần code trong ngoặc nhọn {} này được gọi là JSX,
    //ví dụ tính biểu thức toán tử cộng trù nhân chia
    //có thể gọi hàm function

    <>
      {3 + 4}
      {console.log(myElement)}
      {console.log("NhatBan")}
      {heloo()}
      <div className="head">JSX1</div>
      <div
        style={{
          color: "red",
          border: "1px solid black",
          padding: "5px 10px",
          borderRadius: "5px",
          backgroundColor: "yellow",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        JSX2
      </div>
      <div>JSX3</div>
      <ul>
        <ol>{obj.name}</ol>
        <ol>{obj.age}</ol>
        <ol>{obj.id}</ol>
      </ul>
      <div>{myName}</div>
    </>
  );
}
//Phần 4 export để sử dụng
//Phần 1,3,4 bắt buộc.Phần 2 có thể ko
export default JsxExample;
