document.addEventListener('DOMContentLoaded', function(){
    navegacionFija()
    crearGaleria()
    resaltarEnlace()
    scrollNav()
})

//Fijar barra de navegacion suoerior
function navegacionFija(){
    const header = document.querySelector('.header')
    const sobreFestival = document.querySelector('.sobre-festival')

    document.addEventListener('scroll', function(){
        //Revisar para ver si ya pasamos de sobre festival
        if(sobreFestival.getBoundingClientRect().bottom < 1){
            header.classList.add('fixed')
        }else{
            header.classList.remove('fixed')
        }
    })
}


function crearGaleria(){
    const CANTIDAD_IMAGENES = 16
    const galeria = document.querySelector('.galeria-imagenes')

/*Para crear la galeria de imagenes enumeramos de 1 a 16 
por la cantidad de imagenes a usar*/
    for(let i = 1; i <= CANTIDAD_IMAGENES; i++){
    const imagen = document.createElement('IMG')
    imagen.src = `src/img/gallery/full/${i}.jpg`
    imagen.alt = 'Imagen Galeria'

    //Event Handler
    imagen.onclick = function(){
        mostrarImagen(i) 
    }
    
    galeria.appendChild(imagen)
    }
}

function mostrarImagen(i){
    const imagen = document.createElement('IMG')
    imagen.src = `src/img/gallery/full/${i}.jpg`
    imagen.alt = 'Imagen Galeria'

    //Generar Modal
    const modal = document.createElement('DIV')
    modal.classList.add('modal')
    modal.onclick = cerrarModal

    //Agregar botón cerrar Modal
    const cerrarModalBtn = document.createElement('BUTTON')
    cerrarModalBtn.textContent = 'X'
    cerrarModalBtn.classList.add('btn-cerrar')
    cerrarModalBtn.onclick = cerrarModal

    modal.appendChild(imagen)
    //Agregar boton de cerrar dentro del modal
    modal.appendChild(cerrarModalBtn)   

    //Agregar al HTML
    const body = document.querySelector('body')
    //Para deshabilitar el scroll y evitar encimar la imagen
    body.classList.add('overflow-hidden')
    body.appendChild(modal)
}

function cerrarModal(){
    const modal = document.querySelector('.modal')
    modal.classList.add('fade-out')
    
    setTimeout(() => {
        //Si existe modal quitalo (para quitar lo oscurecido)
        modal?.remove()

        const body = document.querySelector('body')
        //Para deshabilitar el scroll y evitar encimar la imagen
        body.classList.remove('overflow-hidden')//Habilitar el scroll
    }, 500);
}

function resaltarEnlace(){
    document.addEventListener('scroll', function(){
        const sections = document.querySelectorAll('section')
        const navlinks = document.querySelectorAll('.navegacion-principal a')

        let actual = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            if(window.scrollY >= (sectionTop - sectionHeight / 3)){
                actual = section.id
            }
        })

        navlinks.forEach(link =>{
            link.classList.remove('active')//quitar resaltado para iniciar a resaltar de nuevo
            if(link.getAttribute('href') == '#' + actual){
                link.classList.add('active')
            }
        })
    })
}

function scrollNav(){
    const navlinks = document.querySelectorAll('.navegacion-principal a')

    navlinks.forEach(link =>{
        link.addEventListener('click', e =>{
            e.preventDefault()
            const sectionScroll = e.target.getAttribute('href')
            const section = document.querySelector(sectionScroll)

            section.scrollIntoView({behavior: 'smooth'})
        })
    })
}