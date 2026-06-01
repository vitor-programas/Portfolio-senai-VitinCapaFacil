import{ FaEnvelope, FaGithub, FaLinkedin} from "react-icons/fa"
export default function Contatos(){


    return(
        <section id="contato"
        className="min-h-screen bg-slate-950
        text-white flex items-center
        justify-center px-8"
        >
        <div className="text-center">
            <h2 className="text-2x1 font-bold mb-4">
                Contato
            </h2>
            <p>
                Vamos conversar sobre Tecnologia, projetos e oportunidades...
            </p>
           
            <div>
                <a href="" target="_blank"
                className="flex justify center gap-5
                bg-slate-900 hover:bg-slate-800 px-8 py-4">
                    <FaLinkedin />
                    Linkedin 
                </a>
                <a href="" target="_blank"className="flex justify center gap-5
                bg-slate-900 hover:bg-slate-800 px-8 py-4">
                    <FaGithub />
                    GitHub
                </a>
                <a href="" target="_blank"className="flex justify center gap-5
                bg-slate-900 hover:bg-slate-800 px-8 py-4">
                    <FaEnvelope />
                    E-mail
                </a>
            
            
            </div>

        </div>
        </section>

    )
}