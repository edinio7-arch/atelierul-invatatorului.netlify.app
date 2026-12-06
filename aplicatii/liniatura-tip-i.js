(function () {
    'use strict';
    const namespace = 'http://www.w3.org/2000/svg';
    let index = 0;
    function svg(tag, attributes = {}) {
        const element = document.createElementNS(namespace, tag);
        for (const [name,value] of Object.entries(attributes)) element.setAttribute(name,value);
        return element;
    }
    function makeTipI() {
        const id = 'tip-i-pattern-' + ++index;
        const drawing = svg('svg', {width:'100%',height:'100%','aria-hidden':'true','focusable':'false',class:'tip-i-grid'});
        const pattern = svg('pattern', {id,width:'8',height:'36',patternUnits:'userSpaceOnUse'});
        // The motif has an upright band at the bottom and continuous slanted guides.
        pattern.append(
            svg('path', {d:'M-8 36L0 0 M0 36L8 0 M8 36L16 0',fill:'none',stroke:'#9ba7ae','stroke-width':'.55'}),
            svg('path', {d:'M0 .6H8 M0 12.6H8',fill:'none',stroke:'#596d79','stroke-width':'.85'}),
            svg('path', {d:'M0 24.6H8',fill:'none',stroke:'#596d79','stroke-width':'.75','stroke-dasharray':'3 1'})
        );
        const definitions = svg('defs');
        definitions.append(pattern);
        drawing.append(definitions,svg('rect',{width:'100%',height:'100%',fill:'url(#'+id+')'}));
        return drawing;
    }
    window.ATELIER_TIP_I = makeTipI;
})();
