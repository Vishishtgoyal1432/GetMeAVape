import Manager from "@/components/Manager";

export default function Home() {
  return (<>
    <div className="text-white flex flex-col justify-center   h-85 items-center " >
      <div className="text-3xl pb-4 text-purple-400 font-bold   ">Buy Me A Vape ❤️ </div>
      <div className="flex flex-col justify-around " >
        <p className="text-xl">A Croudfunder plateform for Nic addicts . Get funder buy your fans and followers  Start now!</p>
        <div className="flex gap-4 pt-2 justify-center">

          <button type="button" className=" w-fit text-fg-brand bg-neutral-primary border border-brand hover:bg-brand hover:scale-105 transform transform-transit font-medium leading-5 rounded-base text-lg px-4 py-2.5 focus:outline-none">
            Start Now!
          </button>
          <button type="button" className=" w-fit text-fg-brand bg-neutral-primary border border-brand hover:bg-brand hover:scale-105 transform transform-transit font-medium leading-5 rounded-base text-lg px-4 py-2.5 focus:outline-none">
            Know More
          </button>
        </div>
      </div>
    </div>
    <div className="bg-slate-400 h-1 opacity-20"></div>

    <div className="flex text-white justify-center mt-5">
       <div className="text-3xl pb-4 text-purple-400 font-bold   ">Your fans can buy you a vape </div>
    </div>

    <div className="flex flex-row justify-around  items-center h-70">
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/man.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Ypur fan want to help</p>

      </div>
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/coin.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Your fan want to help</p>

      </div>
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/group.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Your fan want to help</p>

      </div>
    </div>
    <div className="bg-slate-400 h-1 opacity-20"></div>

    <div className="flex text-white justify-center mt-5">
       <div className="text-3xl pb-4 text-purple-400 font-bold   ">Your fans can buy you a vape </div>
    </div>

    <div className="flex flex-row justify-around  items-center h-70">
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/man.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Ypur fan want to help</p>

      </div>
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/coin.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Your fan want to help</p>

      </div>
      <div className="item text-white flex flex-col justify-center items-center">
        <img className="border-2 bg-white rounded-full" src="/group.gif" width={90} alt="" />
        <p>Fund yourself</p>
        <p>Your fan want to help</p>

      </div>
    </div>




  </>
  );
}
