
function cambioOrden(){
    const Orden = document.getElementById('paragraph').style.flexDirection;
    if(Orden === 'row'){
        document.getElementById('paragraph').style.flexDirection = 'column';
    }
    else {
        document.getElementById('paragraph').style.flexDirection = 'row';    
    }           
}
function cambioTitulo(){
    let titulo = prompt('Ingrese el Titulo: ')
    if (titulo === ''){
        document.getElementById('Titulo').textContent='HTML & CSS: Curso práctico avanzado';
        alert('Usted no ingreso ningun titulo, se añadio titulo predeterminado');
    }else{
        alert('El titulo se cambio a: ' + titulo);
        document.getElementById('Titulo').textContent = titulo;   
    }
    
}