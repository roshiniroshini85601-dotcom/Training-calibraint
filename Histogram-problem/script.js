const histogram = {
    buildseencount: function (list) {
        let obj = {};
        for (let i = 0; i < list.length; i++) {
            if (obj[list[i]] == undefined) {
                obj[list[i]] = 1;
            } else {
                obj[list[i]]++;
            }
        }
        return obj;
    },
    buildhistogram: function (list) {
            const data=this.buildseencount(list);
            const left=document.querySelector(".left-axis");
            const bottom=document.querySelector(".bottom-axis");
            const content=document.querySelector(".content");
            left.innerHTML="";
            bottom.innerHTML="";
            content.innerHTML="";
            const max=Math.max(...Object.values(data));
            for(let i=max;i>=1;i--){
                const div=document.createElement("div");
                div.textContent=i;
                left.appendChild(div);
            }
            const order=Object.keys(data).sort((a,b)=>a-b);
            for(let key of order){
                const value=data[key];
                const bar=document.createElement("div");
                bar.style.height=((value/max)*100)+"%";
                bar.style.background="pink" ;
                content.appendChild(bar);
                const down=document.createElement("div");
                down.innerText=key;
                bottom.appendChild(down);
            }
    }
};
const list = [2, 4, 5, 2, 3, 6, 3, 3];
histogram.buildhistogram(list);

