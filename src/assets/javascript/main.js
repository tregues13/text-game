//instanciando classes

const manipulationArea = new Windon(
    document.querySelectorAll('.windons'),
)

const pistol = new Weapon('pistol',5,0.15,2,0,0,
    6,
    6,
    '',
    [
        'Você saca rapidamente a pistola e dispara dois tiros rápidos, acertando o ombro do inimigo',
        'O estampido seco da pistola ecoa enquanto uma bala perfura a perna do alvo, fazendo-o mancar',
        'Com as duas mãos firmes na arma, você acerta um tiro preciso no centro do peito do inimigo, forçando-o a cuspir sangue',
        'Com frieza e pontaria perfeita, você dispara um único tiro bem no meio da testa do alvo, derrubando-o sem vida na hora'
    ],
    true
);
const knife = new Weapon('knife',3,0.40,1.5,0,0,
    Infinity,
    Infinity,
    '',
    [
        'Você avança agilmente e desfere um corte rápido com a faca, rasgando a pele do inimigo.',
        'Girando a lâmina em suas mãos, você perfura o abdômen do alvo, forçando-o a recuar de dor',
        'Você esquiva de um ataque e contra-ataca com um talho horizontal bruto usando sua faca de combate',
        'Com um movimento rápido e impiedoso, você enterra a faca no pescoço do inimigo, fazendo o sangue jorrar'
    ],
    true
);

const shotgun = new Weapon('shotgun',10,0.25,2.3,75,2,
    Infinity,
    Infinity,
    'Um tiro disso de perto e não sobra nem osso pra contar história... a escopeta mais devastadora da região',
    [
        '',
        '',
        '',
        ''
    ],
    false
);
const machineGun = new Weapon('RifleA',3,0.33,2,115,4,
    Infinity,
    Infinity,
    'Cospe chumbo quente mais rápido que um raio... a arma mais brutal e barulhenta da região',
    [
        '',
        '',
        '',
        ''
    ],
    false
);
const precisionRifle = new Weapon('Rifleb',25,0.50,2.5,175,5,Infinity,Infinity,
    'Fura o crânio antes mesmo do desgraçado ouvir o estampido... o rifle de maior alcance e precisão da região',
    [
        '',
        '',
        '',
        ''
    ],
    false
);

const heavyVest = new Perk('Colete balistico',120,'Aço puro rebitado no couro... o reforço mais impenetrável que o seu dinheiro compra na região!');
const eye = new Perk('Protese Optica',200,'Vai doer um pouco para instalar, mas você nunca mais erra um tiro... o olho mais afiado e cobiçado da região!');
const revolverBarrel = new Perk('Cano alongado',150,'Leva o chumbo mais longe e rasga com mais força... a modificação mais letal que vai encontrar na região');

const medic = new items('Medic',2,15,'Isso não pode faltar na sua algibeira... o único curativo da região que te tira da cova!');
const stimulating = new items('stimulating',0,40,'Um gole disso e você nem sente a dor... o tônico mais forte e perigoso da região!');
const defense = new items('Colete',0,30,'Isso aqui salva vidas no meio do tiroteio... a melhor proteção de toda a região!');

const inventorys = new inventory();

const playerOne = new Player('cypher');

const stage = new Stage(
    document.querySelector('.enemyhealth'),
    document.querySelector('#log'),
    document.querySelector('.restart'),
    document.querySelectorAll('.item'),
    document.querySelector('.reload'),
    document.querySelector('#menu-batlle'),
    document.querySelector('.buttons'),
    document.querySelector('.player-panel')
);

const shop = new Shop(
    document.querySelector('.bateryshop'),
    document.querySelector('.slider'),
    document.querySelectorAll('.buy'),
    document.querySelectorAll('.arrow'),
    document.querySelectorAll('.description'),
    document.querySelectorAll('.verification'),
    document.querySelector('.shop-log'),
    playerOne,
    stage,
    inventorys
);

let enemyOne;

