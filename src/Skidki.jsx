import bola from "./assets/bola.png"

const Skidki = () => {
return <div>
    <section
      className="flex flex-col gap-[10px] bg-[#0058FF] p-[10px] md:flex-row md:justify-between pt-[24px] mt-[50px]  md:rounded-[40px] sm:pl-[80px]"
    >
      <div>
        <h3
          className="font-semibold text-[18px] text-white max-w-[500px] sm:text-[36px]"
        >
          Скидки до 50% в нашем телеграм-канале
        </h3>
        <p
          className="font-normal text-lg text-white py-[18px] sm:text-[18px] sm:py-[25px]"
        >
          Раздаем промокоды в Telegram каждую неделю
        </p>
        <button
          className="hover:text-[red] rounded-md w-[100px] h-16 py-[8px] pb-[24px] px-[14p] bg-[#2c75ff] font-medium text-lg text-white sm:w-[224px] sm:py-[18px] px-[14p] mb-[96px]"
        >
          Получить промокод
        </button>
      </div>
      <img src={bola} alt="" />
    </section>
</div>
}


export default Skidki;