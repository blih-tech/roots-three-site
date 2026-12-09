import Link from "next/link";
export default function ColorSection(){
 return (
<section className="panel" id="color">
<div className="panel-heading"><span className="eyebrow">04 / The chromatics</span><h1>Color.</h1><p className="intro">Corporate navy anchors the identity, while red-orange and orange communicate energy, innovation and forward momentum. Select a swatch to copy its HEX value.</p></div>
<h2>Primary colors</h2>
<div className="swatches">
<button className="swatch" type="button" data-copy="#060B39"><span className="swatch-color" style={{"--color":"#060B39"}}></span><span className="swatch-label">Dark Navy<small>#060B39 · PMS 2768 C</small></span></button>
<button className="swatch" type="button" data-copy="#FF2A06"><span className="swatch-color" style={{"--color":"#FF2A06"}}></span><span className="swatch-label">Red-Orange<small>#FF2A06 · PMS 1795 C</small></span></button>
<button className="swatch" type="button" data-copy="#FF5917"><span className="swatch-color" style={{"--color":"#FF5917"}}></span><span className="swatch-label">Orange<small>#FF5917 · PMS 1655 C</small></span></button>
</div>
<div className="section-copy"><h2>Supporting colors</h2><div className="swatches">
<button className="swatch" type="button" data-copy="#101820"><span className="swatch-color" style={{"--color":"#101820"}}></span><span className="swatch-label">Black 6 C<small>#101820</small></span></button>
<button className="swatch" type="button" data-copy="#FFFFFF"><span className="swatch-color" style={{"--color":"#FFFFFF"}}></span><span className="swatch-label">Pure White<small>#FFFFFF</small></span></button>
<button className="swatch" type="button" data-copy="#EEEEEE"><span className="swatch-color" style={{"--color":"#EEEEEE"}}></span><span className="swatch-label">Off-white<small>#EEEEEE</small></span></button>
<button className="swatch" type="button" data-copy="#0080D4"><span className="swatch-color" style={{"--color":"#0080D4"}}></span><span className="swatch-label">Blue<small>#0080D4</small></span></button>
<button className="swatch" type="button" data-copy="#E5E5E5"><span className="swatch-color" style={{"--color":"#E5E5E5"}}></span><span className="swatch-label">Light Grey<small>#E5E5E5</small></span></button>
<button className="swatch" type="button" data-copy="#585D63"><span className="swatch-color" style={{"--color":"#585D63"}}></span><span className="swatch-label">Dark Grey<small>#585D63</small></span></button>
<button className="swatch" type="button" data-copy="#737373"><span className="swatch-color" style={{"--color":"#737373"}}></span><span className="swatch-label">Grey<small>#737373</small></span></button>
</div></div>
<div className="section-copy"><h2>Primary gradient.</h2><div className="gradient" role="img" aria-label="Red-orange to orange to deep navy gradient"></div><p className="intro">Use this transition for banners, presentations and communication materials, maintaining sufficient contrast for overlaid text.</p></div>
<div className="section-copy"><h2>Proportional color system.</h2>
<div className="proportion"><h3>General brand system</h3><div className="proportion-bar"><span className="p-navy" style={{"flex":70}}>70%</span><span className="p-neutral" style={{"flex":20}}>20%</span><span className="p-orange" style={{"flex":10}}>10%</span></div><p>Corporate navy / white and light neutrals / accent.</p></div>
<div className="proportion"><h3>Corporate &amp; B2B</h3><div className="proportion-bar"><span className="p-navy" style={{"flex":80}}>80%</span><span className="p-neutral" style={{"flex":15}}>15%</span><span className="p-orange" style={{"flex":5}} aria-label="5 percent">5%</span></div><p>Annual reports, executive stationery and corporate signage.</p></div>
<div className="proportion"><h3>Marketing &amp; customer-facing</h3><div className="proportion-bar"><span className="p-navy" style={{"flex":60}}>60%</span><span className="p-neutral" style={{"flex":25}}>25%</span><span className="p-orange" style={{"flex":15}}>15%</span></div><p>Campaigns, product showcases, vehicle liveries and event assets.</p></div></div>
</section>
 );
}
