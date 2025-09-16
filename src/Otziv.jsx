import rr from "./assets/rr.svg"
import ss from "./assets/ss.svg"
const Otziv = () => {
    return <div>
         <section>
      <h2 className="font-semibold text-4xl text-center text-black py-[35px]">
        Отзывы клиентов
      </h2>

      <div
        className="flex p-[10px] gap-4 sm:gap-8 overflow-x-auto h-[300px] justify-center"
      >
        <div className="bg-[#F8F8F9] rounded-[14px] p-[15px] snap-center">
          <div className="flex gap-[2px]">
            <img src={rr} alt="" />
            <div>
              <p className="font-medium text-lg text-gray-900">Александр</p>
              <img src={ss} alt="" />
            </div>
          </div>
          <p className="font-normal text-lg text-gray-700 w-[228px] pt-[14px]">
            SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков
            и лайки, все прошло быстро и качественно, всем рекомендую!
          </p>
        </div>

        <div className="bg-[#F8F8F9] rounded-[14px] p-[15px] snap-center">
          <div className="flex gap-[2px]">
            <img src={rr} alt="" />
            <div>
              <p className="font-medium text-lg text-gray-900">Анна</p>
              <img src={ss} alt="" />
            </div>
          </div>
          <p className="font-normal text-lg text-gray-700 w-[228px] pt-[14px]">
            SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков
            и лайки, все прошло быстро и качественно, всем рекомендую!
          </p>
        </div>

        <div className="bg-[#F8F8F9] rounded-[14px] p-[15px] snap-center">
          <div className="flex gap-[2px]">
            <img src={rr} alt="" />
            <div>
              <p className="font-medium text-lg text-gray-900">Дмитрий</p>
              <img src={ss} alt="" />
            </div>
          </div>
          <p className="font-normal text-lg text-gray-700 w-[228px] pt-[14px]">
            SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков
            и лайки, все прошло быстро и качественно, всем рекомендую!
          </p>
        </div>

        <div className="bg-[#F8F8F9] rounded-[14px] p-[15px] snap-center">
          <div className="flex gap-[2px]">
            <img src={rr} alt="" />
            <div>
              <p className="font-serif font-medium text-lg text-gray-900">Ксения</p>
              <img src={ss} alt="" />
            </div>
          </div>
          <p className="font-normal text-lg text-gray-700 w-[228px] pt-[14px]">
            SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков
            и лайки, все прошло быстро и качественно, всем рекомендую!
          </p>
        </div>

        <div className="bg-[#F8F8F9] rounded-[14px] p-[15px] snap-center">
          <div className="flex gap-[2px]">
            <img src={rr} alt="" />
            <div>
              <p className="font-medium text-lg text-gray-900">Александр</p>
              <img src={ss} alt="" />
            </div>
          </div>
          <p
            className="font-serif font-normal text-lg text-gray-700 w-[228px] pt-[14px]"
          >
            SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков
            и лайки, все прошло быстро и качественно, всем рекомендую!
          </p>
        </div>
      </div>
    </section>
    </div>
}

export default Otziv;