const action = document.querySelectorAll('.button');
const section = document.querySelectorAll(".section")
const logbatle = [
"O vento levanta a poeira da estrada enquanto sua mão repousa sobre o cabo da arma. O desconhecido à sua frente cospe no chão e sorri de lado. Ninguém diz uma palavra. O próximo som pode ser um tiro.",
"O silêncio das montanhas é quebrado por um estalo metálico. Antes que você consiga reagir, sombras surgem entre as rochas. Armas são apontadas em sua direção. Você caiu numa emboscada.",
"As engrenagens do braço mecânico do inimigo rangem enquanto ele avança. Seus olhos brilhantes analisam cada movimento seu. Ele não veio negociar. Veio caçar.",
"O trem abandonado geme sobre os trilhos enferrujados. De repente, uma figura salta de um vagão destruído, seguida por outras. O cheiro de pólvora invade o ar. O combate começou.",
"O copo se despedaça contra a parede. Cadeiras são empurradas para trás e revólveres surgem das bainhas. Em poucos segundos, o saloon se transforma em um campo de batalha.",
"Uma tempestade de areia cobre o horizonte. Entre os grãos avermelhados, silhuetas armadas se aproximam. Você mal consegue enxergar, mas sabe que não está sozinho.",
"Vapor escapa das juntas metálicas da criatura à sua frente. O mecanismo gira lentamente até travar em você. Um apito estridente ecoa pelo deserto. A máquina entrou em modo de combate.",
"O ranger das carroças para abruptamente. Homens armados surgem dos arbustos e bloqueiam o caminho. O líder deles aponta a arma para você e sorri. -Entregue tudo... ou morra.",
"O caçador de recompensas retira um cartaz amassado do bolso. Seu rosto está estampado nele. Sem hesitar, ele guarda o papel e saca o revólver. — Vivo ou morto. Tanto faz.",
"Velhos canhões enferrujados cercam o campo devastado. O inimigo emerge da fumaça carregando cicatrizes de batalhas esquecidas. O passado está morto. Mas a guerra ainda não acabou.",
];

document.querySelector('.reload').addEventListener('click',() => {
    stage.weapon.reloading();
    stage.enemydmg();
    stage.updatabuttons();
    stage.upDate();
});

document.querySelectorAll('.pause').forEach(element => {
    element.addEventListener('click', () => {
        let pause = element.dataset.pause;

        switch(pause){
            case 'continue':
                stage.continue();
            break;

            case 'reset':
                stage.reset();
            break;
            
            case 'item':
                document.querySelector('#menu-batlle').style.display = 'none';
                document.querySelector('#menu-items').style.display = 'flex';
            break;

            case 'back':
            document.querySelector('#menu-batlle').style.display = 'flex';
            document.querySelector('#menu-items').style.display = 'none';
            break;

            default:
                manipulationArea.window(pause)
            break;
        }
    })
})

document.querySelectorAll('.items').forEach(element =>{
    element.addEventListener('click', () =>{
        let dataI = element.dataset.item;
        let object = stage.allItems[dataI];
        
        if(object.amount > 0){            
            switch(dataI){
                case 'medic':
                    medic.healing();
                break;

                case 'defense':
                    defense.repair();
                break;

                case 'stimulating':
                    stimulating.useDrugs();
                break;
            }
        }
    })
})

action.forEach(element => {
    element.addEventListener('click',() => {
        if(playerOne._life > 0){
            let weapon = inventorys.weapons[element.dataset.item];
            
            stage.button = element;
            stage.weapon = weapon;

            playerOne.shot();
            stage.updatabuttons();
            stage.pause();
        }
    })
});

section.forEach(element =>{
    element.addEventListener("click", () =>{
        let data = element.dataset.section;
        shop.section(data,element);
    })
})

shop.buyEl.forEach(element => {
    element.addEventListener('click', () => shop.buy(element));
})

document.querySelectorAll(".items-content").forEach(element => {
    element.addEventListener("click", () => shop.products(element))
})            