    function clock(){
        let result=document.getElementById("result");
        let date=new Date();
        let hour=date.getHours();
        let minute=date.getMinutes();
        let second=date.getSeconds();


      // add leading zeros
      hour = (hour < 10 ? "0" : "") + hour;
      minute = (minute < 10 ? "0" : "") + minute;
      second = (second < 10 ? "0" : "") + second;

     let ampm = hour >= 12 ? "PM" : "AM";
      hour = hour% 12 || 12; // 0 ko 12 banado
    result.textContent=`${hour} : ${minute} : ${second} ${ampm}`;
    }
        setInterval(clock,1000);
        clock();
        