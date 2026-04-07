import { Link } from 'react-router-dom';
import { HomeIcon, Menu, X, HistoryIcon, Settings } from 'lucide-react';

type leftsideBarProp ={
    isLeftbar:boolean;
    changeIsLeftbar:(isLeftbar:boolean)=>void;
}
export default function Sidebar({isLeftbar, changeIsLeftbar}:leftsideBarProp) {
const hideWidth = 'w-[58px]'
const closeSidebar = () => {
  changeIsLeftbar(true);
}

    return (
        <div className={`app-sidebar sticky top-0 flex h-screen overflow-hidden border-r border-[var(--app-border)] ${isLeftbar ? hideWidth : 'w-[260px]'}`}>
            <div className='m-2 w-[244px]'>
                <div className='logo-container'>
                    <div className="flex flex-row justify-between mt-3 mb-10">
                        <button className='my-1 flex w-40 rounded-2xl p-3 px-3 transition hover:bg-blue-500/50 hover:text-white' onClick={() => changeIsLeftbar(!isLeftbar)}>
                            <Menu size={24} className='mr-3' /> 
                            <span className='ml-1 font-extrabold text-[var(--app-text)]'>IMGSearch</span>
                        </button>
                        <button onClick={closeSidebar} className='my-1 w-10 rounded-2xl p-3 transition hover:bg-blue-500/50 hover:text-white'>
                            <X size={18} className='mr-3' />
                        </button>
                    </div>

                    <div className="flex flex-col">
                        <Link to="/" >
                            <button className='my-1 flex w-40 rounded-2xl p-3 transition hover:bg-blue-500/50 hover:text-white'>
                                <HomeIcon size={24} className='mr-3.5' />
                                <span className='m-1 font-bold text-[var(--app-text)]'>Home</span>

                            </button>
                        </Link>
                        <Link to="/history">
                        <button className='my-1 flex w-40 rounded-2xl p-3 transition hover:bg-blue-500/50 hover:text-white'>
                            <HistoryIcon size={24} className='mr-3.5' />
                            <span className='m-1 font-bold text-[var(--app-text)]'>History</span>
                        </button>
                        </Link>
                        <Link to="/settings">
                        <button className='my-1 flex w-40 rounded-2xl p-3 transition hover:bg-blue-500/50 hover:text-white'>
                            <Settings size={24} className='mr-3.5' />
                         <span className='m-1 font-bold text-[var(--app-text)]'>Settings</span>
                        </button>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    )

}
