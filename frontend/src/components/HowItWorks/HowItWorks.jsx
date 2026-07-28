import "./HowItWorks.css";

import {
 FaSearch,
 FaCalendarCheck,
 FaSmile
} from "react-icons/fa";

const steps = [

{
icon:<FaSearch/>,
title:"Search Service",
text:"Find trusted professionals near your location."
},

{
icon:<FaCalendarCheck/>,
title:"Book Instantly",
text:"Choose your preferred date and time."
},

{
icon:<FaSmile/>,
title:"Enjoy Service",
text:"Sit back while experts complete the job."
}

];

function HowItWorks(){

return(

<section className="how">

<div className="section-title">

<h2>How It Works</h2>

<p>
Book any local service in just three simple steps.
</p>

</div>

<div className="steps">

{

steps.map((step,index)=>(

<div
className="step-card"
key={index}
>

<div className="step-number">
0{index+1}
</div>

<div className="step-icon">
{step.icon}
</div>

<h3>{step.title}</h3>

<p>{step.text}</p>

</div>

))

}

</div>

</section>

);

}

export default HowItWorks;