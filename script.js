// output 
const ld_value = document.querySelector("#ld_value");
const od_value = document.querySelector("#od_value");
//input 
const liquid_density = document.querySelector("#liquid_density");
const object_density = document.querySelector("#object_density");

ld_value.textContent = liquid_density.value;
liquid_density.addEventListener("input", (event) => {
  ld_value.textContent = event.target.value;
});

od_value.textContent = object_density.value;
object_density.addEventListener("input", (event) => {
  od_value.textContent = event.target.value;
});

function generate(){
    
const gravity = 9.8;

let ld = parseFloat(liquid_density.value);
let od = parseFloat(object_density.value);

let lv = 1;
let ov = 0.1;

let lm = ld*lv;
let om = od*ov;

let dvl = om/ld;

let so = dvl/ov;

    const object = document.getElementById("object");
    object.style.top = (-30+(30*so)) + "px";

}


