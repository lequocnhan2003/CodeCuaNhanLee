//cách code 1 component

//  bước 1: tạo 1 function bằng tên bắt đầu bằng chữ in hoa

function Tag(props: any) {
  //bước 2 trả về JSX (nhìn giống HTML)
  return (
    <span
      style={{
        padding: "5px 8px",
        border: "2px solid #000",
        cursor: "pointer",
      }}
    >
      {props.name}
    </span>
  );
}
// bước 3: xuất component ra ngoài để sử dụng
export default Tag;
