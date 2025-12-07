
function Click(){
   /* let count=0;
    const handleClick = (name) => {
      if(count<3){
        count++;
        console.log(`${name} clicked me ${count} times`);
      }
        else{
            console.log("Stop clicking me");}
    }*/
     //const handleClick2 = (name) => console.log(`${name} stop`);
    const handleClick = (e)=>{//console.log(e); 
        e.target.textContent="Ouch!😢";
    }
    return(<button onClick={(e)=>handleClick(e)}>Click Me😊</button>)
    //use onDoubleClick in place of onCLick
}
export default Click
