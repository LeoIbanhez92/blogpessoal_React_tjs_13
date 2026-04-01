
function NavBar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
            bg-blue-700 text-white'>

                <div className='container flex justify-between text-lg mx-8'>
                    Blog Pessoal

                    <div className='flex gap-4'>
                        <span className='hover:text-[#9fc2bf] transition-all cursor-pointer 
                                        drop-shadow-[0_0_8px_rgba(33,133,213,0.8)] 
                                        hover:drop-shadow-[0_0_15px_rgba(33,133,213,1)]'>
                            Postagem
                        </span>

                        <span className='hover:text-[#9fc2bf] transition-all cursor-pointer 
                                        drop-shadow-[0_0_8px_rgba(33,133,213,0.8)] 
                                        hover:drop-shadow-[0_0_15px_rgba(33,133,213,1)]'>
                            Tema
                        </span>

                        <span className='hover:text-[#9fc2bf] transition-all cursor-pointer 
                                        drop-shadow-[0_0_8px_rgba(33,133,213,0.8)] 
                                        hover:drop-shadow-[0_0_15px_rgba(33,133,213,1)]'>
                            Cadastrar Tema
                        </span>

                        <span className='hover:text-[#9fc2bf] transition-all cursor-pointer 
                                        drop-shadow-[0_0_8px_rgba(33,133,213,0.8)] 
                                        hover:drop-shadow-[0_0_15px_rgba(33,133,213,1)]'>
                            Perfil
                        </span>
                        
                        <span className='hover:text-[#9fc2bf] transition-all cursor-pointer 
                                        drop-shadow-[0_0_8px_rgba(33,133,213,0.8)] 
                                        hover:drop-shadow-[0_0_15px_rgba(33,133,213,1)]'>
                            Sair
                        </span>

                    </div>

                </div>

            </div>

        </>
    )
}
export default NavBar
