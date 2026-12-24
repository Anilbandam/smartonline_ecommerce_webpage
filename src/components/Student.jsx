function Student(){
    let details=[
        {
            "name":"Anil",
            "marks":89
        },
         {
            "name":"Ramya",
            "marks":79
        },
        {
            "name":"Santhosh",
            "marks":89
        },
    ]
    return(
        <div>
            {
                details.map((std)=>{
                    return <><p>Name:{std.name}</p>
                    <p>Marks:{std.marks}</p>
                    </>
                })
                }
             
       
        </div>
    )
}
export default Student;