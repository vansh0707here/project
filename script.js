let btn = document.querySelector("#button");

let url ="https://dog.ceo/api/breeds/image/random";
btn.addEventListener("click",async ()=>{
    let link= await getImage();
    let img=document.querySelector("#result");
    img.setAttribute("src",link);


});
async function getImage(){
    try{let res=await axios.get(url);
        return res.data.message;
    }catch(e){
        console.log("error - ",e);
        return "s";
    }
}console.log(btn);

btn.addEventListener("click", async () => {
    console.log("clicked");

    let link = await getImage();
    console.log(link);

    let img = document.querySelector("#result");
    img.setAttribute("src", link);
});