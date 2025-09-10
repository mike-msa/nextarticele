import Image from "next/image";
import img from "../../../public/1.png";
import { TiTick } from "react-icons/ti";
import style from "@/components/home/hero.module.css";

const Hero = () => {
  return (
    <div className={style.hero}>
      <div className={style.heroLeft}>
        <h1 className={style.title}>this is the hero</h1>
        <p className={style.desc}>this is best website</p>
        <div className={style.serv}>
          <div className={style.servItem}>
            <TiTick /> easy to use panel
          </div>
          <div className={style.servItem}>
            <TiTick /> secure the net
          </div>
          <div className={style.servItem}>
            <TiTick /> easy to use panel
          </div>
        </div>
      </div>
      <div>
        <Image
          src={img}
          width={500}
          height={500}
          alt="img"
          className="object-cover rounded-2xl"
        />
      </div>
    </div>
  );
};

export default Hero;
