class Stage{

    constructor(enemyLifeEl,logEl,restartEl,itemsEl,reloadEl,finalbattleEl,actionEl,panelEl,player,enemys){
        this.button = null;
        this.weapon = null; 
        this.enEl = enemyLifeEl;
        this.lEl = logEl;
        this.restartEl = restartEl;
        this.items = itemsEl;
        this.reload = reloadEl;
        this.finalbattle = finalbattleEl;
        this.attackM = actionEl;
        this.panel = panelEl;
        this.player = player;
        this.enemys = enemys;
        this.count;

        this.enLog = [
            [
                'O projétil rasga o poncho empoeirado, mas apenas ricocheteia na placa de titânio oculta por baixo, soltando uma chuva de faíscas laranjas contra a terra seca. O impacto mal o faz recuar meio passo',
                'Ele cospe no chão, ajeita o chapéu de abas largas com o polegar mecânico e mantém o cano do revólver nivelado na altura dos seus olhos, com o visor óptico zumbindo em verde estável'
            ],
            [
                'O golpe atravessa a camada externa da armadura, abrindo um talho fundo onde sangue escuro se mistura a óleo hidráulico quente, pingando e chiando na areia do deserto',
                'O respirador metálico em seu rosto solta lufadas pesadas de vapor. Os servomotores do braço cibernético começam a chiar sob esforço e você percebe um leve tremor na mira dele enquanto tenta manter a guarda'
            ],
            [
                'Dano severo nos sistemas vitais e mecânicos. Faíscas azuis saltam descontroladamente de um implante exposto nas costelas enquanto uma fileira de alertas vermelhos pisca em seu visor rachado',
                'Ele cambaleia para trás, arrastando a bota na poeira para não cair, com uma das mãos pressionando o ferimento aberto e a outra segurando a arma com dificuldade. A defesa está completamente desorganizada'
            ],
            [
                'O corpo está crivado de marcas de queimadura e perfurações; o exoesqueleto trava com estalos metálicos secos e fumaça preta escapa pelas juntas superaquecidas. O cheiro de ozônio e pólvora domina o ar',
                'Ele mal consegue sustentar o próprio peso, apoiado em um joelho ou inclinado para frente como uma marionete com os fios cortados. Só permanece de pé por pura teimosia — um último disparo bem colocado vai encerrar a história dele ali mesmo'
            ]
        ]; 
        this.allItems = {
            pistol,
            shotgun,
            knife,
            machineGun,
            precisionRifle,
            medic,
            stimulating,
            defense
        };
    };

    number(){
        return Math.floor(Math.random() * 10);
    }

    startGame(){
        stage.number();
        stage.createEnemy();
        stage.upDate(); 
    };

    upDate(){
        this.gameOver();
        this.interfaceUpDate();
    };

    gameOver(){
        if(playerOne._life <= 0){
            this.panel.style.display = 'none';
            this.restartEl.style.display = 'flex';
        }
    }

    interfaceUpDate(){
        this.items.forEach(element => {

            let dataEl = element.dataset.stats;
            let item = this.allItems[dataEl];

            if(dataEl in pistol){
                element.innerHTML = pistol[dataEl];
            }
            if(dataEl in this.allItems){
                element.innerHTML = item.amount;
            }
            if(dataEl in playerOne){
                element.innerHTML = `${playerOne[dataEl]}`;
            }
        });

        this.enEl.innerHTML = `${enemyOne.life}`; 
    }

    reset(){
        playerOne.life = playerOne.maxLife;
        playerOne.coin = 0;
        playerOne.defense = playerOne.maxDefense;
        playerOne.pa = 0;
        medic.amount = 2;
        pistol.currentAmmo = pistol.maxAmmo;

        this.upDate();
        this.createEnemy();
        inventorys.reset();

        action.forEach(element => {
            let weapon = element.dataset.item;

            if(inventorys.weapons[weapon] !== undefined){
                element.classList.remove('lock');
            } else {element.classList.add('lock')};
        })

        if(playerOne._life > 0){
            this.panel.style.display = 'flex';
            this.restartEl.style.display = 'none';
            this.updatabuttons();
        }
    }

    updatabuttons(){
        if(this.weapon.name == 'pistol'){
            if(this.weapon.currentAmmo <= 0){
                this.reload.style.display = "flex";
                this.button.style.display = "none";
            } else {
                this.reload.style.display = "none";
                this.button.style.display = "flex";
            }
        }
    }
    
    createEnemy(){
        var lifenemy = (this.number() + 10) * 3;
        enemyOne = new Enemy(lifenemy,lifenemy);
        this.lEl.innerHTML = `${logbatle[this.number()]}`;
        this.enEl.innerHTML = `${enemyOne.life}`;
    };

    enemydmg(){
        if(playerOne.life > 0 && enemyOne.life > 0){
            let randomA = enemyOne.attack();

            if(playerOne.defense <= 0){
                playerOne.life -= randomA;
            }
            else{
                playerOne.defense -= randomA;
            }
            this.upDatelog(this.weapon, randomA);
        }
    }

    battle(){
        this.enemydmg();
        this.upDate();
    };

    upDatelog(name, damage){
        //verificador de vida do inimigo para determinar um valor de dano
        let porcentagem = (enemyOne.life / enemyOne.maxLife) * 100;
        let healthM; 

        if(porcentagem > 75){healthM = 0;}
        else if(porcentagem > 50 && porcentagem <= 75){healthM = 1;}
        else if(porcentagem > 25 && porcentagem <= 50){healthM = 2;}
        else if(porcentagem > 0){healthM = 3;}

        let logN = Math.floor(Math.random() * this.enLog[healthM].length);
        
        this.lEl.innerHTML += `
            <br>
            <br>
            ${this.weapon.attackLog[healthM]}
            <br>
            <br>
            ${this.enLog[healthM][logN]}
            `;
    };

    pause(){
        if(enemyOne.life <= 0){
            this.finalbattle.style.display = 'flex';
            this.attackM.style.display = 'none';
            this.reward();
        }else{
            this.finalbattle.style.display = 'none';
            this.attackM.style.display = 'flex';
        }
    }

    reward(){
        var reward = this.number() + 5
        playerOne.coin += reward;
        this.upDate();
    }

    continue(){
        this.createEnemy();
        this.updatabuttons();
        this.pause();
    }
}