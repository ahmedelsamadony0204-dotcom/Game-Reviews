import { ui } from "./ui.module.js"
import { Details } from "./details.module.js"

export class Home{
   constructor(){
      document.querySelectorAll(".nav-link").forEach((link)=>{
         link.addEventListener("click",()=>{
            const category=link.dataset.category
            this.changeActiveLink(link)
            this.getGames(category)
            

         })
      })
      this.loading=document.querySelector(".loading")
      this.games=document.querySelector(".games")
      this.details=document.querySelector(".details")
      this.ui=new ui()
      this.getGames("MMORPG")
   }
   changeActiveLink(link){
      document.querySelector("#navbarNav .active").classList.remove("active")
      link.classList.add("active")
   }
 async  getGames(cat){
   this.loading.classList.remove("d-none")
      let option={
        method:"GET",
        headers:{"X-RapidAPI-Key": "04aabb3fa4msh329252d6ff25670p118adejsnfbbb8046626f",
        "X-RapidAPI-Host": "free-to-play-games-database.p.rapidapi.com"}
      }
      const api=await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}`,option)
      let response= await api.json()
      this.ui.displayGames(response)
       this.loading.classList.add("d-none")
       document.querySelectorAll(".card").forEach((card)=>{
        card.addEventListener("click",()=>{
         this.games.classList.add("d-none")
         this.details.classList.remove("d-none")
         new Details(card.dataset.id)
        })
       })

      
   }
  }

