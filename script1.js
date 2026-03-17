function carregar(){
var msg = window.document.getElementById('mensagem')
var img = window.document.getElementById('foto')
var data =  new Date()
var hora = data.getHours()


if(hora >= 0 && hora < 6){
    document.body.style.background = '#36141d'
msg.innerHTML = `Agora são ${hora}h, talvez seja hora de dormir, engraçado que antes eu sonhava com a vida ao seu lado e agora eu vivo isso, eu te amo e sempre te amarei!`
img.src = 'picture/WhatsApp Image 2026-03-11 at 13.41.40.jpeg'


} else if (hora >= 7 && hora < 19){

    document.body.style.background = '#D9898F'
    msg.innerHTML = `Agora são ${hora}h e inclusive já está na hora de acordar, assim como temos certeza que o sol virá, tenho a certeza que você é quem iluminará meu dia.`
    img.src = 'picture/WhatsApp Image 2026-03-11 at 13.41.41.jpeg'

  
} else {
    document.body.style.background = '#be4d54'
    msg.innerHTML = `Agora são ${hora}h Eu te amo e sempre irei amar você meu amor, independente do horário`
    img.src = 'picture/WhatsApp Image 2026-03-11 at 13.41.38.jpeg'
  

}
}