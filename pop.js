function togglePopup(){ 
            document.getElementById("popupMenu").classList.toggle("show");

        }

        
        document.addEventListener('click',function(e){
            if(!e.target.closest('.circle')
        && !e.target.closest('.popup')) {
    document.getElementById("popupMenu").classList.remove("show");
}
} );
