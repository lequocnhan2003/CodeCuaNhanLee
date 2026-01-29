import { Check, ShieldCheck, Undo2 } from "lucide-react";
import styles from "./Policy.module.css";
import type React from "react";
type PropsItem = {
  icon: React.ReactNode;
  title: string;
  decrip: string;
};
let arrs = [
  {
    id: 1,
    icon: <Check />,
    title: "Bo san pham1",
    decrip: "nhan1",
  },
  {
    id: 2,
    icon: <ShieldCheck />,
    title: "Bo san pham2",
    decrip: "nhan2",
  },
  {
    id: 3,
    icon: <Undo2 />,
    title: "Bo san pham3",
    decrip: "nhan3",
  },
];
const PolicyItem = ({ icon, title, decrip }: PropsItem) => {
  return (
    // <ul className={styles.policies}>
    //   <li>
    //     <span>{props.icon}</span>
    //     <strong>{props.title}</strong>
    //     <span>{props.decrip}</span>
    //   </li>
    // </ul>
    arrs.length > 0 &&
    arrs.map((arr, index) => {
      return (
        <ul className={styles.policies}>
          <li key={index}>
            <span>{arr.icon}</span>
            <strong>{arr.title}</strong>
            <span>{arr.decrip}</span>
          </li>
        </ul>
      );
    })
  );
};

const Policy = () => {
  return (
    <>
      <PolicyItem />
      {/* <PolicyItem icon={<Check />} title="Bo san pham1" decrip="nhan1" />
      <PolicyItem icon={<ShieldCheck />} title="Bo san pham2" decrip="nhan2" />
      <PolicyItem icon={<Undo2 />} title="Bo san pham3" decrip="nhan3" /> */}
      {/* <ul className={styles.policies}>
        <li>
          <span>
            <Check />
          </span>
          <strong>Bo san pham</strong>
          <span>Hop,sach huong dan</span>
        </li>
        <li>
          <span>
            <ShieldCheck />
          </span>
          <strong>Bo san pham</strong>
          <span>Hop,sach huong dan</span>
        </li>
        <li>
          <span>
            <Undo2 />
          </span>
          <strong>Bo san pham</strong>
          <span>Hop,sach huong dan</span>
        </li>
      </ul> */}
    </>
  );
};

export default Policy;
