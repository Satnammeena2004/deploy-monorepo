// import Image, { type ImageProps } from "next/image";
// import { Button } from "@repo/ui/button";
import styles from "./page.module.css";
import { prismaClient } from "@repo/db/client";
// type Props = Omit<ImageProps, "src"> & {
//   srcLight: string;
//   srcDark: string;
// };
// const ThemeImage = (props: Props) => {
//   const { srcLight, srcDark, ...rest } = props;

//   return (
//     <>
//       <Image {...rest} src={srcLight} className="imgLight" />
//       <Image {...rest} src={srcDark} className="imgDark" />
//     </>
//   );
// };
// console.log("env", process.env);
export default async function Home() {
  const user = await prismaClient.user.findFirst();
  console.log("user from db", user);
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p>{user?.username}</p>
      
      </main>
    </div>
  );
}
