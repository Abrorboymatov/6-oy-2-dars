import saly from "./assets/Saly-1.png"
import top from "./assets/top.png"
const Klikov = () => {
return <div>
        <main
      className="flex flex-col justify-center items-center gap-[20px] md:flex-row justify-between"
    >
      <div className="flex flex-col justify-center items-center gap-[20px]">
        <h1 class="text-[46px] text-black sm:max-w-[626px] justify-start">
          Продвижение во всех соцсетях за пару кликов
        </h1>
        <p className="text-[20px] text-black sm:max-w-[685px] justify-start">
          Получайте подписчиков, лайки, репосты, просмотры, прослушивания и
          любую другую активность на свои профили в социальных сетях
        </p>
        <button
          className="hidden sm:block hover:text-[red] font-serif font-medium text-base text-white rounded-md w-56 h-12 bg-[#1d4ed8] px-3 py-3"
        >
          Начать продвижение
        </button>
      </div>
      <div className="hidden sm:block"><img src={saly} alt="" /></div>
      <div className="sm:hidden"><img src={top} alt="" /></div>
      <button
        className="hover:text-[red] font-medium text-base text-white rounded-md w-56 h-12 bg-[#1d4ed8] px-3 py-3 sm:hidden"
      >
        Начать продвижение
      </button>
    </main>
</div>
}
export default Klikov;