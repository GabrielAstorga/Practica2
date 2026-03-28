'use client'
import { getPais, getPaises } from "@/api/paises";
import { ChardPaises } from "@/components/ChardPaises";
import { Pais } from "@/type";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Home = () => {

  const router = useRouter();

  const [error, setError] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [pais,setPais] = useState<Pais[]>([])
  const [name,setName] = useState<string>("all")
  const [loading,setLoading] = useState<boolean>()

 

  useEffect(()=>{
    getPais(name).then(setPais)
    .catch((e)=> {setError(`Error al obtener los datos${e}`)})
  }, [name]);

 const fectPaises = async (name:string) => {
  getPaises(name).then(setPais)
 }

  fectPaises(name)
  

  return (

    <div>
      <h2>Buscador:</h2>
      <input
        value={text}
        onChange={(e) => {setText(e.target.value),setName(text)}}
        
        
      />

      {loading && <p>Cargando países...</p>}

      


      <div className="gridcontainer"> 
      {pais.map((d) => (
        <ChardPaises key={d.name.common} pais={d} />
      ))}
    </div>

    </div>
  )
}

export default Home;
