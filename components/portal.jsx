"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {routes,getRoute} from "../lib/routes";
import {TopNavigation,SidebarNavigation} from "./navigation";
import Hero from "./hero";
import BrandSection from "./sections/brand";
import ManualSection from "./sections/manual";
import FrameworkSection from "./sections/framework";
import LogoSection from "./sections/logo";
import ColorSection from "./sections/color";
import TypographySection from "./sections/typography";
import VisualApplicationSection from "./sections/visual-application";
import StationerySection from "./sections/stationery";
import PatternsSection from "./sections/patterns";
import MediaKitSection from "./sections/media-kit";
import GallerySection from "./sections/gallery";
import DownloadsSection from "./sections/downloads";
const sections={"brand":BrandSection,"manual":ManualSection,"framework":FrameworkSection,"logo":LogoSection,"color":ColorSection,"typography":TypographySection,"visual-application":VisualApplicationSection,"stationery":StationerySection,"patterns":PatternsSection,"media-kit":MediaKitSection,"gallery":GallerySection,"downloads":DownloadsSection};
export default function Portal({route}){
 const router=useRouter();
 const active=route==="manual"?"brand":route;
 const group=getRoute(active)?.group||"guideline";
 const standalone=group!=="guideline";
 const Section=sections[active];
 const [menuOpen,setMenuOpen]=useState(false);
 const [query,setQuery]=useState("");
 const [searchOpen,setSearchOpen]=useState(false);
 const [toast,setToast]=useState("");
 const [gallery,setGallery]=useState(null);
 const timer=useRef(null);
 const dialog=useRef(null);
 const searchBox=useRef(null);
 const sidebar=useRef(null);
 const menu=useRef(null);
 const matches=query.trim()?routes.filter(item=>query.trim().toLowerCase().split(/\s+/).every(word=>(item.title+" "+item.search).toLowerCase().includes(word))):[];
 function reset(){setMenuOpen(false);setSearchOpen(false);setQuery("");}
 useEffect(()=>{const legacy=window.location.hash.slice(1);const target=getRoute(legacy);if(route==="manual"&&target&&legacy!=="manual")router.replace(target.path,{scroll:true});else if(route==="manual"&&legacy==="manual")window.history.replaceState(null,"",window.location.pathname+window.location.search);},[route,router]);
 useEffect(()=>{const close=event=>{if(!searchBox.current?.contains(event.target))setSearchOpen(false);if(!sidebar.current?.contains(event.target)&&!menu.current?.contains(event.target))setMenuOpen(false);};const escape=event=>{if(event.key==="Escape"){setSearchOpen(false);setMenuOpen(false);}};document.addEventListener("pointerdown",close);document.addEventListener("keydown",escape);return()=>{document.removeEventListener("pointerdown",close);document.removeEventListener("keydown",escape);clearTimeout(timer.current);};},[]);
 useEffect(()=>{if(gallery&&!dialog.current?.open)dialog.current?.showModal();},[gallery]);
 async function handleContentClick(event){const button=event.target.closest("[data-copy],[data-gallery-image]");if(!button)return;if(button.dataset.galleryImage){setGallery({src:button.dataset.galleryImage,title:button.dataset.galleryTitle});return;}const hex=button.dataset.copy;if(!hex)return;try{await navigator.clipboard.writeText(hex);setToast(hex+" copied");}catch{setToast("HEX: "+hex+" (copy unavailable)");}clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(""),2200);}
 return <div className={"portal-shell"+(standalone?" standalone-active":"")+(active==="brand"?" essence-active":"")}>
 <a className="skip" href="#content">Skip to content</a>
 <header className="header"><Link className="brand" href="/" aria-label="Roots Three brand guidelines" onClick={reset}><img src="/assets/logo-dark.svg" alt="Roots Three"/></Link><TopNavigation group={group} onNavigate={reset}/>
 <div ref={searchBox} className="search" role="search"><input id="search" type="search" placeholder="Search..." aria-label="Search brand guidelines" aria-controls="search-results" autoComplete="off" value={query} onChange={event=>{setQuery(event.target.value);setSearchOpen(true);}} onFocus={()=>setSearchOpen(true)} onKeyDown={event=>{if(event.key==="Enter"&&matches[0]&&searchOpen){event.preventDefault();router.push(matches[0].path);reset();}if(event.key==="ArrowDown"&&searchOpen){event.preventDefault();searchBox.current?.querySelector(".search-results a")?.focus();}}}/><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><div id="search-results" className="search-results" hidden={!searchOpen||!query.trim()}>{matches.length?matches.map(item=><Link key={item.id} href={item.path} onClick={reset}>{item.title} ↗</Link>):<p>No matching sections.</p>}</div></div>
 {!standalone&&<button ref={menu} className="menu" type="button" aria-label="Toggle guideline navigation" aria-controls="sidebar" aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>☰</button>}</header>
 {route==="manual"&&<Hero/>}
 <div className="layout">{!standalone&&<aside ref={sidebar} id="sidebar" className={"sidebar"+(menuOpen?" open":"")}><SidebarNavigation active={active} onNavigate={reset}/></aside>}
 <main id="content" onClick={handleContentClick}><div className="route-content" key={route}><Section/>{route==="manual"&&<ManualSection/>}</div><footer className="footer"><span>© 2026 Roots Three · Brand Guidelines</span></footer></main></div>
 <dialog ref={dialog} className="gallery-dialog" id="gallery-dialog" aria-labelledby="gallery-caption" onClose={()=>setGallery(null)} onClick={event=>{if(event.target===dialog.current)dialog.current.close();}}><button className="gallery-close" type="button" aria-label="Close image" onClick={()=>dialog.current.close()}>×</button>{gallery&&<img src={gallery.src} alt={gallery.title}/>}<p id="gallery-caption">{gallery?.title}</p></dialog>
 <div className="toast" role="status" hidden={!toast}>{toast}</div></div>;
}
