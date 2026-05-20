export class ui {
  constructor() { }

  displayGames(data) {
    let gameBox = ``
    for (var i = 0; i < data.length; i++) {
      gameBox += ` 
  <div class="col-md-3 mb-4 mt-4 ">
      <div class="card h-100 bg-transparent" data-id="${data[i].id}">
                     <img src="${data[i].thumbnail}"  class=" p-3 card-img-top object-fit-cover w-100" alt="...">
                     <div class="card-body d-flex justify-content-between align-items-start">
                        <h6 class="badge card-title">${data[i].title}</h6> 
                        <span class="badge text-bg-primary  px-2 py-1">Free</span>
                     </div>
                     <p class="card-text small text-center opacity-50">
                     ${data[i].short_description.split(" ", 8).join(" ")}...
                     </p>
                     
                     <div class="card-footer d-flex justify-content-between mt-auto">
                        <small class="badge2 text-body-secondary">${data[i].genre}</small>
                        <small class="badge2 text-body-secondary">${data[i].platform}</small>
                     </div>
      </div>

  </div>
  
 
 
 `


    }
    document.getElementById("gameData").innerHTML = gameBox;

  }


  displayDetails(data){
   let detailBox=`
     <div class="col-md-4">
                  <img src="${data.thumbnail}" class="w-100" alt="image details"/>
               </div>
               <div class="col-md-8">
                  <h3 class="p">Title : ${data.title}</h3>
                  <p class="p">category:<span class="badge text-bg-info p">${data.genre}</span></p>
                  <p class="p">platform:<span class="badge text-bg-info p">${data.platform}</span></p>
                  <p class="p">status:<span class="badge text-bg-info p">${data.status}</span></p>
                  <p class="small p">${data.description}</p>
                  <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">show Game</a>
               </div>

    `
    document.getElementById("detailsContent").innerHTML=detailBox

  }

}



