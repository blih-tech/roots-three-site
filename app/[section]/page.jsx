import {notFound} from "next/navigation";
import {sections} from "../../components/section-registry";
import {routes,getRoute} from "../../lib/routes";
export const dynamicParams=false;
export function generateStaticParams(){return routes.filter(route=>route.id!=="manual").map(route=>({section:route.id}));}
export async function generateMetadata({params}){const {section}=await params;const route=getRoute(section);return route?{title:route.title}:{};}
export default async function SectionPage({params}){const {section}=await params;if(section==="manual"||!getRoute(section))notFound();const Section=sections[section];return <Section/>;}
