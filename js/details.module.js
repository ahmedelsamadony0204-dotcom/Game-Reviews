
import { ui } from "./ui.module.js"
export class Details {
    constructor(id) {
        document.getElementById("btnClose").addEventListener("click", () => {
            document.getElementById("games").classList.remove("d-none")
            document.getElementById("details").classList.add("d-none")
        })
        this.loading=document.querySelector(".loading")
        this.ui=new ui()
        this.getDetails(id)


    }
    async getDetails(id) {
        this.loading.classList.remove("d-none")
        let option = {
            method: "Get",
            headers: {
                "x-rapidapi-key": "04aabb3fa4msh329252d6ff25670p118adejsnfbbb8046626f",
                "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
            }
            
        }
        let api= await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,option)
        this.loading.classList.add("d-none")
        let response=await api.json()
        this.ui.displayDetails(response)

         
         

        

    }

}