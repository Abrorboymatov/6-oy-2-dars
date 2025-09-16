import Vector from "./src/assets/Vectorr.svg"
const Chastiy = () => {
       let salom = () => {
        return <div>
            salom dunyo
        </div>
       }


     
return <div>
    <section>
      <h2
        class="font-serif font-semibold text-[22px] text-[#000000] flex justify-center pt-[40px] pb-[30px] sm:text-[36px] sm:pt-[80px] pb-[40px]"
      >
        Частые вопросы
      </h2>
      <div
        class="flex flex-col p-[10px] gap-[6px] sm:grid grid-cols-2 pb-[60px] sm:px-[80px] sm:pb-[80px]"
      >
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Почему цены на ваши услуги ниже, чем у конкурентов?
          </h3>
    <img className="cursor-pointer" src={Vector} alt="" />
        </div>

        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Как вы гарантируете качество услуг?
          </h3>
        <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Как я могу узнать о статусе моего заказа?
          </h3>
          <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Как быстро выполняется заказ?
          </h3>
          <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Какие способы оплаты вы принимаете?
          </h3>
          <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">Меня не заблокируют?</h3>
          <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Как я могу связаться с вами?
          </h3>
          <img className="cursor-pointer" src={Vector} alt="" />
        </div>
        <div class="p-[15px] bg-[#f8f8f9] rounded-[10px] flex justify-between">
          <h3 class="font-medium text-base text-black">
            Что произойдет, если мои подписчики или лайки уйдут?
          </h3>
          <img className="cursor-pointer"  onClick={salom}  src={Vector} alt="" />
        </div>
      </div>
    </section>
</div>
}

export default Chastiy;