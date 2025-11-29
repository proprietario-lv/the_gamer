        if(localStorage.getItem("Quant_vitórias") == null) 
            localStorage.setItem("Quant_vitórias", 0)
        
        let menu;
        let qntWin =  Number(localStorage.getItem("Quant_vitórias"));
        let menuVisible = true;
        let mEspera = false;
        let all_cards = [];
        let upCards;

        
        
        let game = {
            cards: [
                "./Imagens/Trevo.png",
                "./Imagens/Bomba.png",
                "./Imagens/Ampulheta.png",
                "./Imagens/Garrafa.png"
            ],

            table: {
                qntCards: 8,
                upCards_id: [],
            },

            distrib_cardsForTable: () => {           
                game.table.cardsInTheTable = [];
                //Todas as cartas que estão na mesa.

                let cardsTable = game.table.cardsInTheTable;
                //Torna mais facil o acesso.



                        /*Organização dos pares */
            /*
                A quantidade de pares será cortada no meio porque
                o processo de organização faz dois em dois.

                Na primeira etapa do processo é definido um número que não seja repetido e 
                que seja menor que o número de cartas (por questão do id (id começa no 0) ).
                Depois da definição do número, esse número vai entrar numa lista para evitar repetição.
                Já no segundo processo, outro número, seguindo a mesma regra da definição anterior
                (sem repetir e menor que o número de cartas), é escolhido e colocado na lista para não ser repetido.
                Quando os dois processos terminam, os dois números são definidos num array que fica 
                dentro de outro array. 
                No final, terá um array que dentro dele terá outros arrays, cada 
                array terá 2 valores.

                Ex.: [ [7,2], [0,6], [3,4], [1,5] ]
            */

                //Todos os pares que forem sendo encontrados viram para cá.
                game.table.finds_cards = []

                //Array de Pares da Partida 
                game.table.pars = [];


                for(let i = game.table.qntCards / 2; i > 0; i--){
                    let max = game.table.qntCards-1

                    card = nA(cardsTable, max);
                    cardsTable.push(card);

                    card_par = nA(cardsTable, max);
                    cardsTable.push(card_par);

                    game.table.pars.push([card, card_par]);
                }

            }
        }




            //Função para gerar um número aleatório
        /*
            Os parâmetros são restrições:
            'no' -> lista do que não pode (não pode repetir)
            'max' -> Se for maior não pode (limite)
        */
        function nA(no, max){
            let n = parseInt(Math.random()*10);
            while(no.includes(n) || n > max){
                n = parseInt(Math.random()*10);
            }
            return n;
        }




        /*
                    *Função para decidir o visual da carta*

              O visual de cada carta se baseia de onde o id dela
            se encontra (indice) na organização dos pares. 
              A organização dos pares é um array que dentro tem 
            outros arrays. Cada array é um par baseado no id das
            cartas. Nesse caso, terá apenas 2 ids nos arrays.
              Sabendo qual a localização da carta (indice que o id é 
            encontrado no array que tem outros arrays), já é possivel 
            determinar qual será o seu visual. O indice encontrado será 
            aplicado no array que todos os visuais (game.cards) estão e 
            o resultado virá.

            id -> É o mesmo que o número da carta na organização do 
            site (começa no 0).

        */
        function visual_card(card){
            // card == upCard_id

            let indice;

            for(let i in game.table.pars){
                if (game.table.pars[i].includes(card)) {
                    indice = i;
                    break;
                }
            }

            return game.cards[indice];
        }





        //Função da virada de carta.
        //Toda carta terá essa função.
        function viration_card(carta_id){

           //Todas as cartas viradas (baseado no id da carta)
            upCards = game.table.upCards_id;
            
            
            //Só será executado se a carta não foi levantada antes (para não levantar a mesma)
            if(!upCards.includes(carta_id)){
                
                //Lista de todas as cartas levantas (um array)
                upCards.push(carta_id);

                
                //Ultimo id selecionado (ultimo elemento)
                upCard_id = upCards[upCards.length-1];

                //Selecionar a carta baseada no seu id
                let card = document.querySelector(`#card-${upCard_id < 10 ? "0"+upCard_id : upCard_id}`);
                
                //Mudança de visual da carta.
                //Aplicar o visual da carta baseado no id do ultimo elemento.
                card.style.background = "url("+visual_card(upCard_id)+")";
                
                //Centraliza e bloqueia a repetição da imagem
                card.style.backgroundPosition = "center"; 
                card.style.backgroundRepeat = "no-repeat";
                
          


                //Quando tiver 2 cartas levantadas, terá um processo: analizar se foi encontrado um par.
                //Independente do resultado anterior, o "histórico" de cartas levantas será limpo.
                if(game.table.upCards_id.length == 2){
                    
                    mEspera = true;
                    //Modo espera: impede do usuário clicar nas cartas
                    //Isso evita bugs


                    //Todos os pares do jogo
                    //Um atalho para comparar com as cartas viradas da table
                    pars = game.table.pars;
    
                    //Situação do Indice do Par
                    indice = undefined;


                    /* 
                        Percorrer todos os pares para ver se
                        os dois ids das cartas levantas estão 
                        no mesmo lugar. Se sim, o indice é salvo.
                    */ 
                    for(let i in pars){      
                        if(pars[i].includes( upCards[0] ) && pars[i].includes( upCards[1] )) {
                            indice = i;
                            break;
                        }
                    }
                
                    if(indice != undefined){
                        //Adicionar as cartas que formam par que foram encontradas para uma lista.
                        //Assim podemos nos basear quais cartas não podemos virar.
                        for(let i in pars[indice]){
                            elemento = pars[indice][i];
                            coletion = game.table.finds_cards;
                            if(!coletion.includes(elemento)) coletion.push(elemento);
                        }
                    }

                    /*Se o indice continuar undefined, é porque não foi encontrado par.
                        Continua pra baixo...*/





                            //Verificar se o jogo continua ou não.
                    /*Se o número de cartas que já foram encontradas for igual a 
                        quantidade de cartas do jogo, significa que já é vitoria.
                      Se não for igual, todas as cartas que estão viradas (tirando 
                      as que já foram encontradas) serão "tampadas"*/

                    if(game.table.finds_cards.length != game.table.qntCards){

                    //Tampar todas as cartas. 
                    //Apenas será tampada a carta que não fazer parte da lista.
                    setTimeout(() => {
                        for(let i in all_cards){
                            if(!game.table.finds_cards.includes(Number(i))) all_cards[i].style.background = "darkcyan";
                        }
                        mEspera = false;
                    }, 940);


                        /*Caso de vitoria*/
                    } else {
                        mEspera = true; qntWin++;
                        //Modo de espera é ativo e o número de vitorias aumenta.

                        //Salva a quantidade de vitorias no localStorage e altera o valor no menu.
                        localStorage.setItem("Quant_vitórias", qntWin); 
                        document.querySelector("#visor_qntWin").innerText = qntWin;
                        

                        //Mostrar o menu na tela.
                        menuVisible = true;
                        setTimeout(() => {f_menu()}, 1500);
                    }



                    // Limpar o "upCards" da mesa. (Limpar o "histórico")
                    for(let j = game.table.upCards_id.length; j > 0; j--){
                        game.table.upCards_id.pop();
                    }
                }
            }
        };
 

        
        function f_menu(){
            if(menuVisible){

                /*Formatar a caixa do menu*/
                menu.margin = "30px";
                menu.alignSelf = "start";
                menu.display = ""; //Faze-la aparecer
                
            } else{

                //Esconder o menu e fazer aparecer a mesa de jogo.
                menu.display = "none";
                table.display = "";
            }
        }


        onload = () => {   
            table = document.getElementById("table").style;
            menu = document.getElementById("menu").style;
            table.display = "none"; //Esconder a mesa de jogo.

            //Indicar quantas vitorias o usuário tem.
            document.querySelector("#visor_qntWin").innerText = qntWin;
            
            //Adicionar a todas as cartas a função de virada de carta.
            document.querySelectorAll(".cards").forEach((e) => all_cards.push(e));
            all_cards.forEach((e) => {
                e.addEventListener("click", () => {if(!mEspera) viration_card(all_cards.indexOf(e))});
            });               
            

            //Adicionar a função do botão de iniciar a partida.
            document.querySelector("#btn_start").addEventListener("click", () => {
                
                //O modo espera é desativado para poder liberar a função de click das cartas.
                mEspera = false;

                //Esconder o menu.
                menuVisible = false;
                f_menu();

                //Distribuir as cartas na mesa e organizar os pares.
                game.distrib_cardsForTable();

                //Tampar todas as cartas da mesa.
                for(let card of all_cards){
                    card.style.background = "darkcyan";
                }

            });

        };