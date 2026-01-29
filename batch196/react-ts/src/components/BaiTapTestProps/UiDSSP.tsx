import styles from "./UiDSSP.module.css";
const UiDSSP = () => {
  type DSSPProsp = {
    id: number;
    img: string;
    tenSP: string;
    gia: number;
    KMai: number;
  };
  let DSSP: DSSPProsp[] = [
    {
      id: 1,
      img: "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/5698/331494/mac-mini-m4-16gb-512gb-bac-mu9e3sa-a-thumb-331494-638659173790375652-600x600.jpg",
      tenSP: " May loc khong khi Xiaomi",
      KMai: 1725000,
      gia: 2000000,
    },
    {
      id: 2,
      img: "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/314849/msi-bravo-15-b7ed-r5-010vn-thumb-638754849999959588-600x600.jpg",
      tenSP: " Robot hut bui",
      KMai: 6500000,
      gia: 7500000,
    },
    {
      id: 3,
      img: "https://cdn.tgdd.vn/Products/Images/42/328454/oppo-a3-black-thumb-1-600x600.jpg",
      tenSP: " Day cap chuyen doi",
      KMai: 300000,
      gia: 350000,
    },
    {
      id: 4,
      img: "https://cdn.tgdd.vn/2024/09/timerseo/231875.jpg",
      tenSP: " choi lau nha",
      KMai: 2300000,
      gia: 2750000,
    },
  ];

  return (
    <>
      <h2 className={styles.theH2}>Danh sach san pham</h2>
      <div className={styles.block_ds}>
        {DSSP.length > 0 &&
          DSSP.map((value) => {
            let discount = 0;
            if (value.KMai > 0) {
              discount = ((value.gia - value.KMai) / value.gia) * 100;
            }
            return (
              <div className={styles.ds_item} key={value.id}>
                <div className={styles.theimg}>
                  <img
                    style={{ width: "150px", height: "150px" }}
                    src={value.img}
                    alt=""
                  />
                  <div className={styles.percent}>
                    Giam {Math.round(discount)}%
                  </div>
                </div>

                <strong>{value.tenSP}</strong>
                {value.KMai > 0 ? (
                  <div className={styles.theP}>
                    <p>{value.KMai.toLocaleString("vi-VN")} VND</p>
                    <del>{value.gia.toLocaleString("vi-VN")}</del>
                  </div>
                ) : (
                  <div className={styles.theP}>
                    <p>{value.gia.toLocaleString("vi-VN")}</p>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </>
  );
};

export default UiDSSP;
