exports.addition=function(x=34,y=45,...arr){
   console.log("in addition function")
   var s=x+y;
   for(var i=0;i<arr.length;i++){
      s=s+arr[i];
   }
   return s
}

function factorial(n){
    var f=1;
    for(var i=1;i<=n;i++){
        f=f*i;
    }
    return f;

}

exports.combination=function(n,r){
    ans=factorial(n)/factorial(n-r)
    console.log("Combination : "+ans)
}

//console.log(addition());
//console.log(addition(1,2,3,4,5,6,7))