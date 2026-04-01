import { GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'


function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className='flex justify-center bg-blue-700 text-white'>

                <div className='container flex flex-col items-center py-4'>
                    <p className='text-xl font-bold'>
                        Blog Pessoal Leonardo | Copyright: {data}

                    </p>

                    <p className='text-lg'>

                        Acesse nossas redes sociais.

                    </p>

                    <div className='flex gap-2'>
                        <LinkedinLogoIcon
                            size={48}
                            weight='thin'
                            className='text-[#00f7ff] transition-all duration-300 
                                drop-shadow-[0_0_10px_rgba(55,169,225,0.5)] 
                                hover:drop-shadow-[0_0_20px_rgba(55,169,225,0.8)] 
                                hover:scale-110'
                        />

                        <InstagramLogoIcon
                            size={48}
                            weight='thin'
                            className='text-[#00f7ff] transition-all duration-300 
                                drop-shadow-[0_0_10px_rgba(55,169,225,0.5)] 
                                hover:drop-shadow-[0_0_20px_rgba(55,169,225,0.8)] 
                                hover:scale-110'
                        />

                        <GithubLogoIcon
                            size={48}
                            weight='thin'
                            className='text-[#00f7ff] transition-all duration-300 
                                drop-shadow-[0_0_10px_rgba(55,169,225,0.5)] 
                                hover:drop-shadow-[0_0_20px_rgba(55,169,225,0.8)] 
                                hover:scale-110'
                        />

                    </div>

                </div>

            </div>

        </>
    )
}
export default Footer