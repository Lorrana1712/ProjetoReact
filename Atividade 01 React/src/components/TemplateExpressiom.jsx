

const nome = "Lorrana"

const dados ={
    idade:17,
    Cargo:"Programadora",
    cidade:"Bariri sp",
    Email:"lorrana.b.santos@aluno.senaisp"
}

const skills = ["CSS","C#","JavaScript","HTML"]
const languages = ["Ingles","Espanhol"]

const experiences =[
    {name:"Desenvolvedora Junior",tech:"Empresa A",status:"(2 anos)"},
    {name:"Desenvolvedora Junior",tech:"Empresa B",status:"Em (3 anos)"}
];




const TemplateExpressiom = () => {
  return (

    <div>
        <p>Daqui 5 anos vc terá :{18+5} anos </p>

        
         <p> <span style={{ fontSize:"18px", fontWeight: "Bold"   }}> Cargo :</span>{dados. Cargo } </p>
       

         <h4> <span style={{ fontSize:"18px", fontWeight: "Bold"   }}> Cidade :</span>{dados.cidade} </h4>
          <h4> <span style={{ fontSize:"18px", fontWeight: "Bold"   }}> Email :</span>{dados.Email} </h4>
       
       
         
      
        <h3>Habilidades</h3>
        <ul>
          {skills.map ((skill)=>( 
            <li key={skill}>{skill}</li>
        ))}                           
        </ul>



            <h3>Experiencias</h3>
                <ul>
                    {experiences.map((experience) => (
                        <li key={experience.name}>
                            {experience.name} - {experience.tech} - {(experience.status)}
                        </li>


                    ))}
                </ul>



        <h3>Línguas</h3>
        <ul>
          {languages.map ((language)=>( 
            <li key={language}>{language}</li>
        ))}                           
        </ul> 
        
        
    </div>
  )
}

export default TemplateExpressiom