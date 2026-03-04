let filters = {
    brightness: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    contrast: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    saturation: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    hueRotation: {
        value : 0,
        min : -180,
        max : 360,
        unit : 'deg',
    },
    blur: {
        value : 0,
        min : 0,
        max : 20,
        unit : 'px',
    },


    grayscale: {
        value : 0,
        min : 0,
        max : 100,
        unit : '%',
    },
    opacity: {
        value : 100,
        min : 0,
        max : 100,
        unit : '%',
    },
    invert: {
        value : 0,
        min : 0,
        max : 100,
        unit : '%',
    },
    sepia : {
        value : 0,
        mim : 0,
        max : 100,
        unit : '%',
    }
};

const filtersContainer = document.querySelector('.filters');
const imageCanvas = document.querySelector('#image-canvas');
const imageInput = document.querySelector('#image-input');
const resetButton = document.querySelector('#reset-btn');
const downloadButton = document.querySelector('#download-btn');
const presetsContainer = document.querySelector('.presets');
const canvasCtx = imageCanvas.getContext('2d');
let image = null;
let file = null;


function createFilterElement(name, unit = '%', value, min, max ){
    const div = document.createElement('div');
    div.classList.add('filter');
    const input = document.createElement('input');
    input.type = 'range';
    input.id = name;
    input.min = min;
    input.max = max;
    input.value = value;
   
    const p = document.createElement('p');
    p.innerText = name;

     div.appendChild(p);
     div.appendChild(input);

    input.addEventListener('input', (event)=>{
        filters[name].value = input.value;
        
        applyFilters();       
    })
    return div;
}

Object.keys(filters).forEach(filter =>{
    const filterObj = filters[filter];
    const filterElement = createFilterElement(filter, filterObj.unit, filterObj.value, filterObj.min, filterObj.max);
    filtersContainer.appendChild(filterElement);
})

imageInput.addEventListener('change', (e)=>{

    const file = e.target.files[0];
    imageCanvas.style.display = 'block';
    const imagePlaceholder = document.querySelector('.placeholder');
    imagePlaceholder.style.display = 'none';
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = function(){
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
    }
})

function applyFilters(){
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit}) contrast(${filters.contrast.value}${filters.contrast.unit}) saturate(${filters.saturation.value}${filters.saturation.unit}) hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit}) blur(${filters.blur.value}${filters.blur.unit}) grayscale(${filters.grayscale.value}${filters.grayscale.unit}) opacity(${filters.opacity.value}${filters.opacity.unit}) invert(${filters.invert.value}${filters.invert.unit}) sepia(${filters.sepia.value}${filters.sepia.unit})`.trim();
    canvasCtx.drawImage(image, 0, 0);
}

resetButton.addEventListener('click',()=>{
    filters = {
    brightness: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    contrast: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    saturation: {
        value : 100,
        min : 0,
        max : 200,
        unit : '%',
    },
    hueRotation: {
        value : 0,
        min : -180,
        max : 360,
        unit : 'deg',
    },
    blur: {
        value : 0,
        min : 0,
        max : 20,
        unit : 'px',
    },


    grayscale: {
        value : 0,
        min : 0,
        max : 100,
        unit : '%',
    },
    opacity: {
        value : 100,
        min : 0,
        max : 100,
        unit : '%',
    },
    invert: {
        value : 0,
        min : 0,
        max : 100,
        unit : '%',
    },
    sepia : {
        value : 0,
        mim : 0,
        max : 100,
        unit : '%',
    }
    };
    applyFilters();
    filtersContainer.innerHTML = '';
    Object.keys(filters).forEach(filter =>{
        const filterObj = filters[filter];
        const filterElement = createFilterElement(filter, filterObj.unit, filterObj.value, filterObj.min, filterObj.max);
        filtersContainer.appendChild(filterElement);
    })
})

downloadButton.addEventListener('click', ()=>{
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = imageCanvas.toDataURL();
    link.click();
})

const preset = {
  oldSchool: {
    brightness: 95,
    contrast: 85,
    saturation: 70,
    hueRotation: 0,
    blur: 0.5,
    grayscale: 20,
    opacity: 100,
    invert: 0,
    sepia: 60
  }, 
  sunset: {
  brightness: 110,
  contrast: 105,
  saturation: 125,
  hueRotation: -10,
  blur: 0,
  grayscale: 0,
  opacity: 100,
  invert: 0,
  sepia: 35
},
cinematic: {
  brightness: 95,
  contrast: 135,
  saturation: 90,
  hueRotation: 10,
  blur: 0,
  grayscale: 10,
  opacity: 100,
  invert: 0,
  sepia: 15
},
ice: {
  brightness: 105,
  contrast: 110,
  saturation: 95,
  hueRotation: 180,
  blur: 0,
  grayscale: 0,
  opacity: 100,
  invert: 0,
  sepia: 0
},
bwDramatic: {
  brightness: 100,
  contrast: 150,
  saturation: 0,
  hueRotation: 0,
  blur: 0,
  grayscale: 100,
  opacity: 100,
  invert: 0,
  sepia: 0
},
polaroid: {
  brightness: 105,
  contrast: 90,
  saturation: 110,
  hueRotation: 0,
  blur: 0.3,
  grayscale: 5,
  opacity: 100,
  invert: 0,
  sepia: 25
},
retro90s: {
  brightness: 115,
  contrast: 125,
  saturation: 160,
  hueRotation: 5,
  blur: 0,
  grayscale: 0,
  opacity: 100,
  invert: 0,
  sepia: 10
},
softFade: {
  brightness: 115,
  contrast: 80,
  saturation: 90,
  hueRotation: 0,
  blur: 0,
  grayscale: 10,
  opacity: 95,
  invert: 0,
  sepia: 10
},
  cool: {
    brightness: 100,
    contrast: 110,
    saturation: 105,
    hueRotation: 180,
    blur: 0,
    grayscale: 0,
    opacity: 100,
    invert: 0,
    sepia: 0
  },
    darkMood: {
    brightness: 80,
    contrast: 130,
    saturation: 90,
    hueRotation: 0,
    blur: 0,
    grayscale: 10,
    opacity: 100,
    invert: 0,
    sepia: 10
  },
}

Object.keys(preset).forEach(presetName =>{
    const presetBtn = document.createElement('button');
    presetBtn.innerText = presetName;
    presetBtn.classList.add('preset-btn', 'btn');
    presetsContainer.appendChild(presetBtn);
    
    presetBtn.addEventListener('click', ()=>{
        const presetFilters = preset[presetName];
        Object.keys(presetFilters).forEach(filter =>{
            filters[filter].value = presetFilters[filter];
        })
        applyFilters();
            filtersContainer.innerHTML = '';
            Object.keys(filters).forEach(filter =>{
    const filterObj = filters[filter];
    const filterElement = createFilterElement(filter, filterObj.unit, filterObj.value, filterObj.min, filterObj.max);
    filtersContainer.appendChild(filterElement);
})
    })
})