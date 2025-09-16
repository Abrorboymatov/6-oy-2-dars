import Flow from "./src/assets/Flow.png";
import Fram from "./src/assets/Fram.png"

const Footer = () => {
    return <footer
      class="p-[10px] bg-[#f8f8f9] sm:px-[100px] sm:flex items-center justify-between"
    >
      <div class="sm:pt-[34px] h-full">
        <img class="py-[25px]" src={Flow} alt="" />
        <p class="font-normal text-base text-[#000000CC] max-w-[332px]">
          SMMFLOW - сервис, где вы сможете приобрести качественное продвижение в
          социальных сетях по выгодным ценам.
        </p>
        <div>
          <img class="py-[20px]" src={Fram} alt="" />
        </div>
      </div>

      <div class="py-[30px] sm:pt-[34px] h-full">
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Каталог услуг</h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Преимущества</h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Отзывы</h4>
      </div>

      <div class="h-full">
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">
          Политика конфиденциальности
        </h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Публичная оферта</h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">
          Пользовательское соглашение
        </h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Правила сервиса</h4>
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">Контакты</h4>
      </div>

      <div class="h-[full]">
        <form action="text">Нужна помощь?</form>
        <input
          class="bg-[#ebebeb] py-[16px] px-[24px] rounded-[4px] my-[13px]"
          type="text"
          placeholder="Онлайн-чат"
        />
        <h4 class="hover:text-[red] cursor-pointer font-normal text-base text-black">support@smmflow.net</h4>
      </div>
    </footer>
}

export default Footer;