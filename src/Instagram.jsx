import Vk from "./assets/Vk.svg";
import Tg from "./assets/Telegramm.svg";
import Insta from "./assets/Instagram.svg";
import Tiktok from "./assets/Tiktok.svg"
import Kamera from "./assets/kamera.png";



const Instagram = () => {
    return <div>
    <section class="p-[10px] bg-[#0058FF] mt-[60px] pb-[30px]">
      <h2
        class="font-semibold text-4xl text-center text-white py-[30px] sm:py-[40px]"
      >
        Быстрый заказ
      </h2>
      <div
        class="flex justify-between bg-[#FFFFFF] rounded-[10px] p-3 sm:mx-[10%]"
      >
        <div class="flex gap-[5px] items-center">
          <img src={Insta} alt="" />
          <p class="font-medium text-lg text-gray-900">Instagram</p>
        </div>
        <div class="flex gap-[5px] items-center">
          <img src={Vk} alt="" />
          <p class="font-medium text-lg text-gray-900">VK</p>
        </div>
        <div class="flex gap-[5px] items-center">
          <img src={Tg} alt="" />
          <p class="font-medium text-lg text-gray-900">Telegram</p>
        </div>
        <div class="hidden sm:flex gap-[5px] items-center">
          <img src={Tiktok.svg} alt="" />
          <p class="font-medium text-lg text-gray-900">TikTok</p>
        </div>
        <div class="hidden sm:hidden lg:flex gap-[5px] items-center">
          <img src={Insta} alt="" />
          <p class="font-medium text-lg text-gray-900">YouTube</p>
        </div>
        <div class="hidden sm:hidden lg:flex gap-[5px] items-center">
          <img src={Tg} alt="" />
          <p class="font-medium text-lg text-gray-900">Facebook</p>
        </div>
        <div class="hidden sm:hidden lg:flex gap-[5px] items-center">
          <img src={Tiktok.svg} alt="" />
          <p class="font-medium text-lg text-gray-900">Twitter</p>
        </div>
        <div class="hidden sm:hidden lg:flex gap-[5px] items-center">
          <img src={Vk} alt="" />
          <p class="font-medium text-lg text-gray-900">RuTube</p>
        </div>
        <div class="hidden sm:flex gap-[5px] items-center">
          <img src={Insta} alt="" />
          <p class="font-medium text-lg text-gray-900">Twitch</p>
        </div>
      </div>
      <div
        class="grid grid-cols-3 p-[10px] gap-[10px] pt-[15px] sm:grid-cols-4 sm:gap-y-[20px] lg:grid-cols-5 sm:px-[10%]"
      >
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <div><img src={Kamera} alt="" /></div>
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Подписчики
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <div><img src={Kamera} alt="" /></div>
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Лайки
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Просмотры
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Комментарии
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Просмотры
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[10px] text-gray-900 sm:text-[20px]">
            Зрители в прямой эфир
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Статистика
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[14px]">
            IGTV
          </p>
        </div>
        <div
          class="bg-[#FFFFFF] flex flex-col justify-center items-center w-[100px] h-[90px] rounded-[10px] sm:w-[220px] sm:h-[170px]"
        >
          <img src={Kamera} alt="" />
          <p class="font-medium text-[14px] text-gray-900 sm:text-[20px]">
            Reels
          </p>
        </div>
      </div>
    </section>
    </div>
}

export default Instagram