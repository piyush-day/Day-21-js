async function ImageFun() {
    try{
        let response = await fetch("./data.json" );
            
       
        let data = await response.json();
        console.log(data);
        
        let ele = data[0].download_url
        document.getElementById("output").src = ele;
    } catch(error){
        console.log(error);
        
    }
}
ImageFun();


//  Closures

function  test ()
{
    var name = 'Prepbytes';
    
    test
    function showName(){
        console.log(name);
        
    }

    showName();
}

test();


//  higher order function in js

const foo = function (){
    return function(){
        console.log("hello world");
        
    }
}
foo()();