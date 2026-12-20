class Windon{
    constructor(window){
        this.windowEl = window;
        this.version = 'v1.0.0';
    }

    window(data){
        this.windowEl.forEach(element => {
            element.style.display = 'none';
            let dataEl = element.dataset.area;
            if(data === dataEl){
                
                element.style.display = 'flex';

                switch(dataEl){
                    case'game-area':
                        stage.startGame();
                    break;

                    case'shop':
                        shop.openToShop();
                    break;
      
                }
            }            
        });
    }
}