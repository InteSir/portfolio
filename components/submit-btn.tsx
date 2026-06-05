'use client'

import { useFormStatus } from 'react-dom';
import { FaPaperPlane } from 'react-icons/fa'

export default function SubmitBtn() {
  const{pending} = useFormStatus();
  return (
        <button
          type="submit"
          className="h-[3rem] w-[8rem] bg-gray-900 text-white rounded-md outline-none transition-all flex gap-2 items-center justify-center group focus:scale-100 hover:scale-110 active:scale-105  group cursor-pointer border hover:bg-gray-950  border-black/10 disabled:scale-100 disabled:bg-opacity-65 dark:bg-[#ff8c5a] dark:text-black tracking-widest"
          disabled={pending}
        >{
            pending ? <div className='h-5 w-5 animate-spin rounded-full border-b-2 '></div>:(
                <>
                    Submit{' '}
                    <FaPaperPlane className="text-xs opacity-80 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 " />{' '}
                </>
            )
        }
        </button>
  )
}
