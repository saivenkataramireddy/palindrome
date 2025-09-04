function check(){
    let inp=document.getElementById("inp").value
    let disp=document.getElementById("disp")
    if (inp==""){
        disp.innerHTML="Enter A Number or String to Check Palindrome Or Not"
        return
    }
    if (!isNaN(inp)){
        inp=parseInt(inp)
        let original_num=parseInt(inp)
        let rev=0
        while (inp>0){
            let digit=inp%10
            rev=rev*10+digit
            inp=Math.floor(inp/10)
        }
        if (rev==original_num){
            disp.innerHTML=`${original_num} is palindrome`
        }
        else{
            disp.innerHTML=`${original_num} is not palindrome`
        }
    }
    else{
        let str = inp.toLowerCase()
        let rev_str=""
        for(let i=str.length-1; i>=0; i--){
            rev_str+=str[i]
        }
        if (rev_str==str){
            disp.innerHTML=`${str} is a palindrome`
        }
        else{
            disp.innerHTML=`${str} is not a palindrome`
        }    
    }
}
check()