import flow from "./assets/Flow.png";
import menu from "./assets/Menu.png";
const header = () => {
    return <div>
         <nav
      className="hidden sm:flex justify-between items-center p-6 h-[80px] lg:flex justify-between items-center p-6 h-[80px]"
    >
      <div className="flex justify-between items-center gap-[38px]">
        <img src={flow} alt="" />
        <a
          className="hover:text-[red] font-normal text-base leading-6 tracking-normal align-middle text-[#000000]"
          href=""
          >Услуги</a
        >
        <a
          className="hover:text-[red] font-normal text-base leading-6 tracking-normal align-middle text-[#000000]"
          href=""
          >Преимущества</a
        >
        <a
          className="hover:text-[red] font-normal text-base leading-6 tracking-normal align-middle text-[#000000] sm:hidden lg:block"
          href=""
          >Отзывы</a
        >
      </div>
      <div class="flex items-center gap-[30px]">
        <a
          className="hover:text-[red] font-normal text-base leading-6 tracking-normal align-middle text-[#000000]"
          href=""
          >Войти</a
        >
        <button
          className="hover:text-[red] rounded-md w-40 h-12 px-[14px] py-[12px] bg-[#1d4ed8] font-serif font-medium text-base text-white"
        >
          Быстрый заказ
        </button>
      </div>
    </nav>
    <div
      className="flex justify-between items-center h-[70px] px-[10px] sm:hidden lg:hidden"
    >
      <input id="sidebar-toggle" type="checkbox" class="hidden peer" />
      <img src="./icons/Flow.png" alt="" />
      <label
        for="sidebar-toggle"
        className="cursor-pointer z-50  flex justify-between"
      >
        <div className="flex justifiy-between">
        <img src={flow} alt="" />
        <img src={menu} alt="Menu" class="w-8 h-8" />
        </div>
      </label>
      <div
        className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-60 -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 peer-checked:flex hidden flex-col p-6 gap-4"
      >
        <label
          for="sidebar-toggle"
          className="self-end text-2xl cursor-pointer mb-4"
          >&times;</label
        >
        <a href="#" className="hover:text-[red] py-2 px-4 hover:bg-gray-100 rounded">Услуги</a>
        <a href="#" className="hover:text-[red] py-2 px-4 hover:bg-gray-100 rounded">Преимущества</a>
        <a href="#" className="hover:text-[red] py-2 px-4 hover:bg-gray-100 rounded">Отзывы</a>
        <a href="#" className="hover:text-[red] py-2 px-4 hover:bg-gray-100 rounded">Войти</a>
      </div>
      <label
        for="sidebar-toggle"
        className="fixed inset-0 bg-black bg-opacity-30 z-30 hidden peer-checked:block"
      ></label>
    </div>

    </div>
}
export default header;