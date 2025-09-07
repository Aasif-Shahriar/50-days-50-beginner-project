var index = 0;

function changeColors(){
    var colors  = ['#264653','#03045e','#fefae0','#000000','#48cae4','#d00000', '#3a86ff','#3a0ca3','#52b788','#5f0f40','#7b2cbf'];
    document.getElementsByTagName('body')[0].style.backgroundColor = colors[index++];

    if(index > colors.length - 1) 
        index = 0;

